import { FaBus, FaCar, FaVanShuttle } from "react-icons/fa6";

interface VehicleTypeIconProps {
  name?: string;
  toPerson?: number;
  className?: string;
}

export function VehicleTypeIcon({ name, toPerson, className }: VehicleTypeIconProps) {
  const lower = name?.toLowerCase() ?? "";

  if (lower.includes("bus") || lower.includes("coach")) {
    return <FaBus className={className} />;
  }
  if (
    lower.includes("van") ||
    lower.includes("microbus") ||
    lower.includes("minibus") ||
    lower.includes("shuttle")
  ) {
    return <FaVanShuttle className={className} />;
  }
  if (
    lower.includes("car") ||
    lower.includes("sedan") ||
    lower.includes("limo") ||
    lower.includes("suv")
  ) {
    return <FaCar className={className} />;
  }

  if (typeof toPerson === "number") {
    if (toPerson > 9) return <FaBus className={className} />;
    if (toPerson > 4) return <FaVanShuttle className={className} />;
  }

  return <FaCar className={className} />;
}

