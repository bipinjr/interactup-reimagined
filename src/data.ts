// All copy below is taken from interactup.in (read 15 Dec 2026) and reorganised.
export const ORIGIN = "https://interactup.in";
export const LOGO = `${ORIGIN}/assets/images/logo.png`;

export const LINKS = {
  whatsapp: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappBooth: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t",
  linkedin: "https://www.linkedin.com/company/interactup/",
  instagram: "https://www.instagram.com/interactup",
  connectCircle: "https://forms.gle/EJ5njy2RpcLyCZdo7",
  fluency: "https://forms.gle/SZy3e6jAoV2F4b1NA",
  branding: "https://lnkd.in/dD9iUi76",
  mindNutrients: "https://forms.gle/HPDf9FKAobU9k91t7",
  blueprint: "https://forms.gle/HYiU5XBBmQqhFTzx6",
  theatre: "https://forms.gle/PW6s6u4vn4RMKpxs8",
  proCity: "https://forms.gle/VrsZXdP883nYTSEh6",
  proCorporate: "https://forms.gle/LbWEk6DzjZNLBHP2A",
  immersion: `${ORIGIN}/immersion.html`,
};

export const STATS = [
  { value: "6,000+", label: "Community members" },
  { value: "45+", label: "Campus chapters" },
  { value: "120+", label: "Speaking & debate showcases" },
  { value: "₹0", label: "To join. 100% free" },
];

export const FORMATS = [
  "JAM",
  "Turncoat Debate",
  "Mock Press",
  "Extempore",
  "Storytelling",
  "Theatre",
  "Orator's Arena",
  "Impromptu Battles",
  "Case Leagues",
  "InspireTalk",
];

export const NOW_ON_STAGE = [
  {
    tag: "Active competition",
    title: "Impromptu debates & stage presence",
    body: "Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. Friendly and supportive.",
    cta: "Register on WhatsApp",
    href: LINKS.whatsapp,
  },
  {
    tag: "Live workshop",
    title: "Connect Circle wellness mixer",
    body: "Share stories, play bonding games, and meet people who support your mental health and soft-skills goals.",
    cta: "Apply for the mixer",
    href: LINKS.connectCircle,
  },
  {
    tag: "Ongoing challenge",
    title: "Soft skills casing challenge",
    body: "Solve practical business and social problems in groups of 3. Learn team leadership and confident collaboration.",
    cta: "Join a team of 3",
    href: LINKS.whatsapp,
  },
];

export type Goal = "speak" | "career" | "build" | "belong" | "global";
export const GOALS: { id: Goal; label: string }[] = [
  { id: "speak", label: "Speak without fear" },
  { id: "career", label: "Grow my career" },
  { id: "build", label: "Build something" },
  { id: "belong", label: "Find my people" },
  { id: "global", label: "Go global" },
];

export type Eco = {
  id: string;
  name: string;
  kicker: string;
  body: string;
  goals: Goal[];
  for: ("student" | "pro" | "founder")[];
  href: string;
  cta: string;
  note?: string;
};

