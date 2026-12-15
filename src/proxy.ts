import { auth } from "@/lib/auth/server";

export default auth.middleware({
  loginUrl: "/auth/sign-in",
  publicRoutes: [
    "/",
    "/about",
    "/films",
    "/documentaries",
    "/services",
    "/development",
    "/collaborate",
    "/team",
    "/journal",
    "/contact",
    "/api/enquiries",
    "/api/projects",
    "/api/journal",
    "/api/studio-telemetry",
    "/api/ai-brief",
    "/api/realtime",
    "/api/development",
    "/sitemap.xml",
    "/robots.txt",
  ],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
