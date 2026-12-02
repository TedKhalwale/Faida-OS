/**
 * Straten's business plan (Business Plan v2.0 and Implementation Plan 2026-27, both 26 November 2026, covering
 * December 2026 to November 2027), kept as data so the Straten page can show it, track the roadmap against today's
 * date and pre-fill clients from the price list. The vault notes win if this ever disagrees with them.
 */

export interface CatalogItem {
  name: string;
  group: "Social media kits" | "Business kits" | "Branding & digital" | "Monthly services";
  price: number;
  billing: "ONE_TIME" | "MONTHLY";
  startingFrom?: boolean; // the plan quotes "KSh X+"
  scope: string;
}

// Business Plan v2.0 §4 price list (26 Nov 2026). Retired names (Social Media Starter/Business/Plus, Creative Partner,
// Festive packs) are gone; complete brand identity and corporate/e-commerce sites have no published price.
export const STRATEN_CATALOG: CatalogItem[] = [
  { name: "Restaurant 30-Day Kit (founding)", group: "Social media kits", price: 9000, billing: "ONE_TIME", scope: "Founding price for the first 5 food clients, until 31 Mar 2027: 20 designed posts, captions in English and Kiswahili with hashtags, posting calendar, 4 content themes, 2 revision rounds. In return: testimonial, portfolio permission and a before/after screenshot" },
  { name: "Starter Kit", group: "Social media kits", price: 6000, billing: "ONE_TIME", scope: "10 designed posts, captions and hashtags, posting calendar, 1 revision round" },
  { name: "Starter Kit (monthly)", group: "Social media kits", price: 5500, billing: "MONTHLY", scope: "Starter Kit every month, paid in full in advance, no minimum term" },
  { name: "30-Day Content Kit", group: "Social media kits", price: 11000, billing: "ONE_TIME", scope: "20 designed posts (about 5 a week), captions and hashtags, posting calendar, 4 content themes, 2 revision rounds, profile clean-up tips. Sold as the Restaurant 30-Day Kit to food businesses" },
  { name: "30-Day Content Kit (monthly)", group: "Social media kits", price: 10000, billing: "MONTHLY", scope: "30-Day Content Kit every month, paid in full in advance, no minimum term" },
  { name: "Content + Video Kit", group: "Social media kits", price: 18000, billing: "ONE_TIME", scope: "Everything in the 30-Day Kit, plus 5 story designs and 3 short video edits (up to 30 seconds, from client footage)" },
  { name: "Content + Video Kit (monthly)", group: "Social media kits", price: 16500, billing: "MONTHLY", scope: "Content + Video Kit every month, paid in full in advance, no minimum term" },
  { name: "Seasonal Pack", group: "Social media kits", price: 5000, billing: "ONE_TIME", scope: "6 feed posts and 3 story designs with captions and hashtags, 1 revision round (KSh 4,500 as a subscriber add-on). Each pack has its own end date" },
  { name: "Managed Social Lite", group: "Monthly services", price: 15000, billing: "MONTHLY", scope: "30-Day Kit content, plus scheduling and publishing on Instagram and Facebook, monthly report. No comment or DM monitoring" },
  { name: "Managed Social Essentials", group: "Monthly services", price: 25000, billing: "MONTHLY", scope: "30-Day Kit content, scheduling and publishing on Instagram and Facebook, comment and DM monitoring twice daily on weekdays, profile upkeep, monthly report and 30-minute review call" },
  { name: "Managed Social Plus", group: "Monthly services", price: 40000, billing: "MONTHLY", scope: "Content + Video Kit content, publishing on Instagram, Facebook and TikTok, comment and DM handling twice daily on weekdays, campaign planning for one offer a month, monthly report and review call" },
  { name: "Ads management add-on", group: "Monthly services", price: 10000, billing: "MONTHLY", startingFrom: true, scope: "Set-up and management of Meta boosts or ads with a weekly check, Managed Social clients only. Ad spend paid by the client to Meta or TikTok" },
  { name: "Website Maintenance", group: "Monthly services", price: 3000, billing: "MONTHLY", scope: "Monthly website maintenance" },
  { name: "Menu Design Kit", group: "Business kits", price: 5000, billing: "ONE_TIME", scope: "Designed menu (up to 2 pages or 40 items, KSh 1,500 per extra page), digital menu, print-ready PDF, optional QR menu, promotional artwork" },
  { name: "Business Flyer Kit", group: "Business kits", price: 3000, billing: "ONE_TIME", scope: "Business flyer design" },
  { name: "Brand Starter Kit", group: "Business kits", price: 8000, billing: "ONE_TIME", scope: "Logo, colour palette, typography, basic brand guidelines, social profile image, 3 branded templates" },
  { name: "Social Media Makeover", group: "Business kits", price: 7500, billing: "ONE_TIME", scope: "Profile and cover redesign, bio optimisation, highlight covers, 3 introductory posts, recommendations" },
  { name: "Business Profile Kit", group: "Business kits", price: 6000, billing: "ONE_TIME", scope: "Designed company profile (digital PDF): overview, products and services, contacts" },
  { name: "Product Catalogue Kit", group: "Business kits", price: 6000, billing: "ONE_TIME", scope: "Catalogue design, product descriptions from client info, categories and pricing, digital PDF" },
  { name: "Corporate Stationery Kit", group: "Business kits", price: 5000, billing: "ONE_TIME", scope: "Corporate stationery set" },
  { name: "Logo Design", group: "Branding & digital", price: 5000, billing: "ONE_TIME", scope: "Logo design" },
  { name: "Landing Page", group: "Branding & digital", price: 12000, billing: "ONE_TIME", startingFrom: true, scope: "Landing page" },
  { name: "Business Website", group: "Branding & digital", price: 25000, billing: "ONE_TIME", startingFrom: true, scope: "Business website (final quote by pages, features, hosting and support; above KSh 25,000 needs a written scope first)" },
];

