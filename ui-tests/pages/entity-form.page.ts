import { type Page, type Locator } from "@playwright/test";
import { type EntityCfg, type FieldSpec } from "../lib/entities";

/** Generic create/edit form. Fills each required field per its control kind. */
export class EntityFormPage {
  constructor(private readonly page: Page, private readonly cfg: EntityCfg) {}

  /** Open the create form via the list's "Create <Name>" button. */
  async openCreate(): Promise<void> {
    await this.page.goto(this.cfg.route);
    await this.page.getByRole("button", { name: `Create ${this.cfg.name}` }).click();
    await this.page.waitForURL(`**${this.cfg.route}/create`);
  }

  submitButton(): Locator {
    return this.page.getByRole("button", { name: "Submit" });
  }

  private locatorFor(field: FieldSpec): Locator {
    switch (field.kind) {
      case "text":
        return this.page.getByRole("textbox", { name: field.label });
      case "number":
        // Number inputs render as spinbuttons with no accessible name in this
        // app, so locate by type. Each create form has at most one.
        return this.page.locator('input[type="number"]').first();
      case "date":
        return this.page.locator('input[type="date"]');
      case "fk":
        return this.page
          .locator('input[placeholder="Enter ID or click Select"]')
          .nth(field.fkIndex ?? 0);
    }
  }

  /** Fill one required field with an explicit value (used for invalid cases). */
  async fillField(label: string, value: string): Promise<void> {
    const field = this.cfg.required.find((f) => f.label === label);
    if (!field) throw new Error(`no required field labelled ${label}`);
    await this.locatorFor(field).fill(value);
  }

  /** Fill any control by kind + label (used to edit optional fields). */
  async fillControl(kind: FieldSpec["kind"], label: string, value: string): Promise<void> {
    await this.locatorFor({ kind, label, valid: () => value } as FieldSpec).fill(value);
  }

  /**
   * Fill every required field with valid values. `fkIds` maps fkEntity -> id.
   * Returns the values used, keyed by field label (for later row lookup).
   */
  async fillValid(
    suffix: string,
    fkIds: Record<string, string>,
  ): Promise<Record<string, string>> {
    const used: Record<string, string> = {};
    for (const field of this.cfg.required) {
      const value = field.kind === "fk" ? fkIds[field.fkEntity!] : field.valid(suffix);
      await this.locatorFor(field).fill(value);
      if (field.label) used[field.label] = value;
    }
    return used;
  }
}
