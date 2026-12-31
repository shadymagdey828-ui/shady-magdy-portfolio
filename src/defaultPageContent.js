export const defaultPageContent = {
  hero: {
    availability: "AVAILABLE FOR ACCOUNT MANAGEMENT & MARKETING OPPORTUNITIES",
    index: "PERSONAL PORTFOLIO / 2026",
    kicker: "HI, I'M",
    firstName: "SHADY",
    lastName: "MAGDY",
    role: "ACCOUNT MANAGER & MARKETING SPECIALIST",
    summary: "I build brands through strategic thinking, creative ideas, and effective execution — connecting business goals with meaningful communication.",
    primaryButton: "EXPLORE MY WORK",
    secondaryButton: "MORE ABOUT ME",
    statOne: "18+",
    statOneLabel: "BRANDS I'VE WORKED WITH",
    statTwo: "11+",
    statTwoLabel: "INDUSTRIES",
    statThree: "3",
    statThreeLabel: "CORE DISCIPLINES",
    visualImage: ""
  },
  about: {
    eyebrow: "01 / ABOUT",
    subheading: "THE PERSON BEHIND THE PROCESS",
    heading: "Good marketing starts with understanding.",
    lead: "I'm Shady Magdy — an Account Manager & Marketing Specialist focused on making brands clearer, more consistent and more meaningful.",
    body: "I work at the intersection of client relationships, marketing strategy and creative content. From the first brief to the final execution, I help translate business objectives into communication people can connect with.",
    factOne: "18+ BRANDS WORKED WITH",
    factTwo: "3 CORE DISCIPLINES",
    factThree: "360° PROJECT INVOLVEMENT",
    image: ""
  },
  work: {
    eyebrow: "03 / SELECTED WORK",
    subheading: "A FEW STORIES, NOT JUST POSTS",
    heading: "Work with intention.",
    intro: "A selection of brand experiences shaped through strategy, content direction and close collaboration.",
    note: "Case studies are based on the supplied portfolio material. No unverified performance metrics or sales results have been added."
  },
  clients: {
    eyebrow: "04 / CLIENTS & BRANDS",
    subheading: "BRANDS ACROSS DIFFERENT INDUSTRIES",
    heading: "Good work is built together.",
    intro: "A selection of organisations and brands represented in the supplied portfolio.",
    caption: "18 selected brands · Individual logo assets extracted from the supplied portfolio PDF",
    logos: [
      {"name":"BLACK & WHITE","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/black-and-white.jpg"},
      {"name":"CUC","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/cuc.jpg"},
      {"name":"SOLID TRADE","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/solid-trade.jpg"},
      {"name":"SOLVAR","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/solvar.jpg"},
      {"name":"H.I.T.H","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/hith.jpg"},
      {"name":"INVACARE","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/invacare.png"},
      {"name":"WAZIDI RESORT","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/wazidi-resort.jpg"},
      {"name":"MMA DOOR","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/mma-door.jpg"},
      {"name":"AL FAROUK ALPHA Z","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/al-farouk-alpha-z.jpg"},
      {"name":"CLIENT BRAND","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/client-brand-mark.jpg"},
      {"name":"NXTEP","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/nxtep.jpg"},
      {"name":"MAGICLEEN","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/magicleen.jpg"},
      {"name":"NEXT TRAVEL","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/next-travel.jpg"},
      {"name":"MR. SHINE","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/mr-shine.jpg"},
      {"name":"BETCO","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/betco.jpg"},
      {"name":"SAFQAT ONLINE STORE","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/safqat-online-store.jpg"},
      {"name":"QUEEN TOYA","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/queen-toya.jpg"},
      {"name":"PARMA FOODS","image":"https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/client-logos/parma-foods.png"}
    ]
  },
  education: {
    eyebrow: "06 / EDUCATION",
    subheading: "FOUNDATION",
    institution: "Canadian International College",
    degree: "Business Administration",
    grade: "GRADE: VERY GOOD"
  },
  contact: {
    eyebrow: "07 / CONTACT",
    subheading: "HAVE A GOOD ONE IN MIND?",
    kicker: "LET'S MAKE IT MATTER.",
    heading: "Have a project? Let's talk.",
    button: "GET IN TOUCH",
    email: "hello@shadymagdy.com",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/"
  },
  customSections: []
};

// Accept both the current structured CMS format and the legacy logo-array format.
export function normalizePageContent(value) {
  const stored = Array.isArray(value)
    ? { clients: { logos: value } }
    : (value && typeof value === "object" ? value : {});
  return {
    ...defaultPageContent,
    ...stored,
    hero: { ...defaultPageContent.hero, ...(stored.hero || {}) },
    about: { ...defaultPageContent.about, ...(stored.about || {}) },
    work: { ...defaultPageContent.work, ...(stored.work || {}) },
    clients: { ...defaultPageContent.clients, ...(stored.clients || {}) },
    education: { ...defaultPageContent.education, ...(stored.education || {}) },
    contact: { ...defaultPageContent.contact, ...(stored.contact || {}) },
    customSections: Array.isArray(stored.customSections) ? stored.customSections : defaultPageContent.customSections
  };
}
