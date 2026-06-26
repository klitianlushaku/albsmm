import { formatQuantity } from "./services-packages";

const DEFAULT_USERNAME = "klitianlushaku";

export function getInstagramOrderUsername(): string {
  const raw =
    process.env.NEXT_PUBLIC_INSTAGRAM_ORDER_USERNAME?.trim() ||
    DEFAULT_USERNAME;
  return raw.replace(/^@+/, "");
}

export function getInstagramProfileUrl(username?: string): string {
  const user = (username ?? getInstagramOrderUsername()).replace(/^@+/, "");
  return `https://www.instagram.com/${user}/`;
}

export function getInstagramDmUrl(username?: string): string {
  const user = (username ?? getInstagramOrderUsername()).replace(/^@+/, "");
  return `https://ig.me/m/${user}`;
}

export function buildInstagramOrderMessage(options: {
  platformName: string;
  quantity: number;
  label: string;
  priceEur: number;
  targetLink?: string;
}): string {
  const qty = formatQuantity(options.quantity);
  let message = `Përshëndetje! Dëshiroj të porosis: ${qty} ${options.label} — ${options.platformName} (€${options.priceEur.toFixed(2)}).`;

  const link = options.targetLink?.trim();
  if (link) {
    message += `\nLinku: ${link}`;
  } else {
    message += "\nDo ta dërgoj linkun e profilit/postimit.";
  }

  return message;
}

export async function openInstagramOrder(message: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(message);
  } catch {
    /* clipboard blocked — user can still write manually */
  }

  window.open(getInstagramDmUrl(), "_blank", "noopener,noreferrer");
}
