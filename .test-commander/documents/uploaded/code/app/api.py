from contextlib import asynccontextmanager
import sys
from pathlib import Path
from fastapi.exception_handlers import request_validation_exception_handler
from fastapi.exceptions import RequestValidationError
import app.utils as utils
from app.config import Config
from app.db import DatabaseFactory
from app.db.initializer import DatabaseInitializer
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from app.errors import (
    DatabaseError, 
    ValidationError, 
    NotFoundError, 
    DuplicateError, 
)

from app.routers.router import get_all_dynamic_routers

from app.services.auth.cookies.redis_provider import CookiesAuth as Auth

from app.models.account_model import Account
from app.models.user_model import User
from app.models.profile_model import Profile
from app.models.tagaffinity_model import TagAffinity
from app.models.event_model import Event
from app.models.userevent_model import UserEvent
from app.models.url_model import Url
from app.models.crawl_model import Crawl

import logging

def setup_routers(yaml_file: str):
    # --- Dynamic Registration of Routers for Entities --- #
    for router in get_all_dynamic_routers(Path(yaml_file)):
        app.include_router(router, prefix="/api")

# Add the project root to PYTHONPATH
sys.path.append(str(Path(__file__).resolve().parent.parent))

# Initialize config with default values for development
config = Config.initialize('config.json')
is_dev = config.get('environment', 'development') == 'development'
project = config.get('project_name', 'Project Name Here')
my_log_level = config.get('log_level', 'info' if is_dev else 'warning').upper()

logging.basicConfig(
    level=my_log_level,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.StreamHandler(sys.stdout),  # Output to console
    ],
)
logger = logging.getLogger(__name__)

# Validate database configuration
db_type: str = config.get('database', '')
db_uri: str = config.get('db_uri', '')
db_name: str = config.get('db_name', '')
validations = Config.validations(False)
print(f"Database validations : get/get-all {validations[0]}.  Unique validation: {validations[1]}")

if (db_uri == '' or db_name == '' or db_type == ''):
    logger.error("Missing required database configuration")
    sys.exit(1)

# Validate database type is supported
supported_types = ["mongodb", "elasticsearch"]
if db_type.lower() not in supported_types:
    logger.error(f"Unsupported database type: {db_type}. Supported types: {supported_types}")
    sys.exit(1)

logger.info(f"Database type {db_type} is supported")

# Create the FastAPI app.
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info('Startup event called')
    logger.info(f"Running in {'development' if config.get('environment', 'production') == 'development' else 'production'} mode")
    logger.info(f"Connecting to {db_type} datastore at {db_uri} with db {db_name}")
    
    logger.info(f"Registing routers")
    setup_routers('schema.yaml')

    try:
        # Initialize database connection for normal server operation
        db_instance = await DatabaseFactory.initialize(db_type, db_uri, db_name)
        logger.info(f"Connected to {db_type} successfully")

    except Exception as e:
        logger.error(f"Failed to initialize database: {str(e)}")
        sys.exit(1)

    yield  # Server runs here

    # Shutdown
    try:
        logger.info("Shutdown event called")
        if DatabaseFactory.is_initialized():
            await DatabaseFactory.close()
            logger.info("Database connection closed")
            logger.info("Database instance closed and cleaned up")
        logger.info("Database connections closed")
    except Exception as e:
        logger.error(f"Error during shutdown: {str(e)}")
        raise

app = FastAPI(
    lifespan=lifespan,
    # Enable automatic slash handling and include both versions in OpenAPI schema
    include_in_schema=True,
    # Disable Starlette's built-in exception middleware so our handlers work
    exception_handlers={}
)

# Add CORS middleware
ui_port = config.get('ui_port', 4200)
server_port = config.get('server_port', 5500)
cors_origins = [
    f"http://localhost:{ui_port}",  # Angular dev server
    f"http://localhost:{server_port}"  # Backend API server
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=[
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS",
    ],
    allow_headers=["*"],
    max_age=3600,             # cache preflight for 1 hour
)

