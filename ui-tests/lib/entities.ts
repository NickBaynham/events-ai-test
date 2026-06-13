// Data-driven config for the eight schema-generated entities. Derived from
// /api/metadata and verified against the live create forms. Each required field
// carries a locator strategy (forms render text/number/date/foreign-key controls
// differently) plus a valid-value generator. Foreign keys are resolved live.

export type FieldKind = "text" | "number" | "date" | "fk";

export interface FieldSpec {
  kind: FieldKind;
  /** Accessible name (includes " *") for text/number controls. */
  label?: string;
  /** 0-based index among the form's "Enter ID or click Select" inputs. */
  fkIndex?: number;
  /** Entity whose id satisfies this foreign key. */
  fkEntity?: string;
  /** Valid value; `s` is a per-test unique suffix. */
  valid: (s: string) => string;
}

export interface InvalidCase {
  /** Which required field to break (matches a FieldSpec.label). */
  label: string;
  value: string;
}

export interface UpdateCase {
  kind: FieldKind;
  /** Form label of the field to change in the edit form. */
  label: string;
  /** API field name to verify the change. */
  apiField: string;
  value: string;
}

export interface EntityCfg {
  name: string;
  route: string;
  card: string;
  /** List heading. */
  title: string;
  /** API field used to locate the created record (and to make it unique). */
  uniqueField: string;
  /** Form label of the unique field, when it is a text field (for row lookup). */
  uniqueFieldLabel?: string;
  /** Required form fields. Empty for entities with no required fields. */
  required: FieldSpec[];
  /** One field-level validation breach that should keep Submit disabled. */
  invalid?: InvalidCase;
  /** A field to change for the update flow. Absent => no UI-targetable row. */
  update?: UpdateCase;
  /** Whether the API exposes delete (for UI-delete assertions). */
  deletable: boolean;
  /** False when the entity's operation set has no create (no UI Create button). */
  creatable?: boolean;
}

export const ENTITIES: EntityCfg[] = [
  {
    name: "Account",
    route: "/entity/Account",
    card: "Manage Accounts",
    title: "Accounts",
    uniqueField: "id",
    required: [],
    deletable: true,
  },
  {
    name: "User",
    route: "/entity/User",
    card: "Manage Users",
    title: "Users",
    uniqueField: "username",
    uniqueFieldLabel: "username *",
    required: [
      { kind: "text", label: "username *", valid: (s) => `tcuiuser${s}` },
      { kind: "text", label: "email *", valid: (s) => `tcui${s}@example.com` },
      { kind: "text", label: "password *", valid: () => "validpass123" },
      { kind: "text", label: "First Name *", valid: () => "Test" },
      { kind: "text", label: "Last Name *", valid: () => "User" },
      { kind: "fk", fkIndex: 0, fkEntity: "account", valid: () => "" },
    ],
    invalid: { label: "email *", value: "notanemail" },
    update: { kind: "text", label: "First Name *", apiField: "firstName", value: "EditedFirst" },
    deletable: false,
  },
  {
    name: "Profile",
    route: "/entity/Profile",
    card: "Manage User Profiles",
    title: "Profile",
    uniqueField: "name",
    uniqueFieldLabel: "name *",
    required: [
      { kind: "text", label: "name *", valid: (s) => `tcuiprofile${s}` },
      { kind: "fk", fkIndex: 0, fkEntity: "user", valid: () => "" },
    ],
    update: { kind: "number", label: "radiusMiles", apiField: "radiusMiles", value: "7" },
    deletable: true,
  },
  {
    name: "TagAffinity",
    route: "/entity/TagAffinity",
    card: "Manage Event Affinity",
    title: "Tag Affinity",
    uniqueField: "tag",
    uniqueFieldLabel: "tag *",
    required: [
      { kind: "text", label: "tag *", valid: (s) => `tcuitag${s}` },
      { kind: "number", label: "affinity *", valid: () => "10" },
      { kind: "fk", fkIndex: 0, fkEntity: "profile", valid: () => "" },
    ],
    invalid: { label: "affinity *", value: "500" },
    update: { kind: "number", label: "affinity *", apiField: "affinity", value: "20" },
    deletable: true,
  },
  {
    name: "Event",
    route: "/entity/Event",
    card: "Manage Events",
    title: "Events",
    uniqueField: "title",
    uniqueFieldLabel: "title *",
    required: [
      { kind: "text", label: "url *", valid: () => "http://example.com/e" },
      { kind: "text", label: "title *", valid: (s) => `TC UI Event ${s}` },
      { kind: "date", valid: () => "2026-07-01" },
    ],
    invalid: { label: "url *", value: "not-a-url" },
    update: { kind: "text", label: "location", apiField: "location", value: "Edited City" },
    deletable: true,
  },
  {
    name: "UserEvent",
    route: "/entity/UserEvent",
    card: "Manage Event Attendance",
    title: "User Events",
    uniqueField: "id",
    required: [
      { kind: "fk", fkIndex: 0, fkEntity: "user", valid: () => "" },
      { kind: "fk", fkIndex: 1, fkEntity: "event", valid: () => "" },
    ],
    deletable: true,
  },
  {
    name: "Url",
    route: "/entity/Url",
    card: "Manage Urls",
    title: "Url",
    uniqueField: "url",
    // The Url.url validator is the anchored pattern /^main.url$/ (a known-weak
    // rule, S2 in QUALITY-REPORT.md); "main.url" full-matches it. Url has no
    // unique constraint, so a constant value is fine.
    required: [{ kind: "text", label: "url *", valid: () => "main.url" }],
    deletable: true,
  },
  {
    name: "Crawl",
    route: "/entity/Crawl",
    card: "Manage Crawls",
    title: "Crawls",
    uniqueField: "id",
    required: [{ kind: "fk", fkIndex: 0, fkEntity: "url", valid: () => "" }],
    deletable: true,
    creatable: false,
  },
];
