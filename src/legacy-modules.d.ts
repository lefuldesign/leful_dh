// Ported legacy pages are plain JSX without types.
declare module "*.jsx" {
  import type { ComponentType } from "react";
  const Component: ComponentType<Record<string, unknown>>;
  export default Component;
}
declare module "bootstrap/dist/js/bootstrap.bundle.min.js";
