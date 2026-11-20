export const site = {
  name: "Tzu Chi Collegiate Association",
  shortName: "TCCA",
  school: "Texas A&M University",
  founded: 2012,
  email: "tamutcca@gmail.com",
  meetings: "Every other Monday, 6–7 pm",
  // Same schedule, phrased to sit mid-sentence: "We meet ___."
  meetingsInline: "every other Monday from 6 to 7 pm",
  links: {
    discord: "https://discord.gg/gZ9f4Cu",
    facebook: "https://www.facebook.com/tamutzuchi/",
    linktree: "https://linktr.ee/tamutcca",
  },
};

// FormSubmit relays form posts to the club inbox. The first submission
// triggers a one-time activation email that must be confirmed.
export const contactFormEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ??
  `https://formsubmit.co/ajax/${site.email}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