export interface PlanTask {
  title: string;
  /** Own due date (YYYY-MM-DD); the phase's end date when missing. */
  due?: string;
}

export interface Phase {
  id: string;
  name: string;
  start: string; // YYYY-MM-DD
  end: string;
  tasks: PlanTask[];
  completion: string;
}

const t = (title: string, due?: string): PlanTask => ({ title, due });

/** Implementation Plan 2026-27. Exam windows (about 1-20 Dec, 10-30 Apr, 10-31 Aug) are blackouts: no outreach, no new deadlines. */
export const STRATEN_PHASES: Phase[] = [
  {
    id: "fixes",
    name: "Quick fixes before exams",
    start: "2026-11-26",
    end: "2026-11-30",
    tasks: [
      t("Instagram display name \"Straten Agency\" and the content-kit bio, with no sales promises"),
      t("Website: remove the eTIMS promise, the public /admin/ link and the duplicated hero text"),
      t("Website: remove the festive packs after their last sale day", "2026-12-01"),
      t("Start the hours and win/loss sheet and link it in Faida OS"),
      t("Send Highland Gardens the KSh 3,000 balance reminder (write off if unpaid by 15 Dec)", "2026-12-02"),
      t("Confirm quotation validity at 14 days"),
    ],
    completion: "Bio and website fixes live, the tracking sheet exists, and the existing client's hours are timed from 1 December.",
  },
  {
    id: "exams-dec",
    name: "December exams: blackout",
    start: "2026-12-01",
    end: "2026-12-20",
    tasks: [
      t("Existing client's work only, batched before the window where possible"),
      t("Log any income the same day and set aside the 10% tax reserve"),
      t("Prep only: warm list of 30 names, WhatsApp Business quick replies, re-score the top leads (Outreach Launch Kit)"),
    ],
    completion: "No outreach and no new deadlines. Outreach material is ready for 21 December.",
  },
  {
    id: "break",
    name: "Break: templates, samples and warm list",
    start: "2026-12-21",
    end: "2027-01-04",
    tasks: [
      t("Message the 30-name warm list, one to one", "2026-12-23"),
      t("Template system: 30-Day Kit templates, client brief, photo guide, QC checklist", "2026-12-31"),
      t("Design the 9-post restaurant sample grid (labelled \"Sample work\")", "2026-12-31"),
      t("Website matches the v2 plan: kit ladder, Restaurant 30-Day Kit, Managed Social \"from KSh 15,000\", Also available page", "2026-12-31"),
      t("Freelancer shortlist of 2-3 with a written 5-post test brief", "2026-12-31"),
      t("Close the 2026 records for the 31 December year-end", "2026-12-31"),
      t("Publish the grid and a Restaurant 30-Day Kit highlight on Instagram"),
      t("Client documents in v2.0 terms: quotation, Payment Terms, Kit Order, Change Request, onboarding form"),
    ],
    completion: "A kit can be produced from templates, Instagram shows 9+ fresh posts and the client documents are ready to send.",
  },
  {
    id: "launch",
    name: "Launch: outreach and the first client",
    start: "2027-01-05",
    end: "2027-01-15",
    tasks: [
      t("Cold outreach to priority restaurants (ICP 75+) with the free Page Check, about 12 contacts a week"),
      t("One walk-in cluster a fortnight, up to 8 pre-scored venues"),
      t("WhatsApp one-pager, internal battlecard and discovery script"),
      t("While a kit is in production, that week's sales hours move to production"),
      t("Milestone 1: 1 paying client (deposit paid); save a scorecard snapshot", "2027-01-15"),
    ],
    completion: "Ready to sell, with one paying client by 15 January 2027.",
  },
  {
    id: "q1",
    name: "January to March: five clients and the Q1 gate",
    start: "2027-01-16",
    end: "2027-03-31",
    tasks: [
      t("Restore the stratenagency.net domain and email from the first new-model deposit"),
      t("30 days' written notice to the existing client of the new terms", "2027-02-01"),
      t("Contractor agreement, then 2 paid freelancer test briefs; confirm the rate", "2027-02-10"),
      t("Accountant engaged: tax regime, filing duties, reserve %, the 2026 return", "2027-02-28"),
      t("eTIMS onboarding before any invoice claims eTIMS", "2027-02-28"),
      t("Company bank account and M-Pesa Till/Paybill after the 3rd paying client", "2027-02-28"),
      t("Milestone 2: 3 paying clients (2+ food), 10+ discovery records, win/loss log running", "2027-02-28"),
      t("Data-protection position: does ODPC registration apply?", "2027-03-31"),
      t("Competitor price recheck and the Starter-test decision", "2027-03-31"),
      t("Q1 gate: 5 clients, first subscriber, KSh 15,000 reserve, 3 testimonials, new-model recurring KSh 9,500+, March revenue KSh 45,000+; record Go / Fix / Stop", "2027-03-31"),
    ],
    completion: "The founding offer closes at 5 clients and the Q1 gate decision is recorded.",
  },
  {
    id: "q2",
    name: "April to June: April exams, May break, first managed client",
    start: "2027-04-01",
    end: "2027-06-30",
    tasks: [
      t("April exams: subscriber kits produced in the 2 weeks before"),
      t("May break: build the hours and lost-quote fields in Faida OS and retire the sheet", "2027-05-31"),
      t("If the gate was Go: property kit, real-estate competitor scan, outreach from May", "2027-05-31"),
      t("Managed Social SOW and onboarding addendum ready by the end of the May break", "2027-05-31"),
      t("Target 1 referred paying client a month from June"),
      t("Milestone 5: 1+ Managed Social client, 2+ subscribers, new-model recurring KSh 30,000+; publish the first case study", "2027-06-30"),
    ],
    completion: "A managed client, two subscribers and fixed costs covered.",
  },
  {
    id: "q3",
    name: "July to September: August exams, September break",
    start: "2027-07-01",
    end: "2027-09-30",
    tasks: [
      t("H18 real-estate check if the gate was Go", "2027-07-31"),
      t("August exams: blackout"),
      t("One direct Managed Social sale by September"),
      t("From September, sales time drops to 4-5 hours a week, leaning on referrals"),
    ],
    completion: "Managed Social sells directly and the page assistant schedules for all managed clients.",
  },
  {
    id: "q4",
    name: "October to November: founder draw and Year 2",
    start: "2027-10-01",
    end: "2027-11-30",
    tasks: [
      t("Milestone 6: 2 Managed Social clients; contribution covers fixed costs plus the founder draw in September and October", "2027-10-31"),
      t("Founder draw of KSh 30,000 starts in November"),
      t("Milestone 7: recurring KSh 95,000+ (80,000+ new model), total revenue KSh 125,000+, churn 15% or less, founder at 24 h a week or less, reserve KSh 45,000, 5+ testimonials", "2027-11-30"),
      t("Plan Year 2", "2027-11-30"),
    ],
    completion: "The 12-month target is met and Year 2 is planned.",
  },
];

