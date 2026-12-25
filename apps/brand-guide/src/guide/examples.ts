import type { ComponentType } from "react";

export type Example = { name: string; code: string; wide: boolean; Component: ComponentType };
export type ExampleGroup = { id: string; title: string; text: string; examples: Example[] };

/** Each example is a file in src/examples/<group>, whose name becomes its title. */
const components = import.meta.glob<ComponentType>("../examples/*/*.tsx", {
  eager: true,
  import: "default",
});
const sources = import.meta.glob<string>("../examples/*/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

const WIDE = new Set(["DataTable", "FeatureBanner", "RequestDemo"]);

/** "DataTable" becomes "Data table". */
const titleOf = (file: string) => {
  const words = file.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** The named files of a folder, in the order given. A file left out, or misnamed, is an error. */
function examplesIn(folder: string, files: string[]): Example[] {
  const prefix = `../examples/${folder}/`;
  const missing = Object.keys(components).filter(
    (path) => path.startsWith(prefix) && !files.includes(path.slice(prefix.length, -4)),
  );
  if (missing.length) throw new Error(`Add to examples.ts: ${missing.join(", ")}`);

  return files.map((file) => {
    const path = `${prefix}${file}.tsx`;
    const Component = components[path];
    if (!Component) throw new Error(`There is no example at ${path}`);
    return {
      name: titleOf(file),
      code: (sources[path] ?? "").trim(),
      wide: WIDE.has(file),
      Component,
    };
  });
}

export const exampleGroups: ExampleGroup[] = [
  {
    id: "actions",
    title: "Buttons and labels",
    text: "One filled button per view, for the step you want taken. Everything else is quieter.",
    examples: examplesIn("actions", ["Buttons", "ButtonSizes", "Labels", "StatusBadges"]),
  },
  {
    id: "inputs",
    title: "Form controls",
    text: "Every control has a visible label. Helper text sits below it, and an error is added under that.",
    examples: examplesIn("inputs", [
      "Text",
      "Email",
      "Password",
      "Phone",
      "Search",
      "Website",
      "Number",
      "Date",
      "Select",
      "FileUpload",
      "LongText",
      "RadioGroup",
      "Checkbox",
      "Switch",
      "ChoiceCards",
    ]),
  },
  {
    id: "states",
    title: "Field states",
    text: "The same email field in each state it can be in. Tab into one to see its focus ring.",
    examples: examplesIn("states", [
      "Empty",
      "Filled",
      "Invalid",
      "Success",
      "ReadOnly",
      "Disabled",
    ]),
  },
  {
    id: "forms",
    title: "Forms",
    text: "Controls put together. These check what you type but send nothing.",
    examples: examplesIn("forms", ["SignIn", "Newsletter", "RequestDemo"]),
  },
  {
    id: "data",
    title: "Data",
    text: "Records, their state and how far along they are. All values here are samples.",
    examples: examplesIn("data", ["DataTable", "ProgressBar", "Accordion"]),
  },
  {
    id: "navigation",
    title: "Navigation",
    text: "Ways to move between views, pages and periods.",
    examples: examplesIn("navigation", [
      "Tabs",
      "Breadcrumbs",
      "Pagination",
      "SegmentedControl",
      "FilterChips",
    ]),
  },
  {
    id: "overlays",
    title: "Overlays",
    text: "Layers above the page. Escape closes each one and returns focus to where it was.",
    examples: examplesIn("overlays", ["ModalDialog", "SideDrawer", "DropdownMenu", "Tooltip"]),
  },
  {
    id: "feedback",
    title: "Feedback",
    text: "What the product says back. Passing news is a toast; anything to act on stays on the page.",
    examples: examplesIn("feedback", [
      "Toasts",
      "InlineAlert",
      "LoadingSkeleton",
      "ReviewNote",
      "EmptyState",
    ]),
  },
  {
    id: "brand",
    title: "Agent blocks",
    text: "These take an agent's artwork and its color, through --agent-accent.",
    examples: examplesIn("brand", [
      "FeatureBanner",
      "AgentCard",
      "Callout",
      "AgentBadge",
      "Metric",
    ]),
  },
];