export const ECOSYSTEMS: Eco[] = [
  { id: "core", name: "Core Student Community", kicker: "Mock interviews & contests", body: "Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.", goals: ["speak", "career"], for: ["student"], href: LINKS.whatsapp, cta: "Join on WhatsApp" },
  { id: "fluency", name: "Fluency & Weekend Sessions", kicker: "Soft & interpersonal skills", body: "Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear. 100% free.", goals: ["speak"], for: ["student", "pro"], href: LINKS.fluency, cta: "Apply for fluency coaching" },
  { id: "theatre", name: "Theatre Group", kicker: "Stage acting & expression", body: "Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.", goals: ["speak", "belong"], for: ["student", "pro"], href: LINKS.theatre, cta: "Volunteer with the theatre collective" },
  { id: "inspire", name: "InspireTalk", kicker: "Leaders & founders", body: "Speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.", goals: ["career"], for: ["student", "pro", "founder"], href: LINKS.whatsapp, cta: "Get session alerts" },
  { id: "pros", name: "InteractUp Professionals", kicker: "Networking & career moves", body: "Cross-industry meetups where working professionals share job opportunities, referrals, transitions, and insights.", goals: ["career", "belong"], for: ["pro"], href: LINKS.proCity, cta: "Join city meetups" },
  { id: "mind", name: "Mind Nutrients", kicker: "Valuations, AI & strategy", body: "Invite-only peer sessions on financial valuations, the latest AI updates and tools, and practical business strategy. Groups of 6–7 each teach a topic in 10 minutes.", goals: ["career", "build"], for: ["student", "pro"], href: LINKS.mindNutrients, cta: "Apply for an invite" },
  { id: "live", name: "Live Projects", kicker: "Audits, research & corporate", body: "Multi-city industry assignments: stock audits, mystery and fixed asset audits, market research, and direct corporate collaborations.", goals: ["career"], for: ["student"], href: LINKS.whatsapp, cta: "Ask about the next cohort" },
  { id: "brand", name: "LinkedIn Personal Branding", kicker: "Profile & audience growth", body: "Structured profile optimisation, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.", goals: ["career"], for: ["student", "pro", "founder"], href: LINKS.branding, cta: "See the programme", note: "Paid lifetime access" },
  { id: "blueprint", name: "Blueprint Syndicate", kicker: "Build & test new ideas", body: "An innovation syndicate where builders design business models, prototype concepts, and test new ideas live.", goals: ["build"], for: ["student", "founder"], href: LINKS.blueprint, cta: "Pitch an idea" },
  { id: "startup", name: "Start-Up Group", kicker: "Funding expos & summits", body: "Connects early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.", goals: ["build"], for: ["founder"], href: LINKS.blueprint, cta: "Submit your pitch deck" },
  { id: "circle", name: "Connect Circle", kicker: "Friendships & wellbeing", body: "Warm peer circles of 10–12 where strangers become real friends, helping members beat stress, isolation, and loneliness.", goals: ["belong"], for: ["student", "pro", "founder"], href: LINKS.connectCircle, cta: "Join a circle" },
  { id: "social", name: "InteractUp Social", kicker: "Schools & community care", body: "Grassroots social welfare drives across schools and local communities, delivering education support and civic impact.", goals: ["belong"], for: ["student", "pro"], href: LINKS.whatsapp, cta: "Volunteer" },
  { id: "intl", name: "InteractUp International", kicker: "Global delegates & summits", body: "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and exchanges.", goals: ["global", "speak"], for: ["student", "pro", "founder"], href: LINKS.whatsapp, cta: "Join a global meet" },
];

export const PATHWAYS = [
  {
    id: "student",
    label: "Students",
    title: "Leadership, careers & real execution",
    points: ["Leadership and future-ready skills", "CV building and interview prep", "Live projects, internships and freelancing", "Volunteering opportunities", "Resources with the latest AI updates"],
  },
  {
    id: "pro",
    label: "Working professionals",
    title: "Domain circles, wealth & meetups",
    points: ["Online and offline networking meetups", "Domain communities: Engineering, Medical, Law, Management, Finance, Tech", "A Saving & Investment Community", "Extra project and freelancing opportunities"],
  },
  {
    id: "founder",
    label: "Startups & builders",
    title: "Funding, summits & a global testing ground",
    points: ["Funding opportunities and startup summits", "Business exposure, meetups and pitching competitions", "A testing ground where new ideas are tried internationally", "Co-founder matching across disciplines"],
  },
] as const;

export const CITIES = ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2/3 hubs"];

export const LADDER = ["Bronze 2", "Bronze 1", "Silver 2", "Silver 1", "Gold 2", "Gold 1"];

