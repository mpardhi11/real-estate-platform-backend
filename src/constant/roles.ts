export const ACTION_KEY = {
  USER: {
    BAN: "ban",
    GET: "get",
    CREATE: "create",
    DELETE: "delete",
    UPDATE: "update",
  },
  PROPERTY: {
    CREATE: "create",
    REJECT: "reject",
    APPROVE: "approve",
    VIEW_ALL: "view_all",
    DELETE_ANY: "delete_any",
    DELETE_OWN: "delete_own",
    UPDATE_ANY: "update_any",
    UPDATE_OWN: "update_own",
    VIEW_APPROVED: "view_approved",
  },
  APPOINTMENT: {
    MANAGE: "manage",
    FOLLOW_UP: "follow_up",
  },
} as const;

export const MODULE_KEY = {
  USER: "user",
  PROPERTY: "property",
  APPOINTMENT: "appointment",
} as const;
