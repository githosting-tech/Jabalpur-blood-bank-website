"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Heart,
  Droplet,
  ShieldCheck,
  Users,
  Target,
  Eye,
  ArrowRight,
  CheckCircle2,
  Microscope,
  Clock3,
  Activity,
  Award,
  Building2,
  HeartHandshake,
  FlaskConical,
  Phone,
  BadgeCheck,
  HandHeart,
  CalendarDays,
  Sparkles,
  Stethoscope,
  Truck,
} from "lucide-react";

import HeroSection from "../../components/website/common/HeroSection";

/* =========================================
   DATA
========================================= */

const stats = [
  { value: "10K+", label: "Registered Donors", icon: Users },
  { value: "5K+", label: "Blood Donations", icon: Droplet },
  { value: "50+", label: "Donation Camps", icon: HeartHandshake },
  { value: "24/7", label: "Patient Support", icon: Clock3 },
];

const facilities = [
  {
    icon: FlaskConical,
    title: "Advanced Testing Lab",
    desc: "Modern laboratory facilities for essential blood screening and quality checks.",
    image: "/images/blood-test01.png",
  },
  {
    icon: ShieldCheck,
    title: "Safe Blood Storage",
    desc: "Properly monitored storage systems to maintain blood quality and safety.",
    image: "/images/blogs/emergency-blood.jpg",
  },
  {
    icon: Microscope,
    title: "Blood Component Services",
    desc: "Blood component preparation according to clinical requirements.",
    image: "/images/facility-testing.jpg",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    desc: "Careful screening and quality-focused blood handling.",
  },
  {
    icon: Heart,
    title: "Patient Focused",
    desc: "Dedicated to supporting patients and their families.",
  },
  {
    icon: Users,
    title: "Voluntary Donors",
    desc: "Building a community of compassionate blood donors.",
  },
  {
    icon: Clock3,
    title: "Timely Support",
    desc: "Committed to dependable and timely blood services.",
  },
  {
    icon: Microscope,
    title: "Quality Testing",
    desc: "Following appropriate testing and safety procedures.",
  },
  {
    icon: HeartHandshake,
    title: "Community Care",
    desc: "Promoting awareness and encouraging blood donation.",
  },
];

const activities = [
  {
    title: "Blood Donation Camps",
    category: "Community Service",
    image: "/images/donation-camp01.png",
  },
  {
    title: "Donor Awareness",
    category: "Awareness Programs",
    image: "/images/donor-reg.png",
  },
  {
    title: "Community Initiatives",
    category: "Social Responsibility",
     image: "/images/blood-donor-hero.jpg",
  },
];

const team = [
  {
    name: "Medical Director",
    role: "Medical Leadership",
    image: "/images/team-1.jpg",
  },
  {
    name: "Blood Bank Officer",
    role: "Blood Bank Operations",
    image: "/images/team-2.jpg",
  },
  {
    name: "Laboratory Team",
    role: "Testing & Quality",
    image: "/images/donation-camp.jpg",
  },
];

const achievements = [
  {
    number: "01",
    title: "Quality & Safety",
    desc: "Committed to maintaining proper blood collection, screening and storage practices.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Community Engagement",
    desc: "Encouraging voluntary blood donation through community participation.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Healthcare Collaboration",
    desc: "Working towards reliable blood services and patient support.",
    icon: Building2,
  },
];

/* =========================================
   ANIMATION VARIANTS
========================================= */

const reveal = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 25,
    rotateX: 5,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
  },
};

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
}) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-9 max-w-2xl text-center"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-gradient-to-r from-red-50 to-rose-100 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-red-600">
        <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
        {eyebrow}
      </span>

      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-red-600 to-rose-400 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>

      {description && (
        <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-slate-500 sm:text-sm">
          {description}
        </p>
      )}
    </motion.div>
  );
}

/* =========================================
   REUSABLE COMPACT CARD
========================================= */

