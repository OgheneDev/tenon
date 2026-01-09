import { redirect } from "next/navigation";

export default function DocsPage() {
  // This will immediately move the user to the Getting Started route
  redirect("/docs/getting-started");
}
