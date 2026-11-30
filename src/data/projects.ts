// Edit your projects here.
// image: put a 1600×1000 screenshot at /public/projects/<slug>.jpg — a dark placeholder shows until you do.
// liveUrl / githubUrl: leave "" to hide that button.
// featured: true → big card in the grid, false → "More built" list.

export type ProjectCategory = "Client site" | "Web app" | "Desktop app" | "Landing page" | "Internal tool";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "windows-charm",
    title: "Windows Charm",
    category: "Desktop app",
    description:
      "PSK Charms — interactive desktop charms for Windows that swing with real rope physics. 73+ charms, a sticker studio and a portable EXE.",
    tech: ["C#", ".NET", "WPF", "HTML", "CSS", "JavaScript"],
    image: "/projects/windows-charm.jpg",
    liveUrl: "https://sabarishcharm.netlify.app/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "nisha-home-stay",
    title: "Nisha Home Stay",
    category: "Client site",
    description: "Homestay website near Isha Yoga Center, with SEO and Google ranking fixes.",
    tech: ["HTML", "CSS", "JavaScript", "SEO", "Schema"],
    image: "/projects/nisha-home-stay.jpg",
    liveUrl: "https://www.nishahomestay.com/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "bottle",
    title: "Bottle",
    category: "Landing page",
    description: "Animated product landing page for a sports bottle — colour switcher, story and collection.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/bottle.jpg",
    liveUrl: "https://sabarish-bottle-task.netlify.app/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "resume-builder",
    title: "Resume Builder",
    category: "Web app",
    description: "Fill in a form, see a live resume preview and download it as PDF or JPG.",
    tech: ["HTML", "CSS", "JavaScript", "html2pdf", "html2canvas"],
    image: "/projects/resume-builder.jpg",
    liveUrl: "https://psk-resume-bulider.netlify.app/",
    githubUrl: "",
    featured: false,
  },
];

// Live client sites I developed at Cloud Dreams (Coimbatore). Same card as "Selected work".
export const cloudDreamsProjects: Project[] = [
  {
    slug: "3star-digital-print",
    title: "3Star Digital Print",
    category: "Client site",
    description: "Printing company site — digital and flex printing, art boards, stickers, visiting cards, banners and packaging.",
    tech: ["PHP", "HTML", "CSS", "JavaScript", "SEO"],
    image: "/projects/3star-digital-print.jpg",
    liveUrl: "https://www.3stardigitalprint.com/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "indore-cnc",
    title: "Indore CNC",
    category: "Client site",
    description: "Hi-tech CNC manufacturing company — precision parts for automotive, railways, energy, defence and EV systems.",
    tech: ["PHP", "HTML", "CSS", "JavaScript", "SEO"],
    image: "/projects/indore-cnc.jpg",
    liveUrl: "https://www.indorecnc.com/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "lax-theatre-speakers",
    title: "LAX Theatre Speakers",
    category: "Client site",
    description: "Cinema-grade sound brand — theatre speakers, subwoofers, surround systems and amplifiers.",
    tech: ["PHP", "HTML", "CSS", "JavaScript", "SEO"],
    image: "/projects/lax-theatre-speakers.jpg",
    liveUrl: "https://lax.co.in/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "step-nature",
    title: "Step Nature",
    category: "Client site",
    description: "Three-generation coconut brand — premium coconut and coir products, with product catalogue and enquiries.",
    tech: ["PHP", "HTML", "CSS", "JavaScript", "SEO"],
    image: "/projects/step-nature.jpg",
    liveUrl: "https://stepnature.in/",
    githubUrl: "",
    featured: true,
  },
];

// Freelance work for my own clients.
export const freelanceProjects: Project[] = [
  {
    slug: "wedding-invite",
    title: "Dinesh weds Oviya",
    category: "Landing page",
    description: "Animated bilingual (Tamil + English) wedding invitation site with event details and venue for a Coimbatore wedding.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/wedding-invite.jpg",
    liveUrl: "https://wedding-9kt9.netlify.app",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "enclavate",
    title: "Enclavate",
    category: "Client site",
    description: "NFC business card brand — tap-to-share cards, Google review standees and digital profiles, with a card designer.",
    tech: ["HTML", "CSS", "JavaScript", "SEO"],
    image: "/projects/enclavate.jpg",
    liveUrl: "https://enclavate.netlify.app/",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "caleb-daniel",
    title: "Caleb Daniel U",
    category: "Client site",
    description: "Personal brand site for a digital marketing team lead and SEO specialist in Madurai — results, skills and experience.",
    tech: ["HTML", "CSS", "JavaScript", "SEO"],
    image: "/projects/caleb-daniel.jpg",
    liveUrl: "https://caleb-daniel.netlify.app",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "mouli-portfolio",
    title: "Mouli Prasanth",
    category: "Client site",
    description: "Portfolio for a UI/UX and graphic designer from Salem — playground, case studies and an animated intro.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    image: "/projects/mouli-portfolio.jpg",
    liveUrl: "https://mouli-portfolio-beta.vercel.app",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "fasim-portfolio",
    title: "Mohammed Paseem",
    category: "Client site",
    description: "Portfolio for a digital and performance marketing specialist — SEO, SMM, Google and Meta Ads campaigns and results.",
    tech: ["Next.js", "React", "Tailwind CSS", "SEO"],
    image: "/projects/fasim-portfolio.jpg",
    liveUrl: "https://fasim-portfolio.vercel.app/",
    githubUrl: "",
    featured: true,
  },
];
