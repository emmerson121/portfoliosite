import type { StaticImageData } from "next/image";

// Replace these paths with the image imports you already have
import jobsphere from "../img/jobsphere.png";
import reverb_web from "../img/reverb_web.png";
import event_ticketing from "../img/event_ticketing.png";
import adane from "../img/adanetech.png";
import completeweb from "../img/completeweb.png";
import meridian_web from "../img/meridian_web.png";
import spiritweb from "../img/spiritWeb.png";

export type Project = {
  id: string;
  title: string;
  description: string;
  link: string;
  image: StaticImageData;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: "jobsphere",
    title: "JobSphere",
    description:
      "An online platform for sharing latest job opportunities and applying for qualified roles.",
    link: "https://jobsphere-rosy-gamma.vercel.app/",
    image: jobsphere,
    tags: ["Typescript", "Node.js", "Next.js", "Prisma", "API", "Tailwind CSS", "Responsive Design"],
  },
  {
    id: "reverb",
    title: "Reverb Point Hub LTD",
    description:
      "REVERB is an integrated, purpose-driven ecosystem connecting people, knowledge and opportunity through inspiring spaces, expert guidance and practical learning.",
    link: "https://www.reverbpointhub.com",
    image: reverb_web,
    tags: ["React", "CSS", "Responsive Design"],
  },
  {
    id: "ticketpal",
    title: "Ticketpal",
    description:
      "An event management system focused on creating/updating events, allow attendees to secure event tickets, and gets checked-in by staff with the QR Scanner.",
    link: "https://ticketpal-ogax.onrender.com",
    image: event_ticketing,
    tags: ["React", "Vite", "Material UI", "JavaScript", "Node.js", "SQLite"],
  },
  {
    id: "adane",
    title: "Adane Technology",
    description:
      "A real-time project focused at blending technical expertise with artistic vision in turning digital dreams to reality.",
    link: "https://adiele.vercel.app",
    image: adane,
    tags: ["React", "CSS", "Responsive Design"],
  },
  {
    id: "first-tutorial",
    title: "First Tutorial Project",
    description:
      "My beginner website that includes pricings for various website services as at 2023.",
    link: "https://mayweb.vercel.app/",
    image: completeweb,
    tags: ["React", "CSS", "Responsive Design"],
  },
  {
    id: "meridian",
    title: "Meridian University Student Library",
    description:
      "A school management system for where students conveniently borrow and return books, search for books using author name, genre, or book title.",
    link: "https://library-management-system-theta-nine-14.vercel.app/",
    image: meridian_web,
    tags: ["Next.js", "Typescript", "Node.js", "MongoDB", "API", "Tailwind CSS", "Responsive Design"],
  },
  {
    id: "spirit-media",
    title: "The Spirit Media",
    description:
      "Your sure plug for foreign numbers, airtime, data, utility subscriptions, etc.",
    link: "https://thespiritmedia.com.ng",
    image: spiritweb,
    tags: ["React", "Tailwind CSS", "Typescript", "Node.js", "Express", "Responsive Design"],
  },
];