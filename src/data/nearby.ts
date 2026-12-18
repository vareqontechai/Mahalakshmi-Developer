import type { NearbyItem } from "@/types/project";

const g = (group: string, places: string[]): NearbyItem[] =>
  places.map((place) => ({ group, place }));

export const HINGNA_CORRIDOR: NearbyItem[] = [
  ...g("Roads", [
    "Central Circle - Samruddhi Expressway", "Outer Ring Road", "Wardha Road",
    "Amravati Road", "Hingna Road", "Nagpur-Mumbai Expressway",
  ]),
  ...g("Hospitals", [
    "AIIMS", "National Cancer Institute", "Proposed Indo-UK Hospital", "Midas Hospital",
    "Suretech Hospital", "Swami Vivekanand Hospital", "Suraj Eye Care Hospital",
  ]),
  ...g("Logistics hubs", ["XSIO Logistics", "Orange City Logistics", "TCL", "CONCOR", "Patanjali Logistics Park"]),
  ...g("Schools & colleges", [
    "IIM Nagpur", "National Law University (NLU)", "IIIT Nagpur", "Wainganga Engineering College",
    "St Vincent Pallotti Engineering College", "D.Y. Patil School", "Government Engineering College",
    "Bhavan's School", "Narayana Vidyalaya", "Delhi Public School", "Mundle Public School",
    "Montfort School", "IRA International School",
  ]),
  ...g("Big companies", [
    "TCS", "HCL", "Infosys", "Tech Mahindra", "Global Logic", "L&T", "Persistent", "Lupin",
    "Hexaware", "Dassault Aviation", "Air India MRO", "SmartData", "Infocepts", "Patanjali Food Park",
  ]),
  ...g("Transport", ["Nagpur International Airport", "Metro Station", "City Bus", "Gumgaon Railway Station"]),
];