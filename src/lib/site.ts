/** Факти, що повторюються на кількох сторінках. Тексти беремо з попереднього сайту (polina-semak-portfolio). */
export const site = {
  name: "Polina Semak",
  email: "semakpolina.usa@gmail.com",
  replyTime: "1 day",
  nextOpening: "January 2027",
  year: "2027",
  /** Посилання на запис на дзвінок (Cal.com, Calendly). Порожнє: кнопка відкриває лист. */
  bookingUrl: "",
  timeZone: "America/Los_Angeles",
} as const;

/** Пункти меню. Сторінок, яких ще немає, лишаються якорями на секції, щоб не було 404. */
export const nav = [
  { code: "A-01", label: "Home", href: "/" },
  { code: "A-02", label: "Work", href: "/work" },
  { code: "A-03", label: "Services", href: "/services" },
  { code: "A-04", label: "About", href: "/about" },
  { code: "A-05", label: "Contact", href: "/contact" },
] as const;

export const aboutText =
  "I’m Polina, a web designer in Vancouver, WA, and I started in nuclear physics, so I think about structure first. I design websites for architecture studios, and every project starts with one question: what does your client need to see before they write to you? I work under my own name with Semak Agency behind me, and I take one project at a time.";

export const packages = [
  {
    name: "Landing page",
    price: "from $2,500",
    included:
      "One page, built on a study of your studio and how you win clients. Every block leads visitors toward the one action that matters to you.",
    time: "From 3 weeks",
  },
  {
    name: "Landing page with animations",
    price: "from $3,500",
    included:
      "The landing page, brought to life with subtle, considered motion that guides the eye. More elaborate animation is quoted separately.",
    time: "From 4 weeks",
  },
  {
    name: "Multi-page website",
    price: "from $4,000",
    included:
      "Built on the same study: 3 to 7 pages, each presenting a different side of your practice in depth. A broader site also strengthens your SEO. Additional pages are quoted separately.",
    time: "From 5 weeks",
  },
  {
    name: "Multi-page website with animations",
    price: "from $5,500",
    included:
      "The multi-page website with smooth, purposeful animation. Each scroll makes the next step clear, and the experience is engaging enough that visitors stay and explore.",
    time: "From 7 weeks",
  },
] as const;

export const processSteps = [
  { title: "Conversation", text: "I listen and ask about your main task, pains and goals." },
  {
    title: "Analysis",
    text: "First presentation: work structure, competitor and client analysis, and how to use what I found.",
  },
  { title: "Structure", text: "We discuss the site structure together after your feedback." },
  { title: "Design", text: "First full draft, then revisions." },
  { title: "Website", text: "I move the design to a live website, we make revisions and launch." },
] as const;

/** Чотири рішення на першому екрані ClearPath. */
export const clearpathDecisions = [
  "CTA above the fold: “see feasibility today”",
  "One promise in the headline: from idea to approved permit",
  "Navigation by the visitor's question: feasibility, services, projects",
  "A contact button after every key block, down the whole page",
] as const;

/**
 * Відгуки замовників для Home. УВАГА: це заглушки, не справжні відгуки.
 * Заміни на фрази людей, які погодилися підписатися своїм іменем (див. план проєкту), і лише тоді публікуй.
 */
export const testimonials = [
  {
    title: "[Client name 1], [role, studio]",
    text: "[Placeholder: replace with a real quote from a client who agreed to be named.]",
  },
  {
    title: "[Client name 2], [role, studio]",
    text: "[Placeholder: replace with a real quote from a client who agreed to be named.]",
  },
  {
    title: "[Client name 3], [role, studio]",
    text: "[Placeholder: replace with a real quote from a client who agreed to be named.]",
  },
] as const;
