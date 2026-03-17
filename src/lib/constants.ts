export const API_ENDPOINTS = {
  AUTH: {
    SIGN_IN: "/api/auth/sign-in/email",
    SIGN_UP: "/api/auth/sign-up/email",
    SIGN_OUT: "/api/auth/sign-out",
    GET_SESSION: "/api/auth/get-session",
  },
  USERS: "/api/v1/users",
  MEALS: "/api/v1/meals",
  CATEGORIES: "/api/v1/categories",
  PROVIDERS: "/api/v1/provider-profiles",
  ORDERS: "/api/v1/orders",
  ORDER_ITEMS: "/api/v1/order-items",
  REVIEWS: "/api/v1/reviews",
} as const;

export const ORDER_STATUSES = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  COOKING: "COOKING",
  DELIVERING: "DELIVERING",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
} as const;

export const USER_ROLES = {
  CUSTOMER: "CUSTOMER",
  PROVIDER: "PROVIDER",
  ADMIN: "ADMIN",
} as const;
