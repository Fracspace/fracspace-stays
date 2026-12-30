import "server-only";

const API = process.env.FRACSPACE_API_URL!; // https://staged.fracspace.com while building, https://apitest.fracspace.com live
const KEY = process.env.FRACSPACE_API_KEY!;

export const COOKIE = "fs_token";

/** One call to the stays API, from the server only. `revalidate` caches public pages; leave it out for prices and anything personal. */
export async function stays(
  path: string,
  opts: {
    method?: string;
    body?: unknown;
    token?: string;
    ip?: string;
    revalidate?: number;
  } = {}
) {
  try {
    const res = await fetch(`${API}/api/v1/stays${path}`, {
      method: opts.method ?? "GET",
      headers: {
        "x-api-key": KEY,
        ...(opts.body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
        ...(opts.ip ? { "x-forwarded-for": opts.ip } : {}),
      },
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: AbortSignal.timeout(20_000),
      ...(opts.revalidate
        ? { next: { revalidate: opts.revalidate } }
        : { cache: "no-store" as const }),
    });
    const json = await res
      .json()
      .catch(() => ({
        success: false,
        message: "Something went wrong. Please try again.",
      }));
    return { status: res.status, json };
  } catch {
    return {
      status: 504,
      json: {
        success: false,
        message: "This is taking too long. Please try again.",
      },
    };
  }
}

/** Only our own pages may send changes: other sites can't use the visitor's cookie. */
export function sameSite(req: Request) {
  const origin = req.headers.get("origin");
  return (
    Boolean(origin) &&
    new URL(origin!).host ===
      (req.headers.get("x-forwarded-host") ?? req.headers.get("host"))
  );
}
