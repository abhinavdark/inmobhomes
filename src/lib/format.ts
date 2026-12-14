import type { OperationType, PropertyStatus } from "@/types/real-estate";

export function formatPrice(
  price: number | null | undefined,
  operation: OperationType = "sale",
  consultPrice = false
): string {
  if (consultPrice || price === null || price === undefined || price <= 0) {
    return "Precio a consultar";
  }
  const formatted = new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 0,
  }).format(price);
  if (operation === "longterm") {
    return `${formatted} €/mes`;
  }
  if (operation === "rental") {
    return `${formatted} €/noche`;
  }
  return `${formatted} €`;
}

export function formatArea(area: number | null | undefined): string | null {
  if (area === null || area === undefined || area <= 0) return null;
  const formatted = new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 0,
  }).format(Math.round(area));
  return `${formatted} m²`;
}

export function formatDateES(isoDate: string | null | undefined): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const PROPERTY_TYPE_LABELS: Record<string, string> = {
  flat: "Piso",
  penthouse: "Ático",
  apartment: "Apartamento",
  bungalow: "Bungalow",
  villa: "Chalet / Villa",
  finca: "Finca",
  farmhouse: "Granja",
  country_house: "Casa de campo",
  town_house: "Casa de pueblo",
  terraced_house: "Casa adosada",
  semi_detached_house: "Chalet pareado",
  detached_house: "Casa unifamiliar",
  house: "Casa",
  duplex: "Dúplex",
  triplex: "Tríplex",
  plot: "Parcela",
  office: "Oficina",
  building: "Edificio",
};

export function getPropertyTypeLabel(type: string): string {
  return PROPERTY_TYPE_LABELS[type] ?? "Residencia";
}

const STATUS_LABELS: Record<PropertyStatus, string> = {
  available: "Disponible",
  sold: "Vendida",
  reserved: "Reservada",
  rented: "Alquilada",
};

export function getStatusLabel(status: PropertyStatus): string {
  return STATUS_LABELS[status] ?? "Disponible";
}

const FEATURE_LABELS: Record<string, string> = {
  // Equipment
  "alarm-system": "Sistema de alarma",
  attic: "Buhardilla",
  barbecue: "Zona de barbacoa",
  bars: "Rejas de seguridad",
  cellar: "Bodega",
  "dining-room": "Comedor independiente",
  electricity: "Suministro eléctrico",
  "emergency-exit": "Salida de emergencia",
  "enclosed-plot": "Parcela cerrada",
  "fire-system": "Sistema contra incendios",
  fireplace: "Chimenea",
  garage: "Garaje",
  garden: "Jardín privado",
  gas: "Gas canalizado",
  "green-areas": "Zonas verdes",
  gym: "Gimnasio",
  internet: "Fibra / Internet",
  "laundry-room": "Cuarto de lavado",
  "multi-sports-court": "Pista polideportiva",
  "office-area": "Zona de despacho",
  "open-terrace": "Terraza descubierta",
  "paddle-court": "Pista de pádel",
  "perimeter-alarm": "Alarma perimetral",
  playground: "Área infantil",
  "rest-area": "Zona de descanso",
  safe: "Caja fuerte",
  "security-door": "Puerta blindada",
  solarium: "Solárium",
  "storage-room": "Trastero",
  telephone: "Línea telefónica",
  "tennis-court": "Pista de tenis",
  wardrobe: "Armarios empotrados",
  water: "Agua corriente",
  // Features
  "adapted-disabled": "Acceso adaptado",
  "concierge-service": "Servicio de conserjería",
  "disabled-access": "Movilidad reducida",
  divisions: "Divisiones interiores",
  elevator: "Ascensor",
  exterior: "Exterior",
  "gated-community": "Urbanización cerrada",
  "has-offices": "Despachos habilitados",
  interior: "Interior",
  luminous: "Muy luminosa",
  "pets-allowed": "Admite mascotas",
  "security-24h": "Seguridad 24 horas",
  "street-lighting": "Alumbrado público",
  urbanized: "Parcela urbanizada",
  vado: "Vado permanente",
};

export function getFeatureLabel(key: string): string {
  return FEATURE_LABELS[key] ?? key.replace(/-/g, " ");
}

const HEATING_LABELS: Record<string, string> = {
  aerothermia: "Aerotermia",
  centralised: "Calefacción central",
  natural_gas: "Gas natural",
  not_available: "No especificada",
};

export function getHeatingLabel(val: string | undefined): string | null {
  if (!val || val === "not_available") return null;
  return HEATING_LABELS[val] ?? val;
}

const POOL_LABELS: Record<string, string> = {
  private: "Piscina privada",
  community: "Piscina comunitaria",
  not_available: "",
};

export function getPoolLabel(val: string | undefined): string | null {
  if (!val || val === "not_available") return null;
  return POOL_LABELS[val] ?? null;
}

const ORIENTATION_LABELS: Record<string, string> = {
  north: "Norte",
  south: "Sur",
  east: "Este",
  west: "Oeste",
  northeast: "Noreste",
  northwest: "Noroeste",
  southeast: "Sureste",
  southwest: "Suroeste",
};

export function getOrientationLabel(val: string): string {
  return ORIENTATION_LABELS[val] ?? val;
}

const FURNITURE_LABELS: Record<string, string> = {
  furnished: "Amueblada",
  furnished_kitchen: "Cocina equipada",
  unfurnished: "Sin amueblar",
};

export function getFurnitureLabel(val: string | undefined): string | null {
  if (!val) return null;
  return FURNITURE_LABELS[val] ?? null;
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
