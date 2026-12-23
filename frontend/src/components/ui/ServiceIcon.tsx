import {
  Droplets,
  Microwave,
  Refrigerator,
  WashingMachine,
  Wind,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = "h-6 w-6" }: ServiceIconProps) {
  switch (icon) {
    case "wind":
      return <Wind className={className} aria-hidden="true" />;
    case "washing-machine":
      return <WashingMachine className={className} aria-hidden="true" />;
    case "refrigerator":
      return <Refrigerator className={className} aria-hidden="true" />;
    case "microwave":
      return <Microwave className={className} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={className} aria-hidden="true" />;
  }
}
