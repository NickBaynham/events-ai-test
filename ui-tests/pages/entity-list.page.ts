import { type Page, type Locator } from "@playwright/test";
import { type EntityCfg } from "../lib/entities";

/** Generic list view at "/entity/<Name>" for any schema-generated entity. */
export class EntityListPage {
  constructor(private readonly page: Page, private readonly cfg: EntityCfg) {}

  async goto(): Promise<void> {
    await this.page.goto(this.cfg.route);
  }

  heading(): Locator {
    return this.page.getByRole("heading", { name: this.cfg.title, exact: true });
  }

  createButton(): Locator {
    return this.page.getByRole("button", { name: `Create ${this.cfg.name}` });
  }

  table(): Locator {
    return this.page.getByRole("table");
  }

  async columnHeaders(): Promise<string[]> {
    return this.page.getByRole("columnheader").allTextContents();
  }

  rowContaining(text: string): Locator {
    return this.page.locator("tbody tr").filter({ hasText: text });
  }

  editButtonForRow(text: string): Locator {
    return this.rowContaining(text).getByRole("button", { name: "Edit" });
  }

  deleteButtonForRow(text: string): Locator {
    return this.rowContaining(text).getByRole("button", { name: "Delete" });
  }
}
