import { cookies } from "next/headers";
import { COOKIE, sameSite, stays } from "@/lib/fracspace";

type Ctx = { params: Promise<{ action: string }> };

export async function POST(req: Request, { params }: Ctx) {
  if (!sameSite(req))
    return Response.json(
      { success: false, message: "Not allowed" },
      { status: 403 }
    );
  const { action } = await params;
  const jar = await cookies();
  if (action === "logout") {
    jar.delete(COOKIE);
    return Response.json({ success: true });
  }
  if (action !== "send-otp" && action !== "verify-otp")
    return Response.json(
      { success: false, message: "Not found" },
      { status: 404 }
    );

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim();
  const { status, json } = await stays(`/web-auth/${action}`, {
    method: "POST",
    body: await req.json(),
    ip,
  });
  if (action === "verify-otp" && status === 200) {
    const { token, expiresInSeconds, ...rest } = json.data;
    jar.set(COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: expiresInSeconds,
    });
    return Response.json({ ...json, data: rest }); // the token never reaches the browser's JavaScript
  }
  return Response.json(json, { status });
}

/** GET /api/auth/me → the signed-in person, or data: null */
export async function GET(_req: Request, { params }: Ctx) {
  if ((await params).action !== "me")
    return Response.json(
      { success: false, message: "Not found" },
      { status: 404 }
    );
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return Response.json({ success: true, data: null });
  const { status, json } = await stays("/web-auth/me", { token });
  if (status === 401) {
    jar.delete(COOKIE);
    return Response.json({ success: true, data: null });
  }
  return Response.json(json, { status });
}
