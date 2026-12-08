
// import React from "react";
// import HeroSection from "./../../components/website/common/HeroSection";
// import {
//   FaCalendarAlt,
//   FaMapMarkerAlt,
//   FaUsers,
//   FaHeartbeat,
// } from "react-icons/fa";

// const Donationcamps = () => {
//   return (
//     <main className="bg-white">

//       {/* Reusable Hero Section */}
//       <HeroSection
//         breadcrumb="Donation Camps"
//         title="Be a Hero,"
//         highlight="Donate Blood."
//         description="Join our blood donation camps and help save lives. Find upcoming camps near you and become a part of this life-saving mission."
//         image='./images/donation-camp.png'
//       />

//       {/* Donation Camps Introduction */}
//       <section className="mx-auto max-w-7xl px-5 py-14">

//         <div className="mx-auto mb-10 max-w-2xl text-center">
//           <span className="mb-3 inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold text-red-600">
//             SAVE LIVES TOGETHER
//           </span>

//           <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
//             Find a Blood Donation Camp
//           </h2>

//           <p className="mt-3 text-sm leading-6 text-slate-500">
//             Participate in our upcoming blood donation camps.
//             Your one donation can make a meaningful difference.
//           </p>
//         </div>

//         {/* Info Cards */}
//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

//           <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
//             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
//               <FaCalendarAlt size={21} />
//             </div>
//             <h3 className="font-bold text-slate-900">
//               Upcoming Camps
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-slate-500">
//               Explore upcoming blood donation events and
//               plan your participation.
//             </p>
//           </div>

//           <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
//             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
//               <FaMapMarkerAlt size={21} />
//             </div>
//             <h3 className="font-bold text-slate-900">
//               Camp Locations
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-slate-500">
//               Find convenient donation locations near your
//               area and community.
//             </p>
//           </div>

//           <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-1">
//             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
//               <FaUsers size={21} />
//             </div>
//             <h3 className="font-bold text-slate-900">
//               Join Our Mission
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-slate-500">
//               Become a volunteer and encourage others to
//               donate blood.
//             </p>
//           </div>

//         </div>

//         {/* CTA */}
//         <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-red-700 to-rose-600 p-7 text-white sm:flex-row sm:p-9">
//           <div>
//             <h3 className="flex items-center gap-2 text-xl font-bold">
//               <FaHeartbeat />
//               Every Donor Is a Lifesaver
//             </h3>
//             <p className="mt-2 text-sm text-red-100">
//               Take the first step towards saving someone's life.
//             </p>
//           </div>

//           <button className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50">
//             Register as Donor
//           </button>
//         </div>

//       </section>
//     </main>
//   );
// };

// export default Donationcamps;





"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import HeroSection from "./../../components/website/common/HeroSection";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaHeartbeat,
  FaArrowRight,
  FaClock,
  FaCheckCircle,
  FaTint,
  FaHospital,
  FaHandHoldingHeart,
  FaUserFriends,
  FaChevronDown,
  FaPhoneAlt,
  FaRegHeart,
  FaMedkit,
  FaAward,
  FaSearch,
  FaTimes,
  FaEnvelope,
  FaUser,
  FaBuilding,
} from "react-icons/fa";

/* ================= DATA ================= */

const upcomingCamps = [
  {
    id: 1,
    title: "Community Blood Donation Camp",
    date: "20 Dec 2026",
    time: "10:00 AM - 04:00 PM",
    location: "Jabalpur, Madhya Pradesh",
    venue: "Community Health Centre",
    organizer: "BCF Foundation",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=85",
    status: "Registration Open",
  },
  {
    id: 2,
    title: "Youth Blood Donation Drive",
    date: "27 Dec 2026",
    time: "09:00 AM - 02:00 PM",
    location: "Jabalpur, Madhya Pradesh",
    venue: "Educational Campus",
    organizer: "Community Volunteers",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
    status: "Registration Open",
  },
  {
    id: 3,
    title: "Save Lives Donation Drive",
    date: "05 Jan 2027",
    time: "10:00 AM - 03:00 PM",
    location: "Jabalpur, Madhya Pradesh",
    venue: "City Medical Centre",
    organizer: "Medical Volunteers",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85",
    status: "Upcoming",
  },
];

