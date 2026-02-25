// TODO: rename and add routes for your app
export const ROUTES = {
  HOME: '/',
} as const;

export type RouteValue = (typeof ROUTES)[keyof typeof ROUTES];
