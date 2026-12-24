export const contactData = {
  title: "Contact",
  heading: [["Let’s build"], ["what’s next."]],
  action: { label: "Write to us", href: "/contact" },
  summary:
    "Launching a product, connecting business systems, or simplifying a workflow? Tell us what you’re working on and where you need a hand.",
  email: "barmagna0@gmail.com",
  github: "https://github.com/BARMAGNA",
  location: "Egypt",
  channels: { email: "Email us", github: "GitHub", githubName: "BARMAGNA" },
} as const;

export const contactForm = {
  title: "Tell us about your project",
  fields: [
    {
      name: "name",
      label: "Full name",
      placeholder: "Your name",
      type: "text",
      autoComplete: "name",
      maxLength: 100,
      required: true,
    },
    {
      name: "email",
      label: "Email address",
      placeholder: "you@example.com",
      type: "email",
      autoComplete: "email",
      maxLength: 254,
      required: true,
    },
    {
      name: "company",
      label: "Company (optional)",
      placeholder: "Company or project name",
      type: "text",
      autoComplete: "organization",
      maxLength: 120,
      required: false,
    },
  ],
  message: {
    label: "Your message",
    placeholder: "What are you building, and where do you need a hand?",
  },
  submit: "Prepare message",
  openDraft: "Open email draft",
  edit: "Edit message",
  hint: "This prepares a draft for your email app.",
  ready: "Your letter is ready.",
  readyDetail: "Open it in your email app and press send.",
  errors: {
    name: "Enter your name.",
    email: "Enter a valid email address.",
    message: "Tell us a little more about your project.",
  },
  subject: "Project inquiry | BARMAGNA",
} as const;

// The contact page asks for the same details as a letter.
export const contactLetter = {
  title: "Or write to us here",
  greeting: "Hi Barmagna,",
  name: { before: "I’m", placeholder: "your name" },
  company: { before: "from", placeholder: "company (optional)" },
  email: { before: "You can reach me at", placeholder: "you@example.com" },
  services: "We could use a hand with",
  copy: "Copy address",
  copied: "Copied",
} as const;