/** The tracking project that the Implementation Plan was copied into. */
export const STRATEN_PROJECT_NAME = "Straten Implementation Plan 2026-27";
export const STRATEN_PROJECT_DESCRIPTION = "v2.0 roadmap, Dec 2026 to Nov 2027: content kits and Managed Social for restaurants. Source: vault Straten_Implementation_Plan_2026-27.";

export const STRATEN_PROFILE = {
  positioning: "Content kits and Managed Social for Nairobi restaurants",
  oneLine: "A month of restaurant posts planned around paydays, menus and holidays, ready in 7 working days.",
  headline: "A month of professional posts for your business, ready in 7 working days.",
  statement:
    "For small Kenyan businesses that know they should be posting but can't keep up, Straten delivers a month of professional, ready-to-post content in 7 working days at a fixed price, and can run the whole page when the business is ready.",
  promise:
    "Deliverables and deadlines, never followers, sales or leads: first three designs within 2 working days of the deposit and complete materials (or the deposit back), the full watermarked preview in 7 working days, fixed price and scope in writing, no minimum term.",
  firstMilestone: "Q1 gate, 31 March 2027: five paying clients (the founding offer closes), the first subscriber, three testimonials and a KSh 15,000 reserve.",
  firstMilestoneTarget: 5,
  firstMilestoneEarly: { target: 3, label: "Paying clients by 28 February 2027 (2+ food)" },
  firstMilestoneBy: "31 March 2027",
  note: "Outreach goes to Nairobi restaurants, cafés, bakeries and food businesses only. Other segments, real estate included, are inbound only until the 31 March 2027 gate.",
};

