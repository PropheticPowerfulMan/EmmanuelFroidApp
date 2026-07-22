export const businessDomains = [
  "residential_air_conditioning",
  "commercial_air_conditioning",
  "industrial_hvac",
  "cold_rooms",
  "industrial_refrigeration",
  "freezers",
  "refrigerators",
  "ventilation",
  "preventive_maintenance",
  "corrective_maintenance",
  "emergency_repairs",
  "energy_audits",
  "equipment_sales",
  "spare_parts",
  "maintenance_contracts",
  "industrial_consulting"
] as const;

export type BusinessDomain = (typeof businessDomains)[number];
