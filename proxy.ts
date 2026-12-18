import { NextResponse, type NextRequest } from "next/server";
import { catalogueSource } from "@/lib/catalogue-source";
import { ErpError, erpConfigured, erpGet } from "@/lib/erp/client";

// The ERP rejects longer slugs, so they cannot exist and need no lookup.
const MAX_SLUG_LENGTH = 120;

// Rewrite missing slugs to a path with no route. Rewriting to Next's internal `/_not-found`
// works under `next start` but is served as a prerendered 200 page on Vercel, so use an
// ordinary unmatched path to get the router's real 404 response and the custom not-found UI.
const NOT_FOUND_PATH = "/__missing-page__";

type Lookup = { kind: "found" } | { kind: "missing" } | { kind: "moved"; slug: string } | { kind: "error" };

function productPath(slug: string): string {
  return `/products/${encodeURIComponent(slug)}`;
}

function categoryPath(slug: string): string {
  return `/collections/${encodeURIComponent(slug)}`;
}

function parseRoute(pathname: string): { kind: "product" | "category"; raw: string } | null {
  for (const [prefix, kind] of [
    ["/products/", "product"],
    ["/collections/", "category"],
  ] as const) {
    if (!pathname.startsWith(prefix)) continue;
    const raw = pathname.slice(prefix.length);
    return raw !== "" && !raw.includes("/") ? { kind, raw } : null;
  }
  return null;
}

async function lookup(path: string): Promise<Lookup> {
  try {
    const res = await erpGet<{ data: unknown }>(path);
    if (typeof res === "object" && res !== null && "redirect" in res) {
      const moved = (res as { redirect?: { slug?: unknown } }).redirect?.slug;
      if (typeof moved === "string" && moved !== "") return { kind: "moved", slug: moved };
    }
    return { kind: "found" };
  } catch (error) {
    if (error instanceof ErpError && error.status === 404 && error.kind === "http") return { kind: "missing" };
    // Do not turn an ERP outage or misconfiguration into a 404: let the page render its error state.
    console.warn("[proxy] storefront lookup failed:", error instanceof Error ? error.message : error);
    return { kind: "error" };
  }
}

/**
 * Missing products/categories and renamed slugs must be answered before the page renders:
 * with Cache Components the route shell streams with HTTP 200, so notFound()/permanentRedirect()
 * thrown inside the page would only produce a soft 404 or a client-side redirect.
 */
export async function proxy(request: NextRequest) {
  if (catalogueSource() !== "erp" || !erpConfigured()) return NextResponse.next();

  const route = parseRoute(request.nextUrl.pathname);
  if (!route) return NextResponse.next();

  let slug: string;
  try {
    slug = decodeURIComponent(route.raw);
  } catch {
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  }
  if (slug.length > MAX_SLUG_LENGTH) return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));

  const result = await lookup(
    route.kind === "product"
      ? `/api/v1/storefront/products/${encodeURIComponent(slug)}`
      : `/api/v1/storefront/categories/${encodeURIComponent(slug)}`,
  );

  if (result.kind === "missing") return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  if (result.kind === "moved") {
    const destination = route.kind === "product" ? productPath(result.slug) : categoryPath(result.slug);
    return NextResponse.redirect(new URL(destination, request.url), 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:slug", "/collections/:category"],
};
