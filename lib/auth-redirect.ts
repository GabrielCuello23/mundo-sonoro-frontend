export type AuthenticatedRole =
  | "BUYER"
  | "PRODUCER"
  | "STAFF"
  | "ADMIN"
  | "SUPERADMIN";

export function isBackofficeRole(role: string | null | undefined): boolean {
  return role !== undefined && role !== null && role.toUpperCase() !== "BUYER";
}

export function getBackofficeUrl(): string {
  return process.env.NEXT_PUBLIC_BACKOFFICE_URL || "http://localhost:5173";
}
