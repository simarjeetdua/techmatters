export const PROJECT_CATEGORIES = ["full-stack", "ai", "saas", "backend", "frontend", "cloud-devops"] as const;
export const IDEA_CATEGORIES = ["beginner", "intermediate", "advanced-full-stack", "ai-agentic", "saas", "cloud-devops"] as const;
export const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;
export const HTTP_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;
/** The lowest price a project may be sold for, in rupees. */
export const MINIMUM_PRICE_INR = 1000;
export const PACKAGE_MANAGERS = ["npm", "pnpm", "yarn", "bun", "pip", "uv", "poetry", "none"] as const;
export const SCREENSHOT_DEVICES = ["desktop", "mobile"] as const;
export const ORDER_STATUSES = ["awaiting-payment", "checking", "paid", "completed"] as const;
export const ORDER_EVENTS = ["placed", "payment-sent", "payment-not-found", "payment-confirmed", "completed"] as const;
export const MESSAGE_STATUSES = ["new", "read", "replied", "archived"] as const;
