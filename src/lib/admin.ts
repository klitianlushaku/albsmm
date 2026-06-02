export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const list =
    process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(",").map((e) =>
      e.trim().toLowerCase()
    ) ?? [];
  return list.includes(email.toLowerCase());
}