/** The offer ladder (plan section 4). */
export const STRATEN_DIVISIONS = [
  { name: "Content Kits", text: "Starter, 30-Day Content (the Restaurant 30-Day Kit for food businesses) and Content + Video. Bought one-off or as a monthly subscription with no minimum term." },
  { name: "Managed Social", text: "Lite, Essentials and Plus: Straten schedules, publishes and (from Essentials) monitors the page. Shown publicly as \"from KSh 15,000\"; full tiers after a discovery call." },
  { name: "Seasonal packs", text: "6 feed posts and 3 story designs around a Kenyan buying moment, each with its own end date. The next pack comes after the April 2027 exams." },
  { name: "Also available", text: "Menus, flyers, logos, brand starter, profiles, catalogues, landing pages and websites. Inbound and upsell only, on one website page." },
  { name: "Business systems", text: "Referred to VersalyLabs with the common ownership disclosed. Not part of Straten's revenue plan." },
];

export const STRATEN_SEGMENTS = [
  {
    rank: 1,
    launch: true,
    name: "Nairobi restaurants, cafés, bakeries and food businesses",
    text: "The only outbound segment. Independent, open 6+ months, mid-range or above, active on Instagram or TikTok but posting irregularly or with weak visuals. Lead with the Restaurant 30-Day Kit and the free Page Check.",
  },
  { rank: 2, launch: false, name: "Salons and beauty, retail, professional services", text: "Inbound only: any kit at standard prices, no outreach." },
  {
    rank: 3,
    launch: false,
    name: "Real estate (parked)",
    text: "Inbound welcome. Outreach starts in May 2027 if the Q1 gate is Go, or September 2027 if Fix, and only with a property-specific kit and its own competitor scan.",
  },
  { rank: 4, launch: false, name: "Anywhere else in Kenya", text: "Inbound only; delivery is remote." },
];