const pastCamps = [
  {
    id: 4,
    title: "World Blood Donor Day Camp",
    date: "14 Jun 2026",
    location: "Jabalpur, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=85",
    donors: "Community Event",
  },
  {
    id: 5,
    title: "Community Blood Donation Drive",
    date: "10 May 2026",
    location: "Jabalpur, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85",
    donors: "Community Event",
  },
  {
    id: 6,
    title: "Life Saver Donation Camp",
    date: "22 Mar 2026",
    location: "Jabalpur, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
    donors: "Community Event",
  },
];

const stats = [
  {
    value: "100+",
    label: "Camps Organized",
    icon: FaCalendarAlt,
    gradient: "from-red-50 via-rose-100 to-pink-200",
    iconGradient: "from-red-500 to-rose-600",
  },
  {
    value: "5,000+",
    label: "Donors Connected",
    icon: FaUsers,
    gradient: "from-orange-50 via-amber-100 to-orange-200",
    iconGradient: "from-orange-500 to-amber-600",
  },
  {
    value: "15,000+",
    label: "Lives Impacted",
    icon: FaHeartbeat,
    gradient: "from-pink-50 via-fuchsia-100 to-pink-200",
    iconGradient: "from-pink-500 to-fuchsia-600",
  },
  {
    value: "24/7",
    label: "Commitment to Care",
    icon: FaHandHoldingHeart,
    gradient: "from-rose-50 via-red-100 to-red-200",
    iconGradient: "from-rose-600 to-red-700",
  },
];

const benefits = [
  {
    icon: FaHospital,
    title: "Expert Medical Team",
    description: "Trained healthcare professionals guide every donation.",
    gradient: "from-red-50 via-rose-100 to-pink-200",
    iconGradient: "from-red-500 to-rose-600",
  },
  {
    icon: FaMedkit,
    title: "Safe Donation",
    description: "Hygienic facilities and proper medical screening.",
    gradient: "from-orange-50 via-amber-100 to-orange-200",
    iconGradient: "from-orange-500 to-amber-600",
  },
  {
    icon: FaHeartbeat,
    title: "Save Lives",
    description: "Your voluntary donation can help patients in need.",
    gradient: "from-pink-50 via-fuchsia-100 to-pink-200",
    iconGradient: "from-pink-500 to-fuchsia-600",
  },
  {
    icon: FaUserFriends,
    title: "Community Support",
    description: "Bring your friends together for a meaningful cause.",
    gradient: "from-rose-50 via-red-100 to-red-200",
    iconGradient: "from-rose-600 to-red-700",
  },
];

const steps = [
  {
    number: "01",
    title: "Find a Camp",
    description: "Explore upcoming blood donation camps near you.",
    icon: FaMapMarkerAlt,
    gradient: "from-red-50 via-rose-100 to-pink-200",
    iconGradient: "from-red-500 to-rose-600",
  },
  {
    number: "02",
    title: "Register",
    description: "Share your details and register your interest.",
    icon: FaCalendarAlt,
    gradient: "from-orange-50 via-amber-100 to-orange-200",
    iconGradient: "from-orange-500 to-amber-600",
  },
  {
    number: "03",
    title: "Visit the Camp",
    description: "Reach your selected camp at the scheduled time.",
    icon: FaHospital,
    gradient: "from-pink-50 via-fuchsia-100 to-pink-200",
    iconGradient: "from-pink-500 to-fuchsia-600",
  },
  {
    number: "04",
    title: "Donate Blood",
    description: "Complete screening and the donation process.",
    icon: FaTint,
    gradient: "from-rose-50 via-red-100 to-red-200",
    iconGradient: "from-rose-600 to-red-700",
  },
];

const faqs = [
  {
    question: "Who can donate blood?",
    answer:
      "Eligibility depends on your age, weight, general health and medical history. The medical team will assess your eligibility before donation.",
  },
  {
    question: "Do I need to register before visiting a camp?",
    answer:
      "Registration is recommended so organizers can plan the event. Walk-in participation may depend on camp arrangements.",
  },
  {
    question: "How long does blood donation take?",
    answer:
      "The donation itself generally takes around 8 to 10 minutes. Registration, screening and recovery take additional time.",
  },
  {
    question: "Is blood donation safe?",
    answer:
      "Blood donation is generally safe when conducted by trained healthcare professionals using sterile, single-use equipment and proper procedures.",
  },
  {
    question: "What should I do before donating blood?",
    answer:
      "Eat a healthy meal, drink enough water and get adequate rest. Follow the medical team's instructions before donation.",
  },
];