function CompactCard({ children, index = 0, className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={cardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              rotateX: 2,
              rotateY: 2,
              scale: 1.015,
            }
      }
      className={`group relative overflow-hidden rounded-2xl border border-red-100 bg-gradient-to-br from-white via-rose-50 to-red-100/80 shadow-sm shadow-red-100/40 transition-shadow duration-300 hover:shadow-xl hover:shadow-red-200/50 [transform-style:preserve-3d] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   ABOUT PAGE
========================================= */

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* =====================================
          01. HERO BANNER
      ===================================== */}

      <HeroSection
        breadcrumb="About Us"
        title="Every Drop Has"
        highlight="The Power to Save Lives."
        description="We are dedicated to providing safe and reliable blood services, connecting donors with patients and bringing hope to those who need it most."
        image="/images/heropage.png"
      />

      {/* =====================================
          02. WHO WE ARE
      ===================================== */}

      <section className="relative px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2">

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -35 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-red-100 shadow-xl shadow-red-100/40">
              <Image
                src="/images/heropage.png"
                alt="Blood donation services"
                width={700}
                height={550}
                priority
                className="h-[290px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[380px]"
              />
            </div>

            <div className="absolute -bottom-4 right-3 flex items-center gap-3 rounded-2xl border border-red-100 bg-gradient-to-r from-white to-rose-50 p-3 shadow-xl sm:right-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-400 text-white">
                <Heart size={21} fill="currentColor" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  Give Blood
                </p>
                <p className="text-[10px] text-slate-500">
                  Give Someone Hope
                </p>
              </div>
            </div>

            <div className="absolute left-3 top-3 rounded-xl border border-white/70 bg-white/90 px-3 py-2 text-[10px] font-bold text-red-600 shadow-lg backdrop-blur">
              <BadgeCheck size={14} className="mr-1 inline" />
              Care That Matters
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-red-600">
              Who We Are
            </span>

            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Making Every Drop
              <span className="block bg-gradient-to-r from-red-600 to-rose-400 bg-clip-text text-transparent">
                Count.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Our blood bank is committed to helping patients by
              maintaining a safe and dependable blood supply. We work
              with voluntary donors, hospitals and healthcare
              professionals to make blood available when it is needed.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              We believe that blood donation is one of the simplest
              ways to make a meaningful difference in someone's life.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3">
              {[
                "Safe Blood Collection",
                "Quality Testing",
                "Donor Support",
                "Patient Assistance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-red-600" />
                  <span className="text-[11px] font-semibold text-slate-700 sm:text-xs">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* =====================================
          03. STATISTICS
      ===================================== */}


<section className="bg-white px-5 py-8 sm:px-8 lg:py-10">
  <div className="mx-auto max-w-7xl">

    <div className="mb-5 text-center">
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-500">
        Our Impact
      </span>

      <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
        Together, We Make a Difference
      </h2>

      <p className="mt-1 text-xs text-slate-500">
        Every contribution makes a life-changing difference.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;

        const gradients = [
          "from-rose-100 via-pink-50 to-red-50",
          "from-red-100 via-rose-50 to-orange-50",
          "from-pink-100 via-rose-50 to-fuchsia-50",
          "from-orange-100 via-rose-50 to-pink-50",
        ];

        const iconColors = [
          "text-rose-600",
          "text-red-500",
          "text-pink-600",
          "text-orange-600",
        ];

        return (
          <motion.div
            key={item.label}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            className={`group relative isolate overflow-hidden rounded-xl border border-rose-100/80 bg-gradient-to-br ${gradients[index % gradients.length]} p-3 shadow-sm shadow-rose-100/40 transition-all duration-300 hover:shadow-md sm:p-3.5`}
          >
            {/* Watermark */}
            <Icon
              size={72}
              strokeWidth={1.1}
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 rotate-[-12deg] text-rose-500/[0.10] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-110"
            />

            {/* Icon */}
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg border border-white/80 bg-white/75 shadow-sm ${iconColors[index % iconColors.length]}`}>
              <Icon size={16} strokeWidth={2} />
            </div>

            {/* Value */}
            <h3 className="mt-2.5 text-2xl font-black leading-none tracking-tight text-slate-800 sm:text-3xl">
              {item.value}
            </h3>

            {/* Label */}
            <p className="mt-1.5 text-[10px] font-semibold text-slate-600 sm:text-xs">
              {item.label}
            </p>
          </motion.div>
        );
      })}
    </div>

  </div>