export type GalleryItem = { title: string; body: string; img: string; cat: string };
const g = (f: string) => `${ORIGIN}/assets/gallery/${f}.png`;
export const GALLERY: GalleryItem[] = [
  { cat: "Leader Talks", title: "Inspire Talk: Agam Agarwal", body: "Tech Lead Agam Agarwal on scaling operations and cracking software mastermind frameworks.", img: g("inspire_agam") },
  { cat: "Leader Talks", title: "Inspire Talk: Rajeev Tiwari", body: "VP-level insights on leading teams, driving execution, and launching soft-skill growth hubs.", img: g("inspire_rajeev") },
  { cat: "Leader Talks", title: "Leader Talk: CA & CFA", body: "An open masterclass on operational rigour and structured corporate problem-solving.", img: g("cfa_talk") },
  { cat: "Leader Talks", title: "Leader Talk: HR Lead, Volvo India", body: "Recruitment psychology, resume reviews, and building corporate communication value.", img: g("volvo_talk") },
  { cat: "Leader Talks", title: "Leader Talk: VP, Paytm", body: "Tech operations, scaling customer products, and starting up as early-stage builders.", img: g("paytm_talk") },
  { cat: "Leader Talks", title: "Leader Talk: Darpan Vashishtha", body: "Corporate career blueprints, beating imposter syndrome, and personal branding.", img: g("darpan_talk") },
  { cat: "Leader Talks", title: "Leader Talk: VP, Bain & Company", body: "Case interview frameworks and operations mastery from a consulting leader.", img: g("bain_talk") },
  { cat: "Debates & Battles", title: "Intense Speaking Battle", body: "A high-energy impromptu debating tournament built to help students beat speaking anxiety.", img: g("speaking_battle_intense") },
  { cat: "Debates & Battles", title: "Weekly Speaking Battle", body: "Weekend showcases where members practise impromptu debates under Mrs. Shweta Shukla's coaching.", img: g("speaking_battle") },
  { cat: "Debates & Battles", title: "The Orator's Arena", body: "Speaking battles with dynamic topics and peer-evaluated scoring feedback.", img: g("orators_arena") },
  { cat: "Debates & Battles", title: "Turncoat Debate Challenge", body: "Turncoat rounds that build mental agility: argue one side, then switch mid-speech.", img: g("turncoat") },
  { cat: "Workshops & Meetups", title: "Hustle & Market Masterclass", body: "Marketing strategies, brand cases, and collaborative startup ideation.", img: g("hustle_market") },
  { cat: "Workshops & Meetups", title: "CV Review & Mock Interviews", body: "One-on-one resume feedback and mock interviews for top-tier jobs.", img: g("cv_review") },
  { cat: "Workshops & Meetups", title: "Professional Meetup Bangalore", body: "An offline mixer bringing students and professionals from every stream together.", img: g("meetup_bangalore") },
  { cat: "Workshops & Meetups", title: "StartUp to ScaleUp: Satya Mehta", body: "Founding checklists, minimum viable products, and pitch frameworks for early builders.", img: g("startup_scaleup") },
];

const c = (f: string) => `${ORIGIN}/assets/images/committee/${f}.png`;
export const COMMITTEE = [
  { name: "Megha", role: "President", line: "Compassionate guide · Turning ideas into actions", img: c("megha") },
  { name: "Nayna", role: "General Secretary", line: "Stoic · Level-headed optimistic voice · Resolute leader", img: c("nayna") },
  { name: "Farahan", role: "Core Member", line: "Curious initiator · Vocal visionary", img: c("farahan") },
  { name: "Nishita", role: "Core Member", line: "Driven dreamer · Articulate organiser", img: c("nishita") },
  { name: "Indhuja", role: "Core Member", line: "Dynamic explorer · Tech catalyst", img: c("indhuja") },
  { name: "Deven", role: "Core Member", line: "Resourceful strategist · Inspiring collaborator", img: c("deven") },
  { name: "Sai", role: "Core Member", line: "Meticulous planner · Operational anchor", img: c("sai") },
  { name: "Ananya", role: "Core Member", line: "Eloquent communicator · Community builder", img: c("ananya") },
  { name: "Somyaditya", role: "Core Member", line: "Proactive networker · Growth catalyst", img: c("somyaditya") },
  { name: "Vedika", role: "Core Member", line: "Empathetic mentor · Creative thinker", img: c("vedika") },
  { name: "Ankur", role: "Core Member", line: "Dedicated student leader · Empowering peers", img: "" },
  { name: "Tauheed", role: "Core Member", line: "Active contributor · Youth engagement catalyst", img: "" },
  { name: "Dhruv", role: "Core Member", line: "Strategic thinker · Initiative driver", img: "" },
  { name: "Nikhil", role: "Core Member", line: "Energetic · People-oriented · Cultivated mind", img: c("nikhil") },
];

export const CAMPUS_BENEFITS = [
  { tag: "Skill & leadership", title: "Campus competitions", body: "Structured competitions that build soft skills, leadership and future-leader readiness across every discipline." },
  { tag: "Campus R&D", title: "R&D integration", body: "Collaborate on InteractUp's research into new skill workflows and deploy proven student-support techniques on campus." },
  { tag: "Campus impact", title: "Campus live projects", body: "Industry live projects brought to campus and tailored to its needs, for measurable student impact." },
  { tag: "Career pathways", title: "Campus internships", body: "Curated internships aligned to campus schedules, across Engineering, Medical, Law, Management, Commerce and Arts." },
  { tag: "Global delegates", title: "International delegations", body: "Selected students join InteractUp International's monthly meets with global delegates." },
  { tag: "Flagship immersions", title: "Campus immersion programmes", body: "Structured immersions, including the flagship New Delhi Edition, for partner campuses and student delegates." },
  { tag: "Partner colleges", title: "Many evolving benefits", body: "New national initiatives, summits and opportunities, disclosed directly to official partner colleges." },
];

