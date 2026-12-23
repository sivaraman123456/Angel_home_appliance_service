import type { FaqItem } from "@/data/faqs";

export type ServiceIconKey =
  | "wind"
  | "washing-machine"
  | "refrigerator"
  | "microwave"
  | "droplets";

export interface ApplianceService {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  fullDescription: string;
  highlights: string[];
  applianceTypes: string[];
  commonProblems: string[];
  repairProcess: {
    title: string;
    description: string;
  }[];
  faqs: FaqItem[];
  icon: ServiceIconKey;
  accentLabel: string;
  image: string;
  imageAlt: string;
  whatsappEnquiry: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const applianceServices: ApplianceService[] = [
  {
    id: "ac-repair",
    slug: "/ac-repair-chennai",
    title: "AC Repair and Service",
    shortTitle: "AC Repair",
    summary:
      "Split, window, and inverter air conditioner inspection, cooling diagnostics, gas leak checks, and seasonal servicing.",
    fullDescription:
      "We provide doorstep air conditioner inspection, routine servicing, and fault diagnosis across Chennai. Whether your split, window, or inverter AC is blowing warm air, leaking water indoors, or tripping the power supply, our technicians inspect the indoor and outdoor units carefully and share a clear estimate before proceeding.",
    highlights: ["Cooling issues", "Water leakage", "Jet pump cleaning"],
    applianceTypes: [
      "Split Air Conditioners",
      "Window Air Conditioners",
      "Inverter Air Conditioners",
      "Cassette & Light Commercial Units",
    ],
    commonProblems: [
      "Insufficient cooling or warm air from the indoor unit",
      "Water dripping or drainage pipe blockage",
      "Unusual noise or vibration from indoor/outdoor units",
      "Outdoor compressor or fan motor not starting",
      "Bad odour or dust buildup on cooling coils",
      "Refrigerant leak detection and pressure check",
    ],
    repairProcess: [
      {
        title: "Doorstep Unit Inspection",
        description:
          "Technician checks airflow, coil condition, electrical connections, and thermostat response.",
      },
      {
        title: "Fault Diagnosis & Estimate",
        description:
          "Root cause is explained clearly along with an upfront repair or servicing estimate.",
      },
      {
        title: "Servicing or Component Repair",
        description:
          "Coil cleaning, drain line clearing, capacitor/PCB checks, or leak rectification is carried out.",
      },
      {
        title: "Cooling & Airflow Test",
        description:
          "Temperature drop, drain flow, and amp draw are verified before handover.",
      },
    ],
    faqs: [
      {
        question: "Do you service both split and window ACs in Chennai?",
        answer:
          "Yes, we inspect and service split, window, and inverter air conditioners at your doorstep across our Chennai service areas.",
      },
      {
        question: "What is included in routine AC servicing?",
        answer:
          "Routine servicing typically covers air filter cleaning, indoor evaporator coil and blower cleaning, drain line flushing, and outdoor condenser unit inspection.",
      },
      {
        question: "Can you check why my AC is leaking water indoors?",
        answer:
          "Yes. Indoor water leakage is commonly caused by a clogged drain pipe, dirty coils, or improper unit tilt. Our technician will inspect and clear the issue.",
      },
    ],
    icon: "wind",
    accentLabel: "Split • Window • Inverter",
    image: "/images/services/ac-repair.jpg",
    imageAlt: "Technician inspecting a split air conditioner for a homeowner",
    whatsappEnquiry:
      "Hello, I need AC repair or servicing in Chennai. Please share availability.",
    seo: {
      title: "AC Repair and Service in Chennai",
      description:
        "Doorstep split, window, and inverter AC repair, coil cleaning, and cooling diagnostics in Chennai by ANGLE Home Appliance Services.",
      keywords: [
        "AC repair Chennai",
        "AC service Chennai",
        "split AC repair",
        "inverter AC service Chennai",
      ],
    },
  },
  {
    id: "washing-machine-repair",
    slug: "/washing-machine-repair-chennai",
    title: "Washing Machine Repair",
    shortTitle: "Washing Machine",
    summary:
      "Front-load, top-load, and semi-automatic washing machine diagnostics for spin, drainage, vibration, and PCB faults.",
    fullDescription:
      "From front-load and top-load fully automatic washers to semi-automatic machines, we diagnose mechanical, water-inlet, drainage, and electronic control issues at your home in Chennai. Our technicians test motors, drain pumps, inlet valves, and sensors systematically before recommending any repair.",
    highlights: ["Drainage & spin", "Drum & motor", "Error code checks"],
    applianceTypes: [
      "Front-Load Fully Automatic",
      "Top-Load Fully Automatic",
      "Semi-Automatic Twin Tub",
      "Washer-Dryer Combo Units",
    ],
    commonProblems: [
      "Washing machine not draining water or stopping mid-cycle",
      "Drum not spinning or agitating properly",
      "Excessive vibration, shaking, or loud knocking sounds",
      "Water inlet valve not filling or continuous water overflow",
      "Door lock / lid switch error codes on display",
      "Power supply or control board (PCB) failure",
    ],
    repairProcess: [
      {
        title: "Cycle & Error Check",
        description:
          "Technician inspects error codes, power input, water inlet pressure, and drain hose.",
      },
      {
        title: "Component Diagnostics",
        description:
          "Drain pump, motor, belt, shock absorbers, and PCB are tested to pinpoint the fault.",
      },
      {
        title: "Transparent Estimate & Repair",
        description:
          "After your approval of the estimate, faulty parts are repaired or replaced.",
      },
      {
        title: "Spin & Leak Verification",
        description:
          "A test wash/spin cycle is run to confirm smooth drainage, balance, and operation.",
      },
    ],
    faqs: [
      {
        question: "Do you repair both front-load and top-load washing machines?",
        answer:
          "Yes, our technicians handle front-load, top-load, and semi-automatic washing machines at your home.",
      },
      {
        question: "My washing machine shows an error code and won't spin. Can you help?",
        answer:
          "Yes. Error codes often point to door lock, drain pump, water level sensor, or motor issues. We diagnose the exact cause on-site.",
      },
      {
        question: "Do I need to bring my washing machine to a service center?",
        answer:
          "No, inspection and most repairs are completed right at your doorstep in Chennai.",
      },
    ],
    icon: "washing-machine",
    accentLabel: "Front-Load • Top-Load",
    image: "/images/services/washing-machine-repair.jpg",
    imageAlt:
      "Appliance technician with a customer next to a front-load washing machine",
    whatsappEnquiry:
      "Hello, I need washing machine repair service in Chennai. Please let me know available slots.",
    seo: {
      title: "Washing Machine Repair in Chennai",
      description:
        "Doorstep front-load, top-load, and semi-automatic washing machine repair in Chennai for spin, drain, and PCB issues.",
      keywords: [
        "washing machine repair Chennai",
        "front load washing machine service",
        "top load washer repair Chennai",
      ],
    },
  },
  {
    id: "refrigerator-repair",
    slug: "/refrigerator-repair-chennai",
    title: "Refrigerator Repair",
    shortTitle: "Refrigerator",
    summary:
      "Single-door, double-door, and side-by-side fridge repair for cooling loss, compressor issues, and thermostat faults.",
    fullDescription:
      "A refrigerator running warm or freezing unevenly needs prompt, accurate diagnostics to protect your groceries. We inspect single-door, double-door, frost-free, and side-by-side refrigerators across Chennai—checking compressors, relays, defrost heaters, fans, thermostats, and door gaskets on-site.",
    highlights: ["No cooling", "Frost buildup", "Thermostat & relay"],
    applianceTypes: [
      "Single-Door Direct Cool",
      "Double-Door Frost-Free",
      "Side-by-Side Refrigerators",
      "Inverter Refrigerators",
    ],
    commonProblems: [
      "Freezer is cold but fresh food compartment is not cooling",
      "Complete cooling loss in both compartments",
      "Excessive ice or frost buildup on evaporator coils",
      "Water leaking inside the fridge or underneath",
      "Compressor clicking, overheating, or running continuously",
      "Worn door gasket causing condensation",
    ],
    repairProcess: [
      {
        title: "Cooling & Airflow Check",
        description:
          "Technician inspects compartment temperatures, fan operation, and door seal.",
      },
      {
        title: "Electrical & Sealed System Check",
        description:
          "Thermostat, defrost timer/bimetal, overload relay, and compressor are tested.",
      },
      {
        title: "Estimate & Repair",
        description:
          "We share the diagnosis and repair estimate before replacing parts or servicing.",
      },
      {
        title: "Temperature Stability Check",
        description:
          "Cooling cycle and compressor cut-off are verified after repair.",
      },
    ],
    faqs: [
      {
        question: "Why is my freezer working while the lower fridge section is warm?",
        answer:
          "In frost-free refrigerators, this is often caused by a blocked air vent, defrost system fault, or evaporator fan issue. Our technician will test these components on-site.",
      },
      {
        question: "Do you repair inverter and side-by-side refrigerators?",
        answer:
          "Yes, we diagnose single-door, double-door, inverter, and side-by-side models.",
      },
      {
        question: "How soon can a technician inspect my refrigerator?",
        answer:
          "You can select your preferred date and time slot on our Book Service page or call us directly for same-day slot availability.",
      },
    ],
    icon: "refrigerator",
    accentLabel: "Single • Double • Side-by-Side",
    image: "/images/services/refrigerator-repair.jpg",
    imageAlt: "Technician discussing refrigerator service with a homeowner",
    whatsappEnquiry:
      "Hello, I need refrigerator repair in Chennai. Please share technician availability.",
    seo: {
      title: "Refrigerator Repair in Chennai",
      description:
        "Doorstep fridge repair in Chennai for single-door, double-door, and side-by-side refrigerators with cooling or compressor issues.",
      keywords: [
        "refrigerator repair Chennai",
        "fridge repair Chennai",
        "double door fridge service",
      ],
    },
  },
  {
    id: "microwave-oven-repair",
    slug: "/microwave-oven-repair-chennai",
    title: "Microwave Oven Repair",
    shortTitle: "Microwave Oven",
    summary:
      "Solo, grill, and convection microwave repair covering heating failure, turntable motor, keypad, and magnetron checks.",
    fullDescription:
      "Microwave ovens contain high-voltage components that require safe, trained handling. Our technicians inspect solo, grill, and convection microwaves in Chennai for heating failure, unresponsive touchpads, sparking, turntable motor issues, and door interlock faults.",
    highlights: ["Not heating", "Touchpad issues", "Turntable & door"],
    applianceTypes: [
      "Solo Microwave Ovens",
      "Grill Microwave Ovens",
      "Convection Microwave Ovens",
      "Built-In Kitchen Microwaves",
    ],
    commonProblems: [
      "Microwave runs and lights up but food does not heat",
      "Touchpad buttons or rotary dial not responding",
      "Turntable plate not rotating during operation",
      "Sparking or burning smell inside the cavity",
      "Door latch / safety interlock switch error",
      "Microwave shutting off suddenly or blowing fuse",
    ],
    repairProcess: [
      {
        title: "Safety & Power Inspection",
        description:
          "Technician safely discharges high-voltage parts and checks power supply and fuses.",
      },
      {
        title: "Component Testing",
        description:
          "Magnetron, diode, capacitor, door switches, and control panel are diagnosed.",
      },
      {
        title: "Upfront Estimate & Repair",
        description:
          "Repairs or part replacements are done only after you approve the estimate.",
      },
      {
        title: "Heating & Safety Test",
        description:
          "Heating performance, turntable rotation, and door interlocks are tested.",
      },
    ],
    faqs: [
      {
        question: "Why does my microwave spin and light up without heating?",
        answer:
          "This commonly indicates an issue with the magnetron, high-voltage diode, capacitor, or door interlock switch. We test each part safely before quoting.",
      },
      {
        question: "Do you repair convection and grill microwave ovens?",
        answer:
          "Yes, we service solo, grill, and convection microwave ovens across Chennai.",
      },
      {
        question: "Is it safe to use a microwave that sparks inside?",
        answer:
          "No—please unplug the unit and avoid using it until a technician inspects the waveguide cover, cavity paint, and heating components.",
      },
    ],
    icon: "microwave",
    accentLabel: "Solo • Grill • Convection",
    image: "/images/services/microwave-oven-repair.jpg",
    imageAlt: "Technician shaking hands with a customer beside a microwave oven",
    whatsappEnquiry:
      "Hello, I need microwave oven repair in Chennai. Please let me know available slots.",
    seo: {
      title: "Microwave Oven Repair in Chennai",
      description:
        "Safe doorstep repair for solo, grill, and convection microwave ovens in Chennai—heating issues, touchpads, and turntable motors.",
      keywords: [
        "microwave oven repair Chennai",
        "convection microwave repair",
        "microwave not heating repair Chennai",
      ],
    },
  },
  {
    id: "water-purifier-service",
    slug: "/water-purifier-service-chennai",
    title: "Water Purifier Service",
    shortTitle: "Water Purifier",
    summary:
      "RO, UV, and UF water purifier servicing including filter replacement, membrane inspection, and low-flow troubleshooting.",
    fullDescription:
      "Clean drinking water depends on timely filter maintenance and properly functioning RO/UV stages. We service wall-mounted and under-sink water purifiers across Chennai, handling sediment/carbon filter changes, RO membrane checks, booster pump troubleshooting, and leakage repairs.",
    highlights: ["Filter & RO kit", "Low water flow", "Leakage fix"],
    applianceTypes: [
      "RO (Reverse Osmosis) Purifiers",
      "UV & UF Water Purifiers",
      "RO + UV + TDS Controller Units",
      "Under-Sink & Wall-Mounted Units",
    ],
    commonProblems: [
      "Slow or no purified water flow into storage tank",
      "Unusual taste or odour in drinking water",
      "Water leaking from filter housings or elbow joints",
      "Booster pump noise or purifier not switching off",
      "UV lamp or SMPS power adapter failure",
      "Routine periodic filter & membrane servicing",
    ],
    repairProcess: [
      {
        title: "Flow & Stage Inspection",
        description:
          "Technician checks inlet water pressure, pre-filter condition, and tank float valve.",
      },
      {
        title: "Filter & Pump Diagnostics",
        description:
          "Sediment, carbon, RO membrane, UV chamber, and booster pump are inspected.",
      },
      {
        title: "Filter Service or Repair",
        description:
          "With your approval, worn cartridges are replaced and joints/valves are sealed.",
      },
      {
        title: "Flush & Output Check",
        description:
          "System is flushed and checked for steady flow, auto shut-off, and zero leaks.",
      },
    ],
    faqs: [
      {
        question: "How often should a water purifier be serviced?",
        answer:
          "Filter replacement intervals depend on your local water TDS and daily usage. We inspect your pre-filter and internal stages to advise what actually needs replacement.",
      },
      {
        question: "Do you fix water purifier leaks and low water flow?",
        answer:
          "Yes, we troubleshoot clogged filters, worn O-rings, faulty solenoid valves, and weak booster pumps at your home.",
      },
      {
        question: "Do you service both RO and UV water purifiers?",
        answer:
          "Yes, we service RO, UV, UF, and multi-stage combination water purifiers in Chennai.",
      },
    ],
    icon: "droplets",
    accentLabel: "RO • UV • UF Systems",
    image: "/images/services/water-purifier-service.jpg",
    imageAlt: "Technician testing an RO water purifier with a customer",
    whatsappEnquiry:
      "Hello, I need water purifier service or filter check in Chennai. Please share availability.",
    seo: {
      title: "Water Purifier Service in Chennai",
      description:
        "RO, UV, and UF water purifier repair and filter servicing in Chennai by ANGLE Home Appliance Services.",
      keywords: [
        "water purifier service Chennai",
        "RO service Chennai",
        "RO water purifier repair",
      ],
    },
  },
];

export function getServiceById(id: string): ApplianceService | undefined {
  return applianceServices.find((s) => s.id === id);
}
