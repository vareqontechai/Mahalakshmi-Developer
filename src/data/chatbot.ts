
import { projects } from "@/data/projects";
import { site, maps } from "@/data/site";
import type { Project } from "@/types/project";
import type { BrochureInfo } from "@/lib/enquiry";

// ==================================================
// TYPES
// ==================================================

export interface BotLink {
  label: string;
  href: string;
}

export interface BotReply {
  text: string;
  links?: BotLink[];
  action?: "enquiry" | "whatsapp";
  actionLabel?: string;
  project?: string;
  brochure?: BrochureInfo;
}

export interface QuestionCategory {
  title: string;
  questions: string[];
}

// ==================================================
// QUESTION CATEGORIES
// ==================================================

export const questionCategories: QuestionCategory[] = [
  {
    title: "🏡 About Project",
    questions: [
      "What is the total project area?",
      "What are the main features of this project?",
      "How many plots or flats are there?",
      "What is the current project status?",
    ],
  },
  {
    title: "📍 Project Location",
    questions: [
      "Where is the project located?",
      "What are the nearby locations?",
    ],
  },
  {
    title: "📐 Available Plot Sizes",
    questions: [
      "What plot sizes are available?",
      "Are corner plots available?",
      "Are plots available for immediate booking?",
    ],
  },
  {
    title: "💰 Price Details",
    questions: [
      "What is the price per sq. ft.?",
      "What is the total cost of a plot?",
      "What is the booking amount?",
      "Are EMI options available?",
    ],
  },
  {
    title: "🌳 Amenities",
    questions: [
      "What amenities are available?",
      "Is a garden available?",
      "Are roads and street lights available?",
      "Is a drainage system available?",
      "Is electricity and water supply available?",
      "Is there a children's play area?",
    ],
  },
  {
    title: "📄 Legal Documents",
    questions: [
      "Is the project RERA registered?",
      "Is the project approved by NMRDA / NIT?",
      "What documents are required for booking?",
    ],
  },
  {
    title: "📅 Book a Site Visit",
    questions: [
      "How can I book a plot?",
      "Is a site visit available?",
      "Can I schedule a site visit?",
    ],
  },
  {
    title: "📞 Contact Us",
    questions: [
      "How can I contact the sales team?",
      "What is the office address?",
      "Can I get the project brochure?",
      "Can someone call me back?",
    ],
  },
];

// Retained for compatibility with other components.

export const quickQuestions = questionCategories.flatMap(
  (category) => category.questions
);

// Automatically retrieve all projects.

export const chatbotProjects = projects.map((project) => ({
  name: project.name,
  slug: project.slug,
}));

// ==================================================
// HELPER FUNCTIONS
// ==================================================

