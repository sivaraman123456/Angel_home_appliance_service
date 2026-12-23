export interface FaqItem {
  question: string;
  answer: string;
}

export const homepageFaqs: FaqItem[] = [
  {
    question: "How do I book an appliance repair service in Chennai?",
    answer:
      "You can book a service online through our Book Service page, call us directly using the Call Now button, or message us on WhatsApp with your appliance type and area in Chennai.",
  },
  {
    question: "Which appliances do your technicians service?",
    answer:
      "We service air conditioners (split, window, inverter), washing machines (front-load, top-load, semi-automatic), refrigerators, microwave ovens, and RO/UV water purifiers.",
  },
  {
    question: "Do you provide doorstep inspection at my home?",
    answer:
      "Yes. Our technicians visit your home in Chennai for on-site inspection and diagnosis so you do not have to transport heavy appliances unless workshop-level board repair is required.",
  },
  {
    question: "How are repair charges shared?",
    answer:
      "After inspecting the appliance and identifying the root cause, the technician explains the issue and shares the repair estimate before proceeding with any work.",
  },
  {
    question: "Which areas in Chennai do you cover?",
    answer:
      "We cover major residential and commercial neighborhoods across Chennai, Tamil Nadu. You can check the Service Areas section or confirm availability for your pincode when booking.",
  },
];
