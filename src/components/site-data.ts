import trainer1 from "../assets/trainer-1.jpg";
import trainer2 from "../assets/trainer-2.jpg";
import trainer3 from "../assets/trainer-3.jpg";
import facility from "../assets/facility.jpg";
import classAction from "../assets/class-action.jpg";
import equipment from "../assets/equipment.jpg";
import type { Plan } from "./MembershipCard";
import type { Trainer } from "./TrainerCard";
import type { ClassItem } from "./ClassCard";
import type { Testimonial } from "./TestimonialCard";
import type { Post } from "./BlogCard";

export const plans: Plan[] = [
  {
    name: "Basic",
    price: "59",
    cadence: "month",
    tagline: "Train solo. Access the floor.",
    features: [
      "Unlimited gym floor access",
      "Locker room + showers",
      "Free WiFi & guest pass / month",
      "Mobile app workout library",
    ],
  },
  {
    name: "Pro",
    price: "129",
    cadence: "month",
    featured: true,
    tagline: "Coached group programming.",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "Quarterly performance assessment",
      "Sauna & ice bath access",
      "2 guest passes / month",
    ],
  },
  {
    name: "Elite",
    price: "299",
    cadence: "month",
    tagline: "Concierge performance.",
    features: [
      "Everything in Pro",
      "4 personal training sessions / month",
      "Custom nutrition protocol",
      "InBody & VO2 max testing",
      "Recovery suite (massage, normatec)",
      "Unlimited guest passes",
    ],
  },
];

export const trainers: Trainer[] = [
  {
    name: "Marcus Reid",
    role: "Head of Strength",
    image: trainer1,
    specialties: ["Powerlifting", "Hypertrophy", "Olympic"],
    bio: "12 years coaching national-level lifters. ASCA Level 3 certified.",
  },
  {
    name: "Sienna Park",
    role: "Performance Coach",
    image: trainer2,
    specialties: ["Conditioning", "Mobility", "Pre-natal"],
    bio: "MSc Sports Science. Programs the women's strength division.",
  },
  {
    name: "Theo Bianchi",
    role: "Combat Sports",
    image: trainer3,
    specialties: ["Boxing", "Muay Thai", "Striking"],
    bio: "Former pro middleweight. Now sculpts amateurs and execs alike.",
  },
];

export const classes: ClassItem[] = [
  {
    name: "Iron Forge",
    category: "Strength",
    description: "Compound lifts with cluster sets. Coach-led tempo, progressive overload.",
    duration: "60 min",
    intensity: "High",
  },
  {
    name: "Inferno HIIT",
    category: "Conditioning",
    description: "Rower / bike / sled intervals. Pure cardiovascular punishment.",
    duration: "45 min",
    intensity: "Extreme",
  },
  {
    name: "Combat Lab",
    category: "Boxing",
    description: "Pad work, footwork drills, sparring intervals. Technical and tactical.",
    duration: "55 min",
    intensity: "High",
  },
  {
    name: "Mobility Flow",
    category: "Recovery",
    description: "Joint articulation, breathwork, deep stretch. Move better, hurt less.",
    duration: "45 min",
    intensity: "Low",
  },
  {
    name: "Olympic Lift Lab",
    category: "Strength",
    description: "Snatch, clean, jerk technique. Capped at six athletes per coach.",
    duration: "75 min",
    intensity: "High",
  },
  {
    name: "Yoga Reset",
    category: "Recovery",
    description: "Vinyasa-based flow tuned for athletes. Hip openers, hamstring decompression.",
    duration: "50 min",
    intensity: "Low",
  },
];

export const schedule = [
  { day: "Monday", entries: ["06:00 Iron Forge", "12:15 Combat Lab", "18:30 Inferno HIIT"] },
  { day: "Tuesday", entries: ["06:00 Olympic Lift Lab", "12:15 Mobility Flow", "19:00 Iron Forge"] },
  { day: "Wednesday", entries: ["06:00 Inferno HIIT", "12:15 Yoga Reset", "18:30 Combat Lab"] },
  { day: "Thursday", entries: ["06:00 Iron Forge", "12:15 Combat Lab", "19:00 Olympic Lift Lab"] },
  { day: "Friday", entries: ["06:00 Inferno HIIT", "12:15 Iron Forge", "18:00 Yoga Reset"] },
  { day: "Saturday", entries: ["08:00 Iron Forge", "10:00 Combat Lab", "11:30 Mobility Flow"] },
  { day: "Sunday", entries: ["09:00 Yoga Reset", "10:30 Olympic Lift Lab"] },
];

export const testimonials: Testimonial[] = [
  {
    quote: "Titan rebuilt my deadlift from 140kg to 220kg in eighteen months. The programming is surgical.",
    name: "James O.",
    title: "Pro member · 3 years",
  },
  {
    quote: "The recovery suite alone is worth the membership. I sleep better, train harder, ache less.",
    name: "Priya S.",
    title: "Elite member · 2 years",
  },
  {
    quote: "Walked in burnt out from corporate. Walked out an athlete. The coaching is the real product.",
    name: "Daniel T.",
    title: "Elite member · 1 year",
  },
];

export const posts: Post[] = [
  {
    title: "The Case for Slower Tempo in Heavy Lifts",
    excerpt: "Why a controlled 4-second eccentric will outproduce three extra sets every time.",
    category: "Strength",
    date: "Jun 02, 2026",
    readTime: "6 min",
    image: equipment,
  },
  {
    title: "Recovery is a Skill You Train",
    excerpt: "Heart rate variability, sleep architecture, and the small habits that compound.",
    category: "Recovery",
    date: "May 24, 2026",
    readTime: "8 min",
    image: classAction,
  },
  {
    title: "Why Group Training Beats Solo Lifting",
    excerpt: "The science of social facilitation and how a coached room raises your ceiling.",
    category: "Coaching",
    date: "May 11, 2026",
    readTime: "5 min",
    image: facility,
  },
  {
    title: "Macro Cycling for Body Recomposition",
    excerpt: "Lean tissue gains without the bloat. A six-week practical framework.",
    category: "Nutrition",
    date: "Apr 28, 2026",
    readTime: "9 min",
    image: equipment,
  },
  {
    title: "Mobility for Desk-Bound Athletes",
    excerpt: "Eight movements to undo eight hours of chair time. Programmed for daily use.",
    category: "Mobility",
    date: "Apr 14, 2026",
    readTime: "7 min",
    image: facility,
  },
  {
    title: "Boxing as Cardiovascular Training",
    excerpt: "Why hitting a pad will out-condition any treadmill — and how to start.",
    category: "Combat",
    date: "Apr 01, 2026",
    readTime: "6 min",
    image: classAction,
  },
];

export const galleryImages = [
  facility,
  classAction,
  equipment,
  trainer1,
  trainer2,
  trainer3,
  facility,
  classAction,
  equipment,
];