function normalize(value: string): string {
  return ` ${value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
}

function has(text: string, phrase: string): boolean {
  const normalizedPhrase = normalize(phrase).trim();

  return text.includes(` ${normalizedPhrase} `);
}

function matches(
  text: string,
  ...phrases: string[]
): boolean {
  return phrases.some((phrase) => has(text, phrase));
}

const statusWord: Record<Project["status"], string> = {
  ongoing: "Ongoing",
  upcoming: "Upcoming",
  completed: "Completed",
};

// ==================================================
// PROJECT IDENTIFICATION
// ==================================================

function aliasesFor(project: Project): string[] {
  const number =
    project.slug.match(/nagar-(\d+)/)?.[1];

  const aliases = [
    project.name,
    project.shortName,
    project.slug,
  ];

  if (number) {
    aliases.push(
      `nagar ${number}`,
      `nagar${number}`,
      `m ${number}`,
      `m${number}`,
      `project ${number}`,
      `mahalaxmi nagar ${number}`,
      `mahalakshmi nagar ${number}`
    );
  }

  return aliases;
}

function findProject(text: string): Project | undefined {
  return projects.find((project) => {
    const number =
      project.slug.match(/nagar-(\d+)/)?.[1];

    return (
      aliasesFor(project).some((alias) =>
        has(text, alias)
      ) ||
      Boolean(number && text.trim() === number)
    );
  });
}

function projectLinks(project: Project): BotLink[] {
  return [
    {
      label: "View Project Details",
      href: `/projects/${project.slug}`,
    },
  ];
}

function selectProjectReply(): BotReply {
  return {
    text:
      "Please select your preferred project from the " +
      "dropdown above, and then ask your question again.\n\n" +
      "You can also explore all our projects.",
    links: [
      {
        label: "Explore Projects",
        href: "/projects",
      },
    ],
  };
}

function enquiryReply(
  text: string,
  actionLabel: string,
  project?: Project
): BotReply {
  return {
    text,
    action: "enquiry",
    actionLabel,
    project: project?.name,
  };
}

function bulletList(items: string[]): string {
  return items.map((item) => `• ${item}`).join("\n");
}

// ==================================================
// PROJECT LIST
// ==================================================

function listProjects(
  status?: Project["status"]
): BotReply {
  const list = status
    ? projects.filter(
        (project) => project.status === status
      )
    : projects;

  if (!list.length) {
    return {
      text: "There are no projects in this category currently.",
      links: [
        {
          label: "View All Projects",
          href: "/projects",
        },
      ],
    };
  }

  const title = status
    ? `Our ${status} projects:`
    : "Explore our projects:";

  const details = list.map(
    (project) =>
      `${project.name}\n` +
      `📍 ${project.location}\n` +
      `Status: ${statusWord[project.status]}`
  );

  return {
    text:
      `${title}\n\n${details.join("\n\n")}\n\n` +
      "Select a project from the dropdown to learn more.",
    links: [
      {
        label: "View All Projects",
        href: "/projects",
      },
    ],
  };
}

// ==================================================
// PROJECT OVERVIEW
// ==================================================

function projectOverview(project: Project): BotReply {
  const details = [
    `🏡 ${project.name}`,
    `📍 Location: ${project.location}`,
    `Project type: ${project.type}`,
    `Status: ${statusWord[project.status]}`,
  ];

  if (project.area) {
    details.push(`Project area: ${project.area}`);
  }

  if (
    project.totalPlots &&
    project.slug !== "mahalaxmi-nagar-45"
  ) {
    details.push(
      `Total units: ${project.totalPlots}`
    );
  }

  if (project.plotSize) {
    details.push(`Unit sizes: ${project.plotSize}`);
  }

  if (project.reraNo) {
    details.push(`MahaRERA: ${project.reraNo}`);
  }

  return {
    text:
      details.join("\n") +
      "\n\nFor more information, please contact our sales team.",
    links: projectLinks(project),
    action: "enquiry",
    actionLabel: "Get Project Details",
    project: project.name,
  };
}

// ==================================================
// PROJECT AMENITY SEARCH
// ==================================================

function findFacilities(
  project: Project,
  keywords: string[]
): string[] {
  const facilities = [
    ...project.amenities,
    ...project.highlights,
  ];

  return Array.from(
    new Set(
      facilities.filter((facility) =>
        keywords.some((keyword) =>
          has(normalize(facility), keyword)
        )
      )
    )
  );
}

function facilityReply(
  project: Project | undefined,
  keywords: string[],
  facilityName: string
): BotReply {
  if (!project) {
    return selectProjectReply();
  }

  const facilities = findFacilities(
    project,
    keywords
  );

  if (facilities.length) {
    return {
      text:
        `The following ${facilityName} facilities ` +
        `are listed for ${project.name}:\n\n` +
        bulletList(facilities) +
        "\n\nPlease contact our team to confirm their current development status.",
      links: projectLinks(project),
      project: project.name,
    };
  }

  return {
    text:
      `The available project information does not confirm ` +
      `${facilityName} facilities for ${project.name}.\n\n` +
      "Our sales team can provide the exact details.",
    links: projectLinks(project),
    action: "enquiry",
    actionLabel: "Confirm Amenities",
    project: project.name,
  };
}

// ==================================================
// MAIN CHATBOT ANSWER FUNCTION
// ==================================================

export function answer(
  question: string,
  projectSlug?: string
): BotReply {
  const text = normalize(question);

  // An explicitly mentioned project takes priority
  // over the project selected in the dropdown.

  const namedProject = findProject(text);

  const project =
    namedProject ||
    projects.find(
      (item) => item.slug === projectSlug
    );

  const is = (...phrases: string[]) =>
    matches(text, ...phrases);

  // ================================================
  // GREETINGS
  // ================================================

  if (
    [
      "hi",
      "hii",
      "hello",
      "hey",
      "namaste",
      "good morning",
      "good afternoon",
      "good evening",
    ].includes(text.trim())
  ) {
    return {
      text:
        "Hello! 👋 Welcome to Mahalaxmi Infra.\n\n" +
        "I'm here to help you explore our projects, " +
        "plot sizes, amenities, pricing enquiries, " +
        "legal documents and site visits.\n\n" +
        "Please select a project or choose a question below.",
    };
  }

  // ================================================
  // THANK YOU
  // ================================================

  if (
    is(
      "thank you",
      "thanks",
      "thankyou",
      "thank you so much"
    )
  ) {
    return {
      text:
        "You're welcome! 😊\n\n" +
        "Feel free to ask if you need any more information. " +
        "We're happy to assist you.",
    };
  }

  // ================================================
  // BROCHURE REQUEST
  // ================================================

  if (
    is(
      "brochure",
      "brochures",
      "brocher",
      "download brochure",
      "project brochure",
      "pdf"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    return {
      text:
        `You can request the brochure for ${project.name}.\n\n` +
        "Please submit your name and mobile number " +
        "through the enquiry form to continue.",
      action: "enquiry",
      actionLabel: "Request Brochure",
      project: project.name,
      brochure: {
        project: project.name,
        url: project.brochureUrl,
      },
    };
  }

  // ================================================
  // CALLBACK REQUEST
  // ================================================

  if (
    is(
      "call me back",
      "call back",
      "callback",
      "request a callback",
      "contact me"
    )
  ) {
    return enquiryReply(
      "Certainly! 😊\n\n" +
        "Please share your name and mobile number. " +
        "Our sales team will contact you to assist with your enquiry.",
      "Request a Callback",
      project
    );
  }

  // ================================================
  // OFFICE ADDRESS
  // ================================================

  if (
    is(
      "office address",
      "office location",
      "office",
      "where are you",
      "office directions"
    )
  ) {
    return {
      text:
        `📍 Our Office Address:\n\n${site.address}\n\n` +
        "You can use the directions button below to locate our office.",
      links: [
        {
          label: "Get Directions",
          href: maps.directions,
        },
        {
          label: "Contact Us",
          href: "/contact",
        },
      ],
    };
  }

  // ================================================
  // PROJECT LOCATION
  // ================================================

  if (
    is(
      "located",
      "location",
      "project location",
      "project address",
      "where is the project"
    ) &&
    !is("nearby", "nearby locations")
  ) {
    if (!project) {
      return selectProjectReply();
    }

    return {
      text:
        `📍 ${project.name}\n\n` +
        `Location: ${project.location}` +
        (project.address
          ? `\n\nAddress: ${project.address}`
          : ""),
      links: projectLinks(project),
      project: project.name,
    };
  }

  // ================================================
  // NEARBY LOCATIONS
  // ================================================

  if (
    is(
      "nearby",
      "nearby locations",
      "nearby places",
      "connectivity",
      "nearby schools",
      "nearby hospitals",
      "nearby landmarks"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    if (!project.nearby?.length) {
      return enquiryReply(
        `Nearby location details for ${project.name} ` +
          "are not currently listed. Please contact our team.",
        "Get Location Details",
        project
      );
    }

    const nearby = project.nearby.map(
      (item) =>
        `${item.place}${
          item.time ? ` — ${item.time}` : ""
        }`
    );

    return {
      text:
        `📍 Nearby locations for ${project.name}:\n\n` +
        bulletList(nearby),
      links: projectLinks(project),
      project: project.name,
    };
  }

  // ================================================
  // PROJECT AREA
  // ================================================

  if (
    is(
      "project area",
      "total area",
      "total project area",
      "acres",
      "acre",
      "land area"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    // Existing M45 data contains conflicting area values.

    if (project.slug === "mahalaxmi-nagar-45") {
      return enquiryReply(
        `The exact project area of ${project.name} ` +
          "requires confirmation from our sales team.",
        "Confirm Project Area",
        project
      );
    }

    if (!project.area) {
      return enquiryReply(
        `The total project area of ${project.name} ` +
          "is not currently confirmed in our project data.",
        "Get Project Information",
        project
      );
    }

    return {
      text:
        `🏡 ${project.name}\n\n` +
        `Total project area: ${project.area}.`,
      links: projectLinks(project),
      project: project.name,
    };
  }

  // ================================================
  // TOTAL PLOTS / FLATS
  // ================================================

  if (
    is(
      "total plots",
      "total flats",
      "total units",
      "how many plots",
      "how many flats",
      "number of plots",
      "number of flats"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    // Existing M45 data contains conflicting plot counts.

    if (project.slug === "mahalaxmi-nagar-45") {
      return enquiryReply(
        `Please contact our team to confirm the exact ` +
          `number of plots in ${project.name}.`,
        "Confirm Plot Details",
        project
      );
    }

    if (!project.totalPlots) {
      return enquiryReply(
        `The total number of units in ${project.name} ` +
          "is not currently available in our project data.",
        "Get Unit Details",
        project
      );
    }

    const unit = project.type
      .toLowerCase()
      .includes("apartment")
      ? "flats"
      : "plots";

    return {
      text:
        `${project.name} has ${project.totalPlots} ${unit} ` +
        "in total.\n\n" +
        "Please contact our team to confirm how many are currently available.",
      links: projectLinks(project),
      project: project.name,
    };
  }

  // ================================================
  // PROJECT FEATURES
  // ================================================

  if (
    is(
      "features",
      "main features",
      "highlights",
      "special features",
      "benefits"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    // Exclude conflicting M45 numerical highlights.

    const highlights =
      project.slug === "mahalaxmi-nagar-45"
        ? project.highlights.filter(
            (item) => !/385|29\.22|two sectors/i.test(item)
          )
        : project.highlights;

    return {
      text: highlights.length
        ? `⭐ Main features of ${project.name}:\n\n` +
          bulletList(highlights)
        : `Please visit the project page to explore ${project.name}.`,
      links: projectLinks(project),
      project: project.name,
    };
  }

  // ================================================
  // PROJECT STATUS
  // ================================================

  if (
    is(
      "project status",
      "current status",
      "construction status",
      "development status"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    return {
      text:
        `🏡 ${project.name}\n\n` +
        `Current listed status: ${statusWord[project.status]}.\n\n` +
        "Please contact our team for the latest development updates.",
      links: projectLinks(project),
      project: project.name,
    };
  }

  // ================================================
  // RERA REGISTRATION
  // ================================================

  if (
    is(
      "rera",
      "maharera",
      "rera registered",
      "registration number",
      "registered"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    if (!project.reraNo) {
      return enquiryReply(
        `The MahaRERA registration details for ${project.name} ` +
          "are not currently available in our project data.\n\n" +
          "Please contact our sales team for confirmation.",
        "Request RERA Details",
        project
      );
    }

    return {
      text:
        `📄 ${project.name}\n\n` +
        `Listed MahaRERA Registration Number:\n${project.reraNo}\n\n` +
        "Please verify the registration and its current status " +
        "on the official MahaRERA website.",
      links: [
        ...projectLinks(project),
        {
          label: "Verify on MahaRERA",
          href: "https://maharera.maharashtra.gov.in/",
        },
      ],
      project: project.name,
    };
  }

  // ================================================
  // NMRDA / NIT APPROVAL
  // ================================================

  if (
    is(
      "nmrda",
      "nit",
      "approved",
      "approval",
      "sanction",
      "sanctioned"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    const approvalDetails = [
      project.type,
      ...project.highlights,
      project.description,
    ].join(" ");

    const hasNmrda =
      /nmrda\s+sanctioned/i.test(approvalDetails);

    const hasNit =
      /\bnit\s+sanctioned/i.test(approvalDetails);

    const approval = hasNmrda
      ? "NMRDA"
      : hasNit
        ? "NIT"
        : null;

    return enquiryReply(
      approval
        ? `${project.name} is described in our project ` +
          `information as a ${approval}-sanctioned development.\n\n` +
          "Our team can provide the relevant approval documents for verification."
        : `The specific NMRDA / NIT approval details for ` +
          `${project.name} require confirmation.\n\n` +
          "Please contact our team for the relevant legal documents.",
      "Request Approval Documents",
      project
    );
  }

  // ================================================
  // BOOKING AMOUNT
  // ================================================

  if (
    is(
      "booking amount",
      "booking charges",
      "advance payment",
      "token amount",
      "down payment"
    )
  ) {
    return enquiryReply(
      "The booking amount depends on the selected project " +
        "and unit.\n\n" +
        "Our sales team will provide the exact booking amount " +
        "and payment schedule.",
      "Get Booking Details",
      project
    );
  }

  // ================================================
  // PRICE DETAILS
  // ================================================

  if (
    is(
      "price",
      "prices",
      "cost",
      "rate",
      "rates",
      "pricing",
      "budget",
      "how much",
      "per sq ft",
      "per square feet",
      "per square foot"
    )
  ) {
    return enquiryReply(
      (project
        ? `💰 Pricing for ${project.name}\n\n`
        : "💰 Project Pricing\n\n") +
        "Prices depend on the project, unit size, location " +
        "and current availability.\n\n" +
        "Please share your contact details to receive the latest " +
        "price per sq. ft. and a complete cost breakdown.",
      "Get Price Details",
      project
    );
  }

  // ================================================
  // EMI / LOAN OPTIONS
  // ================================================

  if (
    is(
      "emi",
      "loan",
      "loans",
      "finance",
      "financing",
      "bank",
      "plot loan",
      "home loan"
    )
  ) {
    const financeDetails = project?.highlights.filter(
      (item) => /bank finance|loan|financing/i.test(item)
    );

    return enquiryReply(
      (financeDetails?.length
        ? `💳 Financing information for ${project?.name}:\n\n` +
          bulletList(financeDetails) +
          "\n\n"
        : "💳 Loan and EMI Assistance\n\n") +
        "Loan availability and EMI options depend on the " +
        "project, bank approval and your eligibility.\n\n" +
        "Our team can guide you through the financing process.",
      "Get Loan Assistance",
      project
    );
  }

  // ================================================
  // CORNER PLOT AVAILABILITY
  // ================================================

  if (
    is(
      "corner plot",
      "corner plots",
      "corner unit"
    )
  ) {
    return enquiryReply(
      "Corner plot availability depends on the layout " +
        "and current bookings.\n\n" +
        "Our sales team can check the latest availability " +
        "for your preferred project.",
      "Check Corner Plot Availability",
      project
    );
  }

  // ================================================
  // IMMEDIATE BOOKING / AVAILABILITY
  // ================================================

  if (
    is(
      "immediate booking",
      "plots available",
      "available plots",
      "available flats",
      "availability",
      "available for booking",
      "vacant plots",
      "unsold plots"
    )
  ) {
    return enquiryReply(
      "Plot and flat availability changes with bookings.\n\n" +
        "Please share your contact details so our sales team " +
        "can confirm the currently available units.",
      "Check Availability",
      project
    );
  }

  // ================================================
  // PLOT / FLAT SIZES
  // ================================================

  if (
    is(
      "plot size",
      "plot sizes",
      "flat size",
      "flat sizes",
      "unit size",
      "unit sizes",
      "available sizes",
      "size",
      "sizes",
      "square feet",
      "sq ft",
      "sqft",
      "dimension",
      "dimensions"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    if (!project.plotSize) {
      return enquiryReply(
        `Unit size details for ${project.name} ` +
          "are not currently available in our project data.",
        "Get Unit Size Details",
        project
      );
    }

    const unit = project.type
      .toLowerCase()
      .includes("apartment")
      ? "Flat"
      : "Plot";

    return {
      text:
        `📐 ${project.name}\n\n` +
        `${unit} size range: ${project.plotSize}.\n\n` +
        "Please contact our sales team to confirm the " +
        "sizes currently available for booking.",
      links: projectLinks(project),
      action: "enquiry",
      actionLabel: "Check Available Sizes",
      project: project.name,
    };
  }

  // ================================================
  // GARDEN
  // ================================================

  if (
    is(
      "garden",
      "gardens",
      "green space",
      "landscaped garden"
    )
  ) {
    return facilityReply(
      project,
      [
        "garden",
        "gardens",
        "landscaped gardens",
        "lawn",
        "landscaped seating areas",
        "senior citizen park",
        "senior citizens garden",
      ],
      "garden and green space"
    );
  }

  // ================================================
  // ROADS AND STREET LIGHTS
  // ================================================

  if (
    is(
      "road",
      "roads",
      "street light",
      "street lights",
      "street lighting"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    const roads = findFacilities(project, [
      "internal road",
      "internal roads",
      "cement concrete road",
      "concrete roads",
    ]);

    const lights = findFacilities(project, [
      "street light",
      "street lights",
      "street lighting",
    ]);

    const details = [
      `🛣️ Infrastructure at ${project.name}:`,
      roads.length
        ? `Roads:\n${bulletList(roads)}`
        : "Road details: Require confirmation.",
      lights.length
        ? `Street lighting:\n${bulletList(lights)}`
        : "Street lighting: Requires confirmation.",
    ];

    return {
      text:
        details.join("\n\n") +
        "\n\nOur sales team can confirm the current infrastructure status.",
      links: projectLinks(project),
      action: "enquiry",
      actionLabel: "Confirm Infrastructure",
      project: project.name,
    };
  }

  // ================================================
  // DRAINAGE SYSTEM
  // ================================================

  if (
    is(
      "drainage",
      "drainage system",
      "sewage",
      "sewerage",
      "storm water"
    )
  ) {
    return facilityReply(
      project,
      [
        "drainage",
        "storm water drainage",
        "sewage line",
        "sewage treatment plant",
        "sewerage",
      ],
      "drainage and sewage"
    );
  }

  // ================================================
  // ELECTRICITY AND WATER SUPPLY
  // ================================================

  if (
    is(
      "electricity",
      "water supply",
      "water",
      "power",
      "electric supply"
    )
  ) {
    if (!project) {
      return selectProjectReply();
    }

    const electricity = findFacilities(project, [
      "electric network",
      "electrical network",
      "electricity",
      "transformer",
      "power supply",
    ]);

    const water = findFacilities(project, [
      "water supply",
      "drinking water",
      "water connection",
      "water pipeline",
    ]);

    return {
      text:
        `⚡ Utility facilities at ${project.name}:\n\n` +
        (electricity.length
          ? `Electricity:\n${bulletList(electricity)}`
          : "Electricity: Requires confirmation.") +
        "\n\n" +
        (water.length
          ? `Water supply:\n${bulletList(water)}`
          : "Water supply: Requires confirmation.") +
        "\n\nPlease contact our team for the exact utility arrangements.",
      links: projectLinks(project),
      action: "enquiry",
      actionLabel: "Confirm Utility Details",
      project: project.name,
    };
  }

  // ================================================
  // CHILDREN'S PLAY AREA
  // ================================================

  if (
    is(
      "children",
      "childrens",
      "kids",
      "play area",
      "playground",
      "kids park"
    )
  ) {
    return facilityReply(
      project,
      [
        "kids park",
        "kids play area",
        "childrens play area",
        "outdoor kids play area",
        "indoor kids play area",
        "playground",
      ],
      "children's play area"
    );
  }

  // ================================================
  // SPECIFIC RECREATIONAL AMENITIES
  // ================================================

  if (is("swimming pool", "swimming", "pool")) {
    return facilityReply(
      project,
      ["swimming pool", "kids pool", "baby pool"],
      "swimming pool"
    );
  }

  if (is("gym", "gymnasium")) {
    return facilityReply(
      project,
      ["gym", "gymnasium", "green gym"],
      "gym"
    );
  }

  if (is("clubhouse", "club house")) {
    return facilityReply(
      project,
      ["clubhouse", "club house", "club sutra"],
      "clubhouse"
    );
  }

  // ================================================
  // ALL AMENITIES
  // ================================================

  if (
    is(
      "amenities",
      "amenity",
      "facilities",
      "facility",
      "sports",
      "recreation"
    )
  ) {
    if (!project) {
      return {
        text:
          "Amenities vary by project.\n\n" +
          "Please select a project from the dropdown above " +
          "to see its specific amenities.",
        links: [
          {
            label: "Explore Amenities",
            href: "/amenities",
          },
        ],
      };
    }

    if (!project.amenities.length) {
      return enquiryReply(
        `The detailed amenities list for ${project.name} ` +
          "is not currently available.\n\n" +
          "Please contact our sales team for more information.",
        "Get Amenities Details",
        project
      );
    }

    return {
      text:
        `🌳 Amenities at ${project.name}:\n\n` +
        bulletList(project.amenities) +
        "\n\nPlease confirm the current development status with our team.",
      links: [
        ...projectLinks(project),
        {
          label: "View Amenities",
          href: "/amenities",
        },
      ],
      project: project.name,
    };
  }

  // ================================================
  // BOOKING / LEGAL DOCUMENTS
  // ================================================

  if (
    is(
      "document",
      "documents",
      "paperwork",
      "papers",
      "legal",
      "pan card",
      "aadhaar",
      "aadhar",
      "sale deed",
      "agreement",
      "clear title",
      "title documents",
      "7/12"
    )
  ) {
    return enquiryReply(
      "📄 Documents commonly required for property booking:\n\n" +
        "• Identity proof, such as Aadhaar card\n" +
        "• PAN card\n" +
        "• Address proof\n" +
        "• Passport-size photographs, if required\n" +
        "• Additional documents for bank financing, if applicable\n\n" +
        "The exact document checklist depends on the transaction. " +
        "Our team can also assist with layout sanctions, title documents " +
        "and applicable registration paperwork.",
      "Get Document Checklist",
      project
    );
  }

  // ================================================
  // SITE VISIT
  // ================================================

  if (
    is(
      "site visit",
      "visit",
      "schedule",
      "appointment",
      "see the plot",
      "book a visit",
      "visit the project"
    )
  ) {
    return enquiryReply(
      (project
        ? `📅 Schedule a site visit for ${project.name}.\n\n`
        : "📅 Schedule a site visit.\n\n") +
        "Please share your name and mobile number. " +
        "Our sales team will contact you to arrange " +
        "a convenient date and time.",
      "Book a Site Visit",
      project
    );
  }

  // ================================================
  // PLOT BOOKING
  // ================================================

  if (
    is(
      "book a plot",
      "book a flat",
      "booking",
      "book",
      "reserve a plot",
      "purchase",
      "buy a plot"
    )
  ) {
    return enquiryReply(
      "🏡 Plot Booking Process:\n\n" +
        "1. Select your preferred project.\n" +
        "2. Check unit availability and pricing.\n" +
        "3. Arrange a site visit.\n" +
        "4. Confirm the booking amount and payment terms.\n" +
        "5. Complete the required documents and booking formalities.\n\n" +
        "Our sales team will guide you through the entire process.",
      "Request Booking",
      project
    );
  }

  // ================================================
  // SALES TEAM CONTACT
  // ================================================

  if (
    is(
      "contact",
      "contact us",
      "sales team",
      "phone",
      "mobile",
      "call",
      "whatsapp",
      "email",
      "contact number",
      "representative",
      "executive",
      "human",
      "agent",
      "talk to someone"
    )
  ) {
    return {
      text:
        "📞 Contact Our Sales Team\n\n" +
        `Phone: ${site.phone}\n` +
        `Email: ${site.email}\n\n` +
        "You can also connect with us directly on WhatsApp.",
      links: [
        {
          label: "Contact Page",
          href: "/contact",
        },
      ],
      action: "whatsapp",
      project: project?.name,
    };
  }

  // ================================================
  // OFFICE TIMINGS
  // ================================================

  if (
    is(
      "office timings",
      "working hours",
      "timings",
      "opening hours",
      "closing time",
      "hours"
    )
  ) {
    return {
      text:
        "Please contact our sales team to confirm " +
        "the current office timings.",
      action: "whatsapp",
      project: project?.name,
    };
  }

  // ================================================
  // PROJECT LIST BY STATUS
  // ================================================

  if (
    is(
      "ongoing projects",
      "running projects",
      "current projects",
      "ongoing"
    )
  ) {
    return listProjects("ongoing");
  }

  if (
    is(
      "upcoming projects",
      "new projects",
      "new launch",
      "coming soon",
      "upcoming"
    )
  ) {
    return listProjects("upcoming");
  }

  if (
    is(
      "completed projects",
      "completed layouts",
      "completed"
    )
  ) {
    return listProjects("completed");
  }

  // ================================================
  // ABOUT COMPANY
  // ================================================

  if (
    is(
      "who are you",
      "about company",
      "about us",
      "developer",
      "builder",
      "company",
      "mahalaxmi infra",
      "mahalakshmi infra"
    ) &&
    !namedProject
  ) {
    return {
      text:
        "We are an authorized channel partner of Mahalaxmi Infra, " +
        "a Nagpur-based real estate developer.\n\n" +
        "We help customers explore residential plots, " +
        "project information, site visits and booking assistance.",
      links: [
        {
          label: "Official Developer Website",
          href: "https://mahalaxmiinfra.in",
        },
        {
          label: "Explore Our Projects",
          href: "/projects",
        },
      ],
    };
  }

  // ================================================
  // BLOGS
  // ================================================

  if (
    is(
      "blog",
      "blogs",
      "article",
      "articles",
      "guides"
    )
  ) {
    return {
      text:
        "Explore our blogs for useful information about " +
        "property investment, plot loans, legal documents " +
        "and real estate.",
      links: [
        {
          label: "Read Our Blogs",
          href: "/blogs",
        },
      ],
    };
  }

  // ================================================
  // EVENTS
  // ================================================

  if (is("event", "events")) {
    return {
      text:
        "Explore photographs and highlights from our events.",
      links: [
        {
          label: "View Events",
          href: "/events",
        },
      ],
    };
  }

  // ================================================
  // TESTIMONIALS
  // ================================================

  if (
    is(
      "testimonial",
      "testimonials",
      "review",
      "reviews",
      "customer feedback"
    )
  ) {
    return {
      text:
        "Discover what our customers have to say " +
        "about their experience with us.",
      links: [
        {
          label: "View Customer Testimonials",
          href: "/testimonials",
        },
      ],
    };
  }

  // ================================================
  // PROJECT OVERVIEW
  // ================================================

  if (namedProject) {
    return projectOverview(namedProject);
  }

  if (
    project &&
    is(
      "about project",
      "project details",
      "project information",
      "tell me about the project",
      "overview"
    )
  ) {
    return projectOverview(project);
  }

  // ================================================
  // ALL PROJECTS
  // ================================================

  if (
    is(
      "projects",
      "project",
      "our projects",
      "all projects",
      "project list",
      "layouts",
      "plots"
    )
  ) {
    return listProjects();
  }

  // ================================================
  // FALLBACK RESPONSE
  // ================================================

  return {
    text:
      "I'm sorry, I don't have an exact answer to that question.\n\n" +
      "I can assist you with:\n\n" +
      "• Project information\n" +
      "• Project locations\n" +
      "• Plot and flat sizes\n" +
      "• Price enquiries\n" +
      "• Amenities\n" +
      "• Legal documents\n" +
      "• Booking and site visits\n" +
      "• Brochure requests\n\n" +
      "Please select a question from the available categories " +
      "or connect with our sales team directly.",
    action: "whatsapp",
    project: project?.name,
  };
}
