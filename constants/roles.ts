export const userRoles = [
  "super_administrator",
  "administrator",
  "commercial_manager",
  "technical_manager",
  "technician",
  "customer"
] as const;

export type UserRole = (typeof userRoles)[number];

export const roleLabels: Record<UserRole, string> = {
  super_administrator: "Super Administrator",
  administrator: "Administrator",
  commercial_manager: "Commercial Manager",
  technical_manager: "Technical Manager",
  technician: "Technician",
  customer: "Customer"
};
