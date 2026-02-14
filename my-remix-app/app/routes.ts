import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // Homepage
  index("routes/home.tsx"),

  // Blog listing page
  route("blog", "routes/blog.tsx"),

  
  // Dynamic blog post page
  route("blog/:slug", "routes/blog.$slug.tsx"),
] satisfies RouteConfig;