async def handle_exception_with_notifications(
    request: Request, 
    status_code: int,
    entity: str = '',
    operation: str = '',
    notification_handler = None
) -> JSONResponse:
    """Generic exception handler that can send notifications"""
    if notification_handler:
        try:
            await notification_handler(request, status_code, entity, operation)
        except Exception as e:
            logger.error(f"Failed to send notification: {str(e)}")
    
    return JSONResponse(
        status_code=status_code,
        content={"detail": "An error occurred processing your request"}
    )

def handle_database_error_notifications(exc: DatabaseError, entity: str, operation: str):
    """Handle database error notifications"""
    logger.error(f"Database error in {entity}.{operation}: {str(exc)}")

def handle_validation_error_notifications(exc: ValidationError, entity: str, operation: str):
    """Handle validation error notifications"""
    logger.error(f"Validation error in {entity}.{operation}: {str(exc)}")

def handle_request_validation_error_notifications(exc: RequestValidationError, entity: str, operation: str):
    """Handle request validation error notifications"""
    logger.error(f"Request validation error in {entity}.{operation}: {str(exc)}")

def handle_not_found_error_notifications(exc: NotFoundError, entity: str, operation: str):
    """Handle not found error notifications"""
    logger.error(f"Not found error in {entity}.{operation}: {str(exc)}")

def handle_duplicate_error_notifications(exc: DuplicateError, entity: str, operation: str):
    """Handle duplicate error notifications"""
    logger.error(f"Duplicate error in {entity}.{operation}: {str(exc)}")

def handle_generic_error_notifications(exc: Exception, entity: str, operation: str):
    """Handle generic error notifications"""
    logger.error(f"Generic error in {entity}.{operation}: {str(exc)}")

@app.exception_handler(DatabaseError)
async def database_error_handler(request: Request, exc: DatabaseError):
    return await handle_exception_with_notifications(
        request, 500, "database", "operation", 
        lambda req, code, entity, op: handle_database_error_notifications(exc, entity, op)
    )

@app.exception_handler(ValidationError)
async def validation_error_handler(request: Request, exc: ValidationError):
    return await handle_exception_with_notifications(
        request, 400, "validation", "operation", 
        lambda req, code, entity, op: handle_validation_error_notifications(exc, entity, op)
    )

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return await handle_exception_with_notifications(
        request, 422, "request", "validation", 
        lambda req, code, entity, op: handle_request_validation_error_notifications(exc, entity, op)
    )

@app.exception_handler(NotFoundError)
async def not_found_error_handler(request: Request, exc: NotFoundError):
    return await handle_exception_with_notifications(
        request, 404, "resource", "get", 
        lambda req, code, entity, op: handle_not_found_error_notifications(exc, entity, op)
    )

@app.exception_handler(DuplicateError)
async def duplicate_error_handler(request: Request, exc: DuplicateError):
    return await handle_exception_with_notifications(
        request, 409, "resource", "create", 
        lambda req, code, entity, op: handle_duplicate_error_notifications(exc, entity, op)
    )

@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    return await handle_exception_with_notifications(
        request, 500, "system", "operation", 
        lambda req, code, entity, op: handle_generic_error_notifications(exc, entity, op)
    )

@app.get('')
def read_root():
    return {"message": f"Welcome to {project} API"}

@app.get('/api/metadata')
def get_entities_metadata():
    """Get metadata about all available entities"""
    try:
        # This would typically return metadata about your entities
        # For now, returning a basic structure
        return {
            "entities": [
                "users",
                "events", 
                "accounts",
                "profiles",
                "tagaffinities",
                "userevents",
                "urls",
                "crawls"
            ],
            "version": "1.0.0"
        }
    except Exception as e:
        logger.error(f"Error getting metadata: {str(e)}")
        return {"error": "Failed to get metadata"} 