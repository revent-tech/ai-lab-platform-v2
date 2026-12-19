/** Logos, press, recognition and proposal previews of the custom agents page. Their text is in the locale files. */
export const FEATURED_BRANDS = [1, 3, 19, 5, 6, 8];

export type Logo = { src: string; alt: string; customer: boolean };
export const brands: Logo[] = [
  { src: "/media/custom-agents/logos/future100.png", alt: "Future100", customer: false },
  { src: "/media/custom-agents/logos/techstars.svg", alt: "Techstars", customer: false },
  {
    src: "/media/custom-agents/logos/majra-platinum.svg",
    alt: "Majra Platinum Impact seal",
    customer: false,
  },
  { src: "/media/custom-agents/logos/misk.svg", alt: "Misk Foundation", customer: false },
  {
    src: "/media/custom-agents/logos/mbrif.svg",
    alt: "Mohammed Bin Rashid Innovation Fund",
    customer: false,
  },
  { src: "/media/custom-agents/logos/ega.svg", alt: "Emirates Global Aluminium", customer: false },
  { src: "/media/custom-agents/logos/dubai-holding.svg", alt: "Dubai Holding", customer: false },
  {
    src: "/media/custom-agents/logos/dubai-economy.png",
    alt: "Dubai Department of Economy and Tourism",
    customer: false,
  },
  { src: "/media/custom-agents/logos/garage.svg", alt: "Garage", customer: false },
  { src: "/media/custom-agents/logos/spc-free-zone.svg", alt: "SPC Free Zone", customer: false },
  { src: "/media/custom-agents/logos/sheraa.svg", alt: "Sheraa", customer: false },
  { src: "/media/custom-agents/logos/in5.svg", alt: "in5", customer: false },
  {
    src: "/media/custom-agents/logos/mcit.svg",
    alt: "Ministry of Communications and Information Technology, Saudi Arabia",
    customer: false,
  },
  { src: "/media/custom-agents/logos/axight.png", alt: "AXIGHT", customer: true },
  { src: "/media/custom-agents/logos/brace.png", alt: "BRACE Corporate Services", customer: true },
  {
    src: "/media/custom-agents/logos/express-vulcan.png",
    alt: "Express Vulcan Delivery",
    customer: true,
  },
  { src: "/media/custom-agents/logos/firstcry.png", alt: "FirstCry.ae", customer: true },
  { src: "/media/custom-agents/logos/fnp.svg", alt: "fnp.ae", customer: true },
  { src: "/media/custom-agents/logos/humlog.svg", alt: "Humlog", customer: true },
  { src: "/media/custom-agents/logos/insurancehub.png", alt: "InsuranceHub.ae", customer: true },
  { src: "/media/custom-agents/logos/mozaik.svg", alt: "Mozaik", customer: true },
  { src: "/media/custom-agents/logos/quickkart.svg", alt: "QuickKart", customer: true },
  { src: "/media/custom-agents/logos/praya.svg", alt: "Praya Prime", customer: true },
];

export const press: { label: string; img: string; href: string }[] = [
  {
    label: "Khaleej Times",
    img: "/media/custom-agents/logos/khaleej-times.jpg",
    href: "https://www.khaleejtimes.com/business/tech/your-search-for-trusted-used-electronics-ends-at-revent-2",
  },
  {
    label: "ASPIRE Magazine",
    img: "/media/custom-agents/logos/aspire.jpg",
    href: "https://aspiremagz.com/dubai-silicon-oasis-launches-sandbox-programme-to-assist-early-stage-start-ups/",
  },
  {
    label: "Entrepreneur Middle East",
    img: "/media/custom-agents/logos/entrepreneur-middle-east.jpg",
    href: "https://www.entrepreneur.com/en-ae/growth-strategies/dtecs-founder-focused-startup-program-sandbox-looks-to/435637",
  },
  {
    label: "MAGNiTT Daily",
    img: "/media/custom-agents/logos/magnitt.jpg",
    href: "https://mailchi.mp/magnitt/daily11102021-999100",
  },
  {
    label: "Dubai Department of Economy and Tourism",
    img: "/media/custom-agents/logos/dubai-economy.png",
    href: "https://www.dubaidet.gov.ae/en/newsroom/press-releases/sme-in-a-box",
  },
];