</section>

     

      {/* =====================================
          04. MISSION & VISION
      ===================================== */}

      <section className="bg-gradient-to-b from-rose-50/70 to-white px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Purpose"
            title="Driven By"
            highlight="Humanity"
            description="Our purpose is simple — to make safe blood services accessible and bring hope to every patient."
          />

          <div className="grid gap-4 md:grid-cols-2">

            {[
              {
                icon: Target,
                title: "Our Mission",
                desc: "To provide safe, quality and timely blood services while encouraging voluntary blood donation and supporting patients in need.",
                tag: "What We Do",
              },
              {
                icon: Eye,
                title: "Our Vision",
                desc: "To build a community where safe blood is accessible to everyone and no patient suffers due to a shortage of blood.",
                tag: "Where We Aim",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <CompactCard key={item.title} index={index} className="p-5 sm:p-6">

                  <div className="absolute -right-7 -top-7 h-28 w-28 rounded-full bg-red-200/30 blur-2xl transition-transform duration-700 group-hover:scale-150" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-400 text-white shadow-lg shadow-red-200 transition-transform duration-500 group-hover:rotate-6">
                      <Icon size={22} />
                    </div>

                    <span className="rounded-full border border-red-200 bg-white/70 px-3 py-1 text-[10px] font-bold text-red-600">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="relative mt-5 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="relative mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    {item.desc}
                  </p>

                </CompactCard>
              );
            })}

          </div>
        </div>
      </section>

      {/* =====================================
          05. OUR FACILITIES
      ===================================== */}

      <section className="px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Infrastructure"
            title="Facilities &"
            highlight="Services"
            description="Supporting safe and dependable blood services through proper infrastructure and quality-focused processes."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {facilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <CompactCard key={item.title} index={index} className="p-2">

                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={500}
                      height={300}
                      className="h-36 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-40"
                    />

                    <div className="absolute bottom-2 left-2 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-rose-400 text-white shadow-lg">
                      <Icon size={19} />
                    </div>
                  </div>

                  <div className="p-3">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-[11px] leading-5 text-slate-500 sm:text-xs">
                      {item.desc}
                    </p>
                  </div>

                </CompactCard>
              );
            })}

          </div>
        </div>
      </section>

      {/* =====================================
          06. WHY CHOOSE US
      ===================================== */}

      <section className="bg-gradient-to-b from-slate-50 to-rose-50/50 px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Why Choose Us"
            title="Care You Can"
            highlight="Trust"
            description="We believe every patient deserves care, safety and dependable blood services."
          />

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">

            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <CompactCard key={item.title} index={index} className="p-4 sm:p-5">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-400 text-white shadow-md shadow-red-200 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-3 text-sm font-extrabold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-slate-500 sm:text-xs sm:leading-6">
                    {item.desc}
                  </p>

                </CompactCard>
              );
            })}

          </div>
        </div>
      </section>

      {/* =====================================
          07. OUR ACTIVITIES
      ===================================== */}

      <section className="px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-red-600">
                Beyond Blood Donation
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Our Activities
              </h2>

              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Creating awareness and building a healthier community.
              </p>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-bold text-red-600 transition hover:gap-3"
            >
              View Gallery <ArrowRight size={16} />
            </Link>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {activities.map((item, index) => (
              <CompactCard
                key={item.title}
                index={index}
                className="border-0 bg-gradient-to-br from-white via-rose-50 to-red-100 p-2"
              >

                <div className="relative overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={500}
                    height={350}
                    className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-48"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-4">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-red-200">
                      {item.category}
                    </span>

                    <h3 className="mt-1 text-base font-extrabold text-white">
                      {item.title}
                    </h3>
                  </div>

                </div>

              </CompactCard>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          08. OUR TEAM
      ===================================== */}

      <section className="bg-gradient-to-b from-rose-50/70 to-white px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="The People Behind Our Care"
            title="Meet Our"
            highlight="Team"
            description="Dedicated professionals working together to support safe blood services."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {team.map((person, index) => (
              <CompactCard key={person.name} index={index} className="p-2">

                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={450}
                    height={350}
                    className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-3">
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {person.name}
                  </h3>

                  <p className="mt-1 text-[11px] font-semibold text-red-600">
                    {person.role}
                  </p>
                </div>

              </CompactCard>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          09. ACHIEVEMENTS
      ===================================== */}

      <section className="px-5 py-12 sm:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Journey"
            title="Commitment &"
            highlight="Milestones"
            description="Our journey is guided by the responsibility to serve patients and support the community."
          />

          <div className="mx-auto grid max-w-4xl gap-3 md:grid-cols-3">

            {achievements.map((item, index) => {
              const Icon = item.icon;

              return (
                <CompactCard key={item.number} index={index} className="p-4 sm:p-5">

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-red-100">
                      {item.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-400 text-white shadow-md">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="mt-4 text-sm font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs">
                    {item.desc}
                  </p>

                </CompactCard>
              );
            })}

          </div>
        </div>
      </section>

      {/* =====================================
          10. BECOME A DONOR CTA
      ===================================== */}


<section className="px-5 pb-10 sm:px-8 lg:pb-14">
  <motion.div
    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45 }}
    className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-500 px-5 py-5 shadow-md shadow-red-200/40 sm:px-7 sm:py-6"
  >
    <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full border-[18px] border-white/[0.08]" />

    <div className="relative flex items-center justify-between gap-4">

      {/* Content */}
      <div className="max-w-xl">

        <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-red-100">
          <Heart size={11} fill="currentColor" />
          Be a Life Saver
        </span>

        <h2 className="mt-1.5 text-xl font-extrabold leading-tight text-white sm:text-2xl">
         One Donation. <span className="text-red-100">Three Lives Saved.</span>
        </h2>

        <p className="mt-1.5 max-w-md text-[11px] leading-5 text-red-50 sm:text-xs">
          Your kindness can give someone another chance at life. Become a voluntary blood donor today.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/donate-blood"
            className="group inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-[10px] font-extrabold text-red-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-red-50"
          >
            Become a Donor
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/40 px-3.5 py-2 text-[10px] font-bold text-white transition hover:bg-white/15"
          >
            Contact Us
            <Phone size={11} />
          </Link>
        </div>
      </div>

      {/* Small Animated Heartbeat SVG */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden w-36 shrink-0 sm:block lg:w-44"
      >
        <svg viewBox="0 0 200 100" fill="none" className="w-full">
          <circle cx="100" cy="50" r="38" fill="white" fillOpacity="0.08" />
          <motion.path
            d="M3 52 H52 L64 52 L75 30 L88 72 L101 16 L115 65 L126 52 H197"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.1 }}
            animate={reduceMotion ? { pathLength: 1 } : { pathLength: [0.1, 1] }}
            transition={{ duration: 2, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M100 56 C100 56 84 46 84 37 C84 27 96 25 100 35 C104 25 116 27 116 37 C116 46 100 56 100 56Z"
            fill="white"
            animate={reduceMotion ? undefined : { scale: [1, 1.12, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ transformOrigin: "100px 40px" }}
          />
        </svg>
      </motion.div>

    </div>
  </motion.div>
</section>

    </main>
  );
}

