export const site = {
  name: "Mahalaxmi Infra",
  tagline: "A Tradition of Trust",
  description:
    "Premium plotted developments in Nagpur by Mahalaxmi Infra, planned around nature, connectivity and long-term value.",
  phone: "+91 70202 10879",
  phoneHref: "tel:+917020210879",
  whatsapp: "917020210879", // country code + number, no + or spaces
  email: "petkarp1995@gmail.com",
  address: "Mahalaxmi Infra Head Office: N-103, 104 Laxmivihar Apartment, Beside Hotel Airport Center Point, Wardha Road, Somalwada, Nagpur - 440025",
  reraAgentNo: "A50500029494", // client's MahaRERA agent number
  partnerNote: "Authorized channel partner of Mahalaxmi Infra.",
  copyrightYear: 2026,
  social: {
  youtube: "https://www.youtube.com/channel/UC4bvBlUgF6CWV0B8M3P0vCQ",
  instagram: "https://www.instagram.com/mahalaxminagpur/",
  },
  url: "https://pp.mahalaxmiinfra.in", // TODO: real subdomain
  developer: {
  name: "VareqonTech.ai",
  url: "https://www.vareqontech.ai/",
  logo: { src: "/vareqon-logo.png", width: 314, height: 96},
  },
  location: { lat: 21.0946651, lng: 79.0662868 },
};

export const maps = {
  embed: `https://maps.google.com/maps?q=${site.location.lat},${site.location.lng}&z=16&output=embed`,
  view: `https://www.google.com/maps/search/?api=1&query=${site.location.lat},${site.location.lng}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${site.location.lat},${site.location.lng}`,
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Amenities", href: "/amenities" },
  { label: "Events", href: "/events" },
  { label: "Blogs", href: "/blogs" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact" },
];