export const BULLETIN = [
  { tag: "Active slots", date: "May 2026", title: "Mrs. Shukla's fluency chapters: Mon/Wed slots open", body: "Two remaining slots in the intensive impromptu speaking batches. Batches are capped at 4 people.", cta: "Book a slot", href: LINKS.fluency },
  { tag: "Community", date: "May 2026", title: "Connect Circle: Bangalore city chapter meetup", body: "An offline mixer for students and professionals across all streams. Swap referrals, share CV feedback, build real support.", cta: "Request an invite", href: LINKS.whatsapp },
  { tag: "Milestone", date: "May 2026", title: "InteractUp crosses 5,000 builders", body: "Over 400 business casing outlines solved and 300+ students past their stage anxiety.", cta: "", href: "" },
];

export const FAQ = [
  { q: "How can I practise public speaking online for free?", a: "Start right here in the 30-Second Speaker Booth for an instant diagnostic. Then join weekly Fluency Batches, Turncoat debates, extempore battles and InteractUp International meets, all at zero cost." },
  { q: "Can students and professionals anywhere in the world join?", a: "Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts, so you can speak, network and collaborate across time zones." },
  { q: "How does InteractUp help with stage fear?", a: "Supportive peer-led Connect Circles are paired with progressive live rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback, so hesitant speakers build stage presence step by step." },
  { q: "How can a university or company partner with InteractUp?", a: "Universities can launch an official InteractUp College Chapter for competitions, skill research, internships and international delegations. Companies collaborate on national events, youth engagement, market research and pan-India live audits." },
];

export const PORTAL = [
  { name: "InteractUp WhatsApp", body: "The main entry point. Talk, ask, and join weekend debates.", href: LINKS.whatsapp },
  { name: "Connect Circle", body: "Curated wellness circles of 10–12 peers.", href: LINKS.connectCircle },
  { name: "Certified Fluency Coaching", body: "A place in Shweta Shukla's weekly 4-person coaching.", href: LINKS.fluency },
  { name: "LinkedIn Personal Branding", body: "Paid lifetime access to grow your reach.", href: LINKS.branding },
  { name: "Mind Nutrients", body: "The invite-only weekly hard-skills sharing network.", href: LINKS.mindNutrients },
  { name: "Blueprint Syndicate", body: "Co-create business ideas and co-lead startup projects.", href: LINKS.blueprint },
  { name: "Weirdo Theatre Collective", body: "Writing, script-reading and live acting meetups.", href: LINKS.theatre },
  { name: "Professionals: city meetups", body: "Local working-professional networking across all fields.", href: LINKS.proCity },
  { name: "Professionals: corporate & referrals", body: "Cross-industry corporate chapters and referrals.", href: LINKS.proCorporate },
];

export const TOPICS = [
  "Is a 'situationship' just a relationship with bad communication?",
  "Should colleges grade group projects individually?",
  "Your phone's screen time report just became public. Defend yourself.",
  "Is hustle culture motivation or burnout with better branding?",
  "Pitch your favourite street food as a unicorn startup.",
  "Should AI be allowed to write your college applications?",
  "Convince us that Mondays are underrated.",
  "Is being 'chronically online' a skill or a problem?",
  "The one app you would delete forever, and why.",
  "Should internships always be paid?",
  "Explain your hometown to someone from Mars.",
  "Is it better to be liked or respected at work?",
  "Defend the most unpopular opinion you hold.",
  "If you ran your college for a day, what changes first?",
  "Are reels making us smarter or shorter?",
  "Sell me the last thing you bought online.",
  "Should every student learn to code?",
  "Is a gap year a risk or an investment?",
];

/** Original motion clips and posters from interactup.in, one per initiative. */
const MEDIA_SLUG: Record<string, string> = {
  core: "core-community", fluency: "fluency", theatre: "theatre-group", inspire: "inspire-talk",
  pros: "professionals", mind: "mind-nutrients", live: "live-projects", brand: "linkedin-branding",
  blueprint: "blueprint-syndicate", startup: "startup-group", circle: "connect-circle",
  social: "interactup-social", intl: "interactup-international",
};
export function ecoMedia(id: string) {
  const slug = MEDIA_SLUG[id];
  return slug ? { poster: `${ORIGIN}/assets/initiatives/${slug}.jpg`, video: `${ORIGIN}/assets/initiatives/${slug}.mp4` } : null;
}
export const SHOWREEL = ["fluency", "theatre", "inspire", "circle", "intl", "live", "startup", "social"];
