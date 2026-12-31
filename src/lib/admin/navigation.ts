export const ADMIN_PATH = "/admin";
export const ADMIN_STORES_PATH = "/admin/winkels";
export const ADMIN_EXECUTIONS_PATH = "/admin/uitvoeringen";

export const ADMIN_NAVIGATION = [
  { key: "overview", href: ADMIN_PATH },
  { key: "stores", href: ADMIN_STORES_PATH },
  { key: "executions", href: ADMIN_EXECUTIONS_PATH },
] as const;
