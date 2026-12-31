import { cookies } from "next/headers";
import { COOKIE, sameSite, stays } from "@/lib/fracspace";

const ID = "[A-Za-z0-9_-]+";
/** Everything the browser may ask for. Anything else is a 404, so this can't be used to reach other Fracspace APIs. */
const ALLOWED: [string, RegExp][] = [
  [
    "GET",
    new RegExp(
      `^(home|offers|likes|bookings|passes|passes/mine|payments/gateways|properties)$`
    ),
  ],
  ["GET", new RegExp(`^properties/${ID}(/calendar)?$`)],
  ["GET", new RegExp(`^(bookings|passes)/${ID}(/payment-status)?$`)],
  ["POST", new RegExp(`^(quote|holds|passes/purchases)$`)],
  ["POST", new RegExp(`^properties/${ID}/like$`)],
  [
    "POST",
    new RegExp(`^bookings/${ID}/(pay|payment-result|release|cancel|review)$`),
  ],
  ["POST", new RegExp(`^passes/${ID}/(pay|payment-result)$`)],
  ["PATCH", new RegExp(`^bookings/${ID}$`)],
];
/** Calls that start a payment or a booking: the website's own values are added here so no page can forget them. */
const PAYS = /^(bookings\/[^/]+\/pay|passes\/purchases|passes\/[^/]+\/pay)$/;

async function handle(
  req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const path = (await params).path.join("/");
  if (!ALLOWED.some(([m, re]) => m === req.method && re.test(path)))
    return Response.json(
      { success: false, message: "Not found" },
      { status: 404 }
    );
  if (req.method !== "GET" && !sameSite(req))
    return Response.json(
      { success: false, message: "Not allowed" },
      { status: 403 }
    );

  const jar = await cookies();
  const query = new URL(req.url).searchParams;
  if (path === "passes" || path === "payments/gateways")
    query.set("channel", "web");
  let body: Record<string, unknown> | undefined;
  if (req.method !== "GET") {
    body = await req.json().catch(() => ({}));
    if (PAYS.test(path)) {
      const host =
        req.headers.get("x-forwarded-host") ?? req.headers.get("host");
      const proto =
        req.headers.get("x-forwarded-proto") ??
        (host?.startsWith("localhost") ? "http" : "https");
      const fallbackOrigin = host
        ? `${proto}://${host}`
        : new URL(req.url).origin;
      const siteUrl = (
        process.env.NEXT_PUBLIC_SITE_URL || fallbackOrigin
      ).replace(/\/+$/, "");
      body = {
        ...body,
        channel: "web",
        returnUrl: `${siteUrl}/pay/return`,
      };
    }
    if (path === "holds") body = { ...body, channel: "web" };
  }
  const { status, json } = await stays(
    `/${path}${query.size ? `?${query}` : ""}`,
    { method: req.method, body, token: jar.get(COOKIE)?.value }
  );
  return Response.json(json, { status, headers: { "Cache-Control": "no-store" } });
}

export { handle as GET, handle as POST, handle as PATCH };
