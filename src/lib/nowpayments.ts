import crypto from "crypto";

const NOWPAYMENTS_API = "https://api.nowpayments.io/v1";

export interface NowPaymentsInvoiceResponse {
  id: string;
  invoice_url: string;
  order_id?: string;
  price_amount?: number;
  price_currency?: string;
}

export interface NowPaymentsIpnPayload {
  payment_id?: number | string;
  payment_status?: string;
  order_id?: string;
  order_description?: string;
  price_amount?: number;
  price_currency?: string;
  pay_amount?: number;
  pay_currency?: string;
  actually_paid?: number;
  outcome_amount?: number;
  outcome_currency?: string;
  invoice_id?: string;
  [key: string]: unknown;
}

export function getNowPaymentsApiKey(): string | undefined {
  return process.env.NOWPAYMENTS_API_KEY;
}

export function getNowPaymentsIpnSecret(): string | undefined {
  return process.env.NOWPAYMENTS_IPN_SECRET;
}

export function isNowPaymentsConfigured(): boolean {
  return Boolean(getNowPaymentsApiKey());
}

export function getAppBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function getIpnCallbackUrl(): string {
  return (
    process.env.NOWPAYMENTS_IPN_CALLBACK_URL ??
    `${getAppBaseUrl()}/api/webhooks/nowpayments`
  );
}

export async function createNowPaymentsInvoice(input: {
  orderId: string;
  amountEur: number;
  description: string;
  successUrl: string;
  cancelUrl: string;
}): Promise<NowPaymentsInvoiceResponse> {
  const apiKey = getNowPaymentsApiKey();
  if (!apiKey) {
    throw new Error("NOWPayments API key mungon (NOWPAYMENTS_API_KEY)");
  }

  const res = await fetch(`${NOWPAYMENTS_API}/invoice`, {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      price_amount: input.amountEur,
      price_currency: "eur",
      order_id: input.orderId,
      order_description: input.description.slice(0, 150),
      ipn_callback_url: getIpnCallbackUrl(),
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      is_fixed_rate: true,
      is_fee_paid_by_user: false,
    }),
  });

  const data = (await res.json()) as NowPaymentsInvoiceResponse & {
    message?: string;
  };

  if (!res.ok) {
    throw new Error(
      data.message ?? `NOWPayments gabim ${res.status}: ${JSON.stringify(data)}`
    );
  }

  if (!data.invoice_url || !data.id) {
    throw new Error("NOWPayments nuk ktheu invoice_url");
  }

  return data;
}

/** HMAC-SHA512 — https://documenter.getpostman.com/view/7907941/2s93JusNJt#ipn */
export function verifyNowPaymentsSignature(
  body: Record<string, unknown>,
  signatureHeader: string | null
): boolean {
  const secret = getNowPaymentsIpnSecret();
  if (!secret || !signatureHeader) return false;

  const sorted = JSON.stringify(body, Object.keys(body).sort());
  const expected = crypto
    .createHmac("sha512", secret)
    .update(sorted)
    .digest("hex");

  try {
    return crypto.timingSafeEqual(
      Buffer.from(expected, "utf8"),
      Buffer.from(signatureHeader, "utf8")
    );
  } catch {
    return false;
  }
}

const PAID_STATUSES = new Set(["finished", "confirmed"]);

export function isNowPaymentsPaidStatus(status: string | undefined): boolean {
  if (!status) return false;
  return PAID_STATUSES.has(status.toLowerCase());
}

export function isNowPaymentsFailedStatus(status: string | undefined): boolean {
  if (!status) return false;
  const s = status.toLowerCase();
  return s === "failed" || s === "expired" || s === "refunded";
}