export const STRATEN_RULES = {
  payment: [
    "Kits, seasonal packs and the first month of any subscription: 50% deposit to book a slot; the 50% balance within 3 days of the watermarked preview; final files once the balance clears.",
    "Balance still unpaid 7 days after its due date: written notice, the order may be cancelled and the deposit is kept against work done.",
    "Subscription months 2 onwards: paid in full in advance. Paying 50/50 instead means the one-off price.",
    "Managed Social: month 1 plus the KSh 5,000 onboarding fee clear before set-up; month-to-month with 30 days' notice.",
    "Custom projects up to KSh 20,000: 50/50. Above: 40% at start, 30% at design approval, 30% before handover.",
    "Until the company account opens (after the 3rd paying client), payment goes to the founder's account and the invoice says so. A receipt for every payment; no VAT; eTIMS invoices only after onboarding.",
  ],
  exclusions: [
    "Kits do not include posting or page management (that is Managed Social).",
    "Replying to comments or DMs is not included in kits.",
    "Photography and filming are not included; the client sends at least 10 photos.",
    "Ad spend is paid by the client directly to Meta or TikTok.",
    "Printing is not included.",
    "Editable design files are not included; changes within the 2 revision rounds are.",
    "Unused posts don't roll over.",
    "Out-of-scope work goes through a Change Request.",
  ],
  workflow: [
    "Researched and scored against the ICP",
    "Contacted with one specific observation",
    "Replied",
    "Free Page Check sent",
    "Kit-fit call (CLOSER)",
    "Quote sent (valid 14 days)",
    "50% deposit cleared and materials complete",
    "First three designs within 2 working days",
    "Watermarked preview within 7 working days",
    "Revisions (2 rounds)",
    "Balance within 3 days of the preview",
    "Final files and posting calendar released",
    "Day-10 check-in",
    "Subscription, Managed Social or referral ask",
  ],
  qualification: [
    { factor: "Nairobi food business, owner-run", points: 15 },
    { factor: "Social gap (active but irregular or weak)", points: 25 },
    { factor: "Track record (3.8+ rating, 15+ reviews, 6+ months)", points: 15 },
    { factor: "Price point (main course about KSh 700+)", points: 15 },
    { factor: "Owner or manager reachable", points: 15 },
    { factor: "Readiness and timing", points: 15 },
  ],
  qualificationBands: "75 to 100: priority, contact first. 60 to 74: reserve, confirm the main uncertainty first. Below 60: exclude. Open under 6 months is a hard gate.",
  outreach: [
    "The first message has one specific observation about their page, offers the free Page Check and ends with a yes/no question. No price, no link, no attachment.",
    "Instagram DM, the restaurant's published business WhatsApp or its published business phone line. Never personal numbers.",
    "Every first message and every cold call carries an opt-out line. An opt-out stops all contact at once and goes on the do-not-contact list.",
    "One sample post at most, and only after they reply. Samples are labelled \"Sample work\".",
    "Never promise followers, sales or orders, and never name competitors or the existing client.",
    "No outreach in exam windows. One-to-one only: no bulk messaging, bought lists or auto-diallers.",
  ],
};

/** Founder time is the limit in year one (plan section 9.1). */
export const STRATEN_CAPACITY = {
  hours: [
    { activity: "Sales: research, outreach, follow-up, calls", hours: "8 to 10" },
    { activity: "Production: briefs, captions, QC, client contact", hours: "8 to 10" },
    { activity: "Admin: invoicing, records, reporting", hours: "2" },
  ],
  total: "18 to 22 hours a week in term time; up to about 30 in breaks",
  rules: [
    "Exam windows (about 1-20 Dec, 10-30 Apr, 10-31 Aug) are blackouts: no outreach and no new deadlines.",
    "The existing client takes about 10-12 hours a week until it is repriced or rescoped on 1 March 2027.",
    "A founding kit takes about 16 solo hours: take no second solo-kit deposit until kit 1 is delivered.",
    "The freelancer starts at the 3rd active new-model client, after paid test briefs; the founder keeps the brief, captions, QC and client contact.",
    "A part-time page assistant joins with the first Managed Social Essentials or Plus client.",
    "From September 2027, sales time drops to 4-5 hours a week, leaning on referrals.",
  ],
};

