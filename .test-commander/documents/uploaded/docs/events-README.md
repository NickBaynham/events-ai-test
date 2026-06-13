# FastAPI Event Service

This project manages users, events, and related data using FastAPI and MongoDB.

## Collections
1. **Users**: User profiles and preferences.
2. **Events**: Event information (e.g., title, date, tags).
3. **User Events**: Links users to events with feedback.
4. **User Tag Affinities**: Tracks user preferences for tags.
5. **URLs**: Tracks sources for crawling.
6. **Crawls**: Logs crawl attempts and their results.

## How to Run

### Prerequisites

- Python 3.13 or newer
- [PDM](https://pdm-project.org/) for dependencies and scripts
- MongoDB running locally when using `mongo.json` (default URI in that file is `mongodb://localhost:27017`)
- Redis on `127.0.0.1:6379` if you use features that expect it (see `mongo.json`)

### Install dependencies

```bash
pdm install
```

Or: `make dev-install` (ensures PDM is available, then runs `pdm install`).

### Start the application

```bash
make run
```

This starts everything: MongoDB in Docker, the FastAPI backend, and the Angular UI. The backend serves on port **5500** (`server_port` in `mongo.json`) and the UI on port **4200** (http://localhost:4200), with `/api` requests proxied to the backend.

To run pieces individually:

- `make run-api` — backend only (same as `make serve` or `pdm run serve`)
- `make run-ui` — Angular UI only
- `make mongo-up` — MongoDB container only
- `make runmongo` — runs `pdm run python app/main.py mongo.json`

The backend is started via `app/main.py` with a JSON config file (not plain `uvicorn` on the CLI). Always start it through make or pdm scripts — they set `PYTHONPATH=.`; running `python app/main.py` directly fails with `ModuleNotFoundError: No module named 'app'`.

### Other configurations

```bash
pdm run python app/main.py es.json
```

Use `es.json` (or another config) when you are targeting Elasticsearch instead of MongoDB.

### API documentation

With the default port: [http://127.0.0.1:5500/docs](http://127.0.0.1:5500/docs) (adjust the port if you changed `server_port` in your config).

### Initialize the database (optional)

```bash
make indexes
```

Uses `$(BACKEND).json` (Makefile default `BACKEND=es`) and passes `--initdb` to the app. Set `BACKEND=mongo` if you want Mongo, for example: `make indexes BACKEND=mongo`.
