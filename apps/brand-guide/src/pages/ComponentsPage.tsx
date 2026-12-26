import { ExampleSection } from "@/guide/ExampleSection.tsx";
import { exampleGroups } from "@/guide/examples.ts";

export function ComponentsPage() {
  return exampleGroups.map((group) => <ExampleSection key={group.id} group={group} />);
}