export const STRATEN_ECONOMICS = {
  lines: [
    "Contribution = selling price minus direct project costs. It is not profit: overheads, tax and your own pay still come out of it.",
    "Floor: KSh 500 of contribution per founder hour on every product except founding jobs. Below it means a higher price, a smaller scope or better templates.",
    "A founding kit (KSh 9,000) is about KSh 535 an hour if you design it, or about KSh 425 if the freelancer does (kits 3-5 only).",
    "With a freelancer at KSh 300 a post, a 30-Day Kit earns about KSh 760 an hour one-off and 790 as a subscription; Managed Social earns over KSh 1,000 an hour. The freelancer rate is the most sensitive number.",
    "Fixed costs are about KSh 15,000 a month. Real break-even, with the KSh 30,000 founder draw, is about 5 subscribers plus 2 Managed Social Essentials clients.",
    "10% of every payment goes to the tax reserve the same day until an accountant sets the figure.",
  ],
};

/** Revenue milestones from the plan (section 12.1), not forecasts. */
export const STRATEN_REVENUE_MILESTONES = [
  { label: "March 2027 (Q1 gate)", amount: 45000, needs: "Total revenue for March, including the existing client. New-model recurring KSh 9,500+ and a first subscriber" },
  { label: "June 2027 (milestone 5)", amount: 30000, needs: "New-model recurring revenue a month: 1+ Managed Social client and 2+ subscribers" },
  { label: "November 2027 (milestone 7)", amount: 95000, needs: "Total recurring revenue a month (80,000+ new model); total revenue KSh 125,000+" },
];

/** Tax and data-protection points (plan section 14). Not legal or tax advice. */
export const STRATEN_COMPLIANCE = [
  "eTIMS: onboard with the accountant by 28 February 2027. No invoice or web page claims eTIMS before then.",
  "Straten is below the KSh 5 million VAT threshold, so it charges no VAT. Watch turnover monthly.",
  "An accountant confirms by 28 February 2027 whether turnover tax or corporate income tax applies, the filing duties and the reserve. The 2026 return is prepared from the 31 December year-end records.",
  "Data protection: lawful one-to-one outreach with opt-outs, client data kept only as needed, no passwords collected. Confirm by 31 March 2027 whether ODPC registration applies, and before calling beyond a handful of test calls.",
  "The client owns final deliverables once paid in full. Straten may show the work unless the client opts out in writing; the existing monthly client is never shown or named.",
  "Contractors and assistants sign a written agreement covering confidentiality, IP assignment and per-post rates before their first job.",
];

/** How Straten works with VersalyLabs (plan section 10). Both companies have the same owner. */
export const STRATEN_VERSALY_LINK = {
  summary: "Straten and VersalyLabs are separate companies under common ownership. The relationship is a related-party referral arrangement, not a shared division, and referral income is not in Straten's revenue plan.",
  rules: [
    "Separate accounts, M-Pesa, books, contracts and client records. Client data is shared only with the client's consent.",
    "A written inter-company referral agreement at arm's-length rates before the first referral.",
    "Common ownership disclosed at the point of referral and in any joint proposal; the client is free to choose another provider.",
  ],
  referral: "Starting terms to test: Straten receives 20% of the set-up fee and 10% of subscription fees for 12 months on clients it refers; VersalyLabs receives 10% of the first project value on clients it refers to Straten. Fees are paid only after the referred client's payment clears.",
  bridge: [
    "A content client with no ordering or management system, or struggling with one, may be referred to VersalyLabs (for example Melio).",
    "Only with the client's agreement, and only once Melio is ready for paying clients.",
    "VersalyLabs may refer clients who need content or social media back to Straten.",
    "The website shows this as one referral line on the \"Also available\" page.",
  ],
};

/** The milestone in a project that stands for a phase. */
export function phaseMilestone<M extends { title: string }>(phase: Phase, milestones: M[]): M | undefined {
  return milestones.find((m) => m.title.trim() === phase.name);
}
