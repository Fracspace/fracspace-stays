export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public errors: Record<string, unknown> = {}
  ) {
    super(message);
  }
}

/** Every call a page makes: api("quote", { ... }) or api("bookings?tab=upcoming"). Throws ApiError with words to show. */
export async function api<T = unknown>(
  path: string,
  body?: unknown,
  method = body === undefined ? "GET" : "POST"
): Promise<T> {
  const res = await fetch(
    `/api/${path.startsWith("auth/") ? path : `stays/${path}`}`,
    {
      method,
      headers:
        body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    }
  );
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success)
    throw new ApiError(
      res.status,
      json?.message ?? "Something went wrong. Please try again.",
      json?.errors
    );
  return json.data as T;
}

/** The answer of `bookings/:id/pay`, `passes/purchases` and `passes/:id/pay`. Leaves the page when there is something to pay. */
export function goToPayment(answer: {
  requiresPayment: boolean;
  payment: {
    web: { action: string; method: string; fields: Record<string, string> };
  } | null;
}): "leaving" | "done" {
  if (!answer.requiresPayment || !answer.payment) return "done"; // a pass or the wallet covered it: already confirmed
  const { action, method, fields } = answer.payment.web;
  const form = document.createElement("form");
  form.action = action;
  form.method = method;
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
  return "leaving";
}

/** After coming back from the payment page: asks once with payment-result, then keeps asking while the answer is "pending". */
export async function waitForPayment(
  type: "booking" | "pass",
  id: string,
  attemptId: string,
  signal: AbortSignal
) {
  const base = `${type === "pass" ? "passes" : "bookings"}/${encodeURIComponent(id)}`;
  const stopAt = Date.now() + 3 * 60_000;
  let r = await api<{
    next: "confirmed" | "pending" | "failed" | "expired" | "cancelled";
    shouldPoll?: boolean;
    pollAfterMs?: number | null;
    booking?: unknown;
    pass?: unknown;
  }>(`${base}/payment-result`, { attemptId, payload: {} });
  while (r.shouldPoll && Date.now() < stopAt && !signal.aborted) {
    await new Promise((ok) => setTimeout(ok, r.pollAfterMs ?? 3000));
    r = await api<typeof r>(`${base}/payment-status`).catch((e) =>
      e instanceof ApiError && e.status < 500 ? Promise.reject(e) : r
    ); // one lost answer must not end the wait
  }
  return r;
}
