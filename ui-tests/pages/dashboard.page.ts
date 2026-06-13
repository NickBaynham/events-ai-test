import { type Page, type Locator } from "@playwright/test";

/** The events admin landing page at "/". */
export class DashboardPage {
  constructor(private readonly page: Page) {}

  static readonly MANAGE_BUTTONS = [
    "Manage Accounts",
    "Manage Users",
    "Manage User Profiles",
    "Manage Event Affinity",
    "Manage Events",
    "Manage Event Attendance",
    "Manage Urls",
    "Manage Crawls",
  ];

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  heading(): Locator {
    return this.page.getByRole("heading", { name: "Events Dashboard" });
  }

  manageButton(label: string): Locator {
    return this.page.getByRole("button", { name: label, exact: true });
  }

  databaseInfo(): Locator {
    return this.page.getByText(/Database:\s*mongodb/);
  }

  /** Any password input would indicate a login gate. */
  passwordField(): Locator {
    return this.page.getByRole("textbox", { name: /password/i });
  }
}
