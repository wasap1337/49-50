import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Если в вашем проекте уже есть routes.ts, не заменяйте его полностью.
// Просто добавьте две строки:
// route("auth", "routes/auth.tsx"),
// route("orders", "routes/orders.tsx"),
export default [
  index("routes/home.tsx"),
  route("menu", "routes/menu.tsx"),
  route("cart", "routes/cart.tsx"),
  route("checkout", "routes/checkout.tsx"),
  route("about", "routes/about.tsx"),
  route("auth", "routes/auth.tsx"),
  route("orders", "routes/orders.tsx"),
] satisfies RouteConfig;