export const awards: { img: string; href: string | null }[] = [
  {
    img: "/media/custom-agents/logos/future100.png",
    href: "https://future100.ae/en/future-100-list?year=2024",
  },
  { img: "/media/custom-agents/logos/techstars.svg", href: "https://www.techstars.com/" },
  { img: "/media/custom-agents/logos/etisalat-ea.svg", href: "" },
  { img: "/media/custom-agents/logos/majra-platinum.svg", href: "" },
  { img: "/media/custom-agents/logos/misk.svg", href: "" },
  { img: "/media/custom-agents/logos/mbrif.svg", href: "" },
  { img: "/media/custom-agents/logos/ega.svg", href: "" },
  { img: "/media/custom-agents/logos/dubai-holding.svg", href: "" },
  { img: "/media/custom-agents/logos/dubai-economy.png", href: "" },
];

/** Proposals by industry, in the order of customAgents.previews.industries. */
export const proposals: { company: string; img: string; link: string }[][] = [
  [
    {
      company: "Shipa Freight",
      img: "/media/custom-agents/proposals/shipa.webp",
      link: "https://ailab.revent.store/api/request-access/preview/shipa",
    },
    {
      company: "Air & Sea Logistics",
      img: "/media/custom-agents/proposals/air-sea.webp",
      link: "https://ailab.revent.store/api/request-access/preview/air-sea",
    },
    {
      company: "BGL Cargo Express",
      img: "/media/custom-agents/proposals/bgl-cargo.webp",
      link: "https://ailab.revent.store/api/request-access/preview/bgl-cargo",
    },
    {
      company: "HastenWay Shipping",
      img: "/media/custom-agents/proposals/hastenway.webp",
      link: "https://ailab.revent.store/api/request-access/preview/hastenway",
    },
  ],
  [
    {
      company: "GDM Interiors",
      img: "/media/custom-agents/proposals/gdm-interiors.webp",
      link: "https://ailab.revent.store/api/request-access/preview/gdm-interiors",
    },
    {
      company: "Milestone Dubai",
      img: "/media/custom-agents/proposals/milestone.webp",
      link: "https://ailab.revent.store/api/request-access/preview/milestone",
    },
  ],
  [
    {
      company: "Telal Engineering",
      img: "/media/custom-agents/proposals/telal.webp",
      link: "https://ailab.revent.store/api/request-access/preview/telal",
    },
    {
      company: "Contractors Direct",
      img: "/media/custom-agents/proposals/contractors-direct.webp",
      link: "https://ailab.revent.store/api/request-access/preview/contractors-direct",
    },
  ],
  [
    {
      company: "Spectacular Exhibitions",
      img: "/media/custom-agents/proposals/spectacular.webp",
      link: "https://ailab.revent.store/api/request-access/preview/spectacular",
    },
    {
      company: "Simple Solutions Exhibition",
      img: "/media/custom-agents/proposals/simple-solutions.webp",
      link: "https://ailab.revent.store/api/request-access/preview/simple-solutions",
    },
  ],
  [
    {
      company: "Charterhouse Middle East",
      img: "/media/custom-agents/proposals/charterhouse.webp",
      link: "https://ailab.revent.store/api/request-access/preview/charterhouse",
    },
    {
      company: "Hire Rightt",
      img: "/media/custom-agents/proposals/hire-rightt.webp",
      link: "https://ailab.revent.store/api/request-access/preview/hire-rightt",
    },
  ],
  [
    {
      company: "Nejoum Al Jazeera",
      img: "/media/custom-agents/proposals/nejoum.webp",
      link: "https://ailab.revent.store/api/request-access/preview/nejoum",
    },
  ],
  [
    {
      company: "Al Rais Travel & Shipping",
      img: "/media/custom-agents/proposals/al-rais.webp",
      link: "https://ailab.revent.store/api/request-access/preview/al-rais",
    },
  ],
  [
    {
      company: "Muller & Phipps Middle East",
      img: "/media/custom-agents/proposals/muller-phipps.webp",
      link: "https://ailab.revent.store/api/request-access/preview/muller-phipps",
    },
  ],
  [
    {
      company: "Auremin",
      img: "/media/custom-agents/proposals/auremin.webp",
      link: "https://ailab.revent.store/api/request-access/preview/auremin",
    },
  ],
  [
    {
      company: "OP3 Global",
      img: "/media/custom-agents/proposals/op3.webp",
      link: "https://ailab.revent.store/api/request-access/preview/op3",
    },
  ],
];