/* ================= MAIN COMPONENT ================= */

export default function Donationcamps() {
  const reduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState("upcoming");
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const [selectedCamp, setSelectedCamp] = useState(null);
  const [modalType, setModalType] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    organization: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const fadeUp = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const camps = useMemo(() => {
    const data = activeTab === "upcoming" ? upcomingCamps : pastCamps;

    return data.filter(
      (camp) =>
        camp.title.toLowerCase().includes(search.toLowerCase()) ||
        camp.location.toLowerCase().includes(search.toLowerCase())
    );
  }, [activeTab, search]);

  const openRegistration = (camp) => {
    setSelectedCamp(camp);
    setModalType("registration");
    setSubmitted(false);
    setForm({
      name: "",
      phone: "",
      email: "",
      organization: "",
      message: "",
    });
  };

  const openOrganizeForm = () => {
    setSelectedCamp(null);
    setModalType("organize");
    setSubmitted(false);
    setForm({
      name: "",
      phone: "",
      email: "",
      organization: "",
      message: "",
    });
  };

  const closeModal = () => {
    setModalType("");
    setSubmitted(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    // Frontend demonstration only.
    // Connect your API here to save the registration.

    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO ================= */}

      <HeroSection
        breadcrumb="Donation Camps"
        title="Be a Hero,"
        highlight="Donate Blood."
        description="Join our blood donation camps and help save lives. Find upcoming camps near you and become a part of this life-saving mission."
      //  image='./images/donation-camp01.png'
       image='./images/donation-camp.png'
      />

      {/* ================= STATISTICS ================= */}

      <section className="relative px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-7 text-center"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
              Our Impact
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Every Camp Creates <span className="text-red-600">Hope</span>
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              Together, we are building a stronger community.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((item, index) => {
              const Icon = item.icon;

              return (
                // <motion.div
                //   key={item.label}
                //   variants={fadeUp}
                //   initial="hidden"
                //   whileInView="visible"
                //   viewport={{ once: true }}
                //   transition={{ delay: index * 0.08 }}
                //   whileHover={reduceMotion ? undefined : { y: -4 }}
                //   className={`group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-br ${item.gradient} p-4 shadow-[0_5px_20px_rgba(127,29,29,0.07)] transition-shadow hover:shadow-xl sm:p-5`}
                // >
                //   <Icon className="pointer-events-none absolute -bottom-3 -right-3 rotate-[-15deg] text-[76px] text-white/65 transition-transform duration-500 group-hover:scale-110" />

                //   <div className={`relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconGradient} text-white shadow-md`}>
                //     <Icon size={16} />
                //   </div>

                //   <h3 className="relative mt-3 text-2xl font-black text-slate-800">
                //     {item.value}
                //   </h3>

                //   <p className="relative mt-1 text-[11px] font-semibold text-slate-600 sm:text-xs">
                //     {item.label}
                //   </p>

                //   <div className="relative mt-3 h-1 w-9 rounded-full bg-gradient-to-r from-red-500 to-rose-300" />
                // </motion.div>
                <motion.div
  key={item.label}
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  transition={{ delay: index * 0.08 }}
  whileHover={reduceMotion ? undefined : { y: -4 }}
  className="group relative overflow-hidden rounded-xl border border-red-100 bg-gradient-to-br from-red-50 via-rose-50 to-red-100 p-3 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-red-100 sm:p-4"
>
  {/* Watermark Icon */}
  <Icon className="pointer-events-none absolute -bottom-2 -right-2 rotate-[-15deg] text-[65px] text-red-500/10 transition-transform duration-500 group-hover:scale-110" />

  {/* Icon Box */}
  <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 via-red-500 to-rose-500 text-white shadow-md">
    <Icon size={15} />
  </div>

  {/* Value */}
  <h3 className="relative mt-2 text-xl font-black text-red-700 sm:text-2xl">
    {item.value}
  </h3>

  {/* Label */}
  <p className="relative mt-1 text-[10px] font-semibold text-red-800/80 sm:text-xs">
    {item.label}
  </p>

  {/* Bottom Line */}
  {/* <div className="relative mt-2 h-1 w-8 rounded-full bg-gradient-to-r from-red-600 to-rose-400" /> */}
</motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CAMPS ================= */}

      <section
        id="upcoming-camps"
        className="bg-gradient-to-b from-rose-50/70 via-white to-white px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 flex flex-col items-center justify-between gap-5 md:flex-row">

            <div className="text-center md:text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
                Make Every Drop Count
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Discover Our <span className="text-red-600">Camps</span>
              </h2>

              <p className="mt-2 text-xs text-slate-500">
                Find your nearest camp and become a lifesaver.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

              <div className="flex rounded-xl border border-red-100 bg-white p-1 shadow-sm">
                {["upcoming", "past"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setSearch("");
                    }}
                    className={`rounded-lg px-4 py-2.5 text-xs font-bold capitalize transition ${
                      activeTab === tab
                        ? "bg-red-600 text-white shadow-md"
                        : "text-slate-500 hover:bg-red-50"
                    }`}
                  >
                    {tab === "upcoming" ? "Upcoming Camps" : "Past Camps"}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-white px-3 py-2.5">
                <FaSearch className="text-xs text-red-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search camps..."
                  className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 sm:w-36"
                />
              </div>

            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + search}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {camps.map((camp, index) => (
                <motion.article
                  key={camp.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  className="group overflow-hidden rounded-2xl border border-red-100/80 bg-white shadow-[0_6px_25px_rgba(127,29,29,0.06)] transition-shadow hover:shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={camp.image}
                      alt={camp.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/10" />

                    <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/95 px-3 py-1.5 text-[9px] font-bold text-red-600 shadow">
                      {activeTab === "upcoming" ? camp.status : "Completed"}
                    </span>

                    {index === 0 && activeTab === "upcoming" && (
                      <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-3 py-1.5 text-[9px] font-bold text-white">
                        <FaAward />
                        Featured
                      </span>
                    )}

                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 bg-white/20 backdrop-blur-md">
                        <FaTint size={14} />
                      </div>
                      <div>
                        <p className="text-[9px] text-white/75">ORGANIZED BY</p>
                        <p className="text-[11px] font-bold">
                          {camp.organizer || "Community Volunteers"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">

                    <h3 className="line-clamp-1 text-base font-extrabold text-slate-900 transition-colors group-hover:text-red-600">
                      {camp.title}
                    </h3>

                    <div className="mt-3 space-y-2.5">

                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
                          <FaCalendarAlt size={12} />
                        </span>
                        <div>
                          <p className="text-[9px] font-semibold text-slate-400">
                            DATE
                          </p>
                          <p className="text-[11px] font-bold text-slate-700">
                            {camp.date}
                          </p>
                        </div>
                      </div>

                      {activeTab === "upcoming" && (
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-50 to-amber-100 text-orange-600">
                            <FaClock size={12} />
                          </span>
                          <div>
                            <p className="text-[9px] font-semibold text-slate-400">
                              TIMING
                            </p>
                            <p className="text-[11px] font-bold text-slate-700">
                              {camp.time}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-50 to-fuchsia-100 text-pink-600">
                          <FaMapMarkerAlt size={12} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[9px] font-semibold text-slate-400">
                            LOCATION
                          </p>
                          <p className="truncate text-[11px] font-bold text-slate-700">
                            {camp.location}
                          </p>
                          {camp.venue && (
                            <p className="text-[10px] text-slate-400">
                              {camp.venue}
                            </p>
                          )}
                        </div>
                      </div>

                    </div>

                    <div className="my-3 border-t border-dashed border-red-100" />

                    <div className="flex items-center justify-between gap-2">
                      <span className={`flex items-center gap-1 text-[10px] font-bold ${
                        activeTab === "upcoming"
                          ? "text-emerald-600"
                          : "text-slate-500"
                      }`}>
                        <FaCheckCircle />
                        {activeTab === "upcoming" ? "Open for Registration" : camp.donors}
                      </span>

                      {activeTab === "upcoming" && (
                        <button
                          onClick={() => openRegistration(camp)}
                          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 px-3 py-2.5 text-[10px] font-bold text-white shadow-md shadow-red-100 transition hover:-translate-y-0.5 hover:shadow-lg"
                        >
                          Register Now
                          <FaArrowRight size={9} />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}

              {camps.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-red-200 bg-rose-50/50 px-5 py-12 text-center">
                  <FaSearch className="mx-auto text-3xl text-red-300" />
                  <h3 className="mt-3 font-bold text-slate-800">
                    No camps found
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Try searching with another camp name or location.
                  </p>
                  <button
                    onClick={() => setSearch("")}
                    className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* ================= WHY JOIN US ================= */}

      <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-9 lg:grid-cols-2">

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
                Why Join Our Camps
              </span>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                More Than a Donation,
                <span className="block text-red-600">
                  It's a Gift of Life.
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-500">
                Every blood donation camp brings people together for a
                meaningful purpose. We aim to create a safe, welcoming
                and organized donation experience.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  "Professional healthcare guidance",
                  "Medical screening before donation",
                  "Hygienic donation facilities",
                  "Community participation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <FaCheckCircle className="shrink-0 text-red-500" size={14} />
                    <span className="text-xs font-semibold text-slate-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative"
            >
              <div className="overflow-hidden rounded-3xl border-4 border-rose-50 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=85"
                  alt="Blood donation healthcare"
                  loading="lazy"
                  className="h-[310px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[390px]"
                />
              </div>

              <div className="absolute -bottom-4 left-3 flex items-center gap-3 rounded-xl border border-red-100 bg-white p-3 shadow-xl sm:-left-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white">
                  <FaHeartbeat size={18} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Every Drop Matters
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Be someone's hope today.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className={`group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-br ${item.gradient} p-4 shadow-[0_5px_20px_rgba(127,29,29,0.06)] transition-shadow hover:shadow-xl`}
                >
                  <Icon className="absolute -bottom-3 -right-2 rotate-[-15deg] text-[70px] text-white/65 transition-transform duration-500 group-hover:scale-110" />

                  <div className={`relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconGradient} text-white shadow-md`}>
                    <Icon size={16} />
                  </div>

                  <h3 className="relative mt-3 text-xs font-extrabold text-slate-900 sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="relative mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="bg-gradient-to-b from-rose-50/70 to-white px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
              Simple Process
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              How It <span className="text-red-600">Works</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className={`group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-br ${step.gradient} p-4 shadow-sm transition-all hover:shadow-lg`}
                >
                  <span className="absolute -right-1 -top-3 text-6xl font-black text-white/70">
                    {step.number}
                  </span>

                  <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${step.iconGradient} text-white shadow-md`}>
                    <Icon size={16} />
                  </div>

                  <h3 className="relative mt-4 text-sm font-extrabold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="relative mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
                    {step.description}
                  </p>

                  <div className="relative mt-3 h-1 w-8 rounded-full bg-white/90 transition-all group-hover:w-14" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ORGANIZE CAMP CTA ================= */}

      <section className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#f43f5e] p-6 shadow-xl shadow-red-200/60 sm:p-10">

          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[30px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[30px] border-white/10" />

          <FaTint className="pointer-events-none absolute right-8 top-7 text-[110px] text-white/[0.08]" />

          <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
                Be a Change Maker
              </span>

              <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                Want to Organize a
                <span className="block text-rose-100">
                  Blood Donation Camp?
                </span>
              </h2>

              <p className="mt-3 text-xs leading-6 text-red-50 sm:text-sm">
                Partner with us to organize a blood donation drive at your
                college, workplace or community. Together, we can make
                a bigger difference.
              </p>
            </div>

            <button
              onClick={openOrganizeForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-red-600 shadow-lg transition hover:-translate-y-1 hover:bg-red-50"
            >
              Organize a Camp
              <FaArrowRight size={12} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.85fr_1.15fr]">

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
              Have Questions?
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Frequently Asked
              <span className="block text-red-600">Questions</span>
            </h2>

            <p className="mt-3 max-w-md text-xs leading-7 text-slate-500">
              Find answers to common questions about our blood donation
              camps and donation process.
            </p>

            <a
              href="/contact"
              className="mt-6 inline-flex items-center gap-3 rounded-xl border border-red-100 bg-gradient-to-r from-rose-50 to-red-100 p-3 transition hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white">
                <FaPhoneAlt size={15} />
              </span>
              <span>
                <span className="block text-xs font-extrabold text-slate-900">
                  Need More Information?
                </span>
                <span className="mt-1 block text-[10px] font-bold text-red-600">
                  Contact Our Team →
                </span>
              </span>
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border transition-all ${
                  openFaq === index
                    ? "border-red-200 bg-gradient-to-r from-rose-50 to-white shadow-sm"
                    : "border-slate-100 bg-white hover:border-red-100"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <span className="text-xs font-bold text-slate-800 sm:text-sm">
                    {faq.question}
                  </span>

                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                    openFaq === index
                      ? "rotate-180 bg-red-600 text-white"
                      : "bg-red-50 text-red-600"
                  }`}>
                    <FaChevronDown size={10} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-xs leading-6 text-slate-500">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="bg-gradient-to-br from-rose-50 via-white to-red-50 px-5 py-14 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg">
            <FaHeartbeat size={22} />
          </div>

          <h2 className="mt-5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Be the Reason Someone
            <span className="text-red-600"> Lives Tomorrow.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-7 text-slate-500 sm:text-sm">
            Your small act of kindness can bring hope to someone in need.
            Join our blood donation mission and help save lives.
          </p>

          <a
            href="#upcoming-camps"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1"
          >
            Find a Donation Camp
            <FaArrowRight size={11} />
          </a>
        </motion.div>
      </section>

      {/* ================= REGISTRATION MODAL ================= */}

      <AnimatePresence>
        {modalType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15 }}
              className="relative my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            >

              <div className="relative overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-rose-500 p-5 text-white">
                <FaTint className="absolute -right-3 -top-4 text-7xl text-white/10" />

                <button
                  onClick={closeModal}
                  aria-label="Close"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-white/30"
                >
                  <FaTimes size={13} />
                </button>

                <div className="relative">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-100">
                    {modalType === "registration" ? "Join Our Mission" : "Partner With Us"}
                  </span>

                  <h3 className="mt-2 text-xl font-extrabold">
                    {modalType === "registration"
                      ? "Donor Registration"
                      : "Organize a Camp"}
                  </h3>

                  {selectedCamp && (
                    <p className="mt-1 text-xs text-red-100">
                      {selectedCamp.title}
                    </p>
                  )}

                  <p className="mt-1 text-[10px] text-red-100">
                    Fill in your details below.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="px-6 py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <FaCheckCircle size={28} />
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                    Thank You!
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Your {modalType === "registration" ? "registration interest" : "camp enquiry"} has been captured in this demo. Connect your backend API to submit it officially.
                  </p>

                  <button
                    onClick={closeModal}
                    className="mt-6 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3 text-xs font-bold text-white"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      Full Name *
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 focus-within:border-red-400">
                      <FaUser className="text-xs text-red-500" />
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full py-3 text-xs outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        Mobile Number *
                      </label>
                      <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-400">
                        <FaPhoneAlt className="text-xs text-red-500" />
                        <input
                          required
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          pattern="[6-9][0-9]{9}"
                          maxLength={10}
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="10 digit number"
                          className="w-full py-3 text-xs outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        Email
                      </label>
                      <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-red-400">
                        <FaEnvelope className="text-xs text-red-500" />
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Email address"
                          className="w-full py-3 text-xs outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {modalType === "organize" && (
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        Organization Name
                      </label>
                      <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 focus-within:border-red-400">
                        <FaBuilding className="text-xs text-red-500" />
                        <input
                          name="organization"
                          value={form.organization}
                          onChange={handleChange}
                          placeholder="College / Company / NGO"
                          className="w-full py-3 text-xs outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      {modalType === "registration" ? "Message (Optional)" : "Camp Details"}
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder={
                        modalType === "registration"
                          ? "Any additional information..."
                          : "Tell us about your proposed camp..."
                      }
                      className="w-full resize-none rounded-xl border border-slate-200 p-3 text-xs outline-none transition focus:border-red-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    {modalType === "registration"
                      ? "Submit Registration"
                      : "Submit Enquiry"}
                    <FaArrowRight size={11} />
                  </button>

                  <p className="text-center text-[10px] text-slate-400">
                    Your information will be handled by the camp organizing team.
                  </p>

                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

