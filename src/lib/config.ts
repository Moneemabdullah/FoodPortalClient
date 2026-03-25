const envApiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

export const API_BASE_URL =
    envApiBaseUrl ||
    (process.env.NODE_ENV === "development" ? "http://localhost:4040" : "");

export const APP_NAME = "FoodPortal";
export const APP_DESCRIPTION = "Best food delivery platform";

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: DEFAULT_PAGE_SIZE,
};

export const CART = {
  MAX_ITEMS: 50,
  STORAGE_KEY: "food-portal-cart",
};

export const AUTH = {
  SESSION_KEY: "food-portal-session",
  REDIRECT_DELAY: 2000,
};
