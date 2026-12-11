
// "use client";

// import React, { useState } from "react";
// import HeroSection from "./../../components/website/common/HeroSection";
// import {
//   FaUser,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaTint,
//   FaMapMarkerAlt,
//   FaCalendarAlt,
//   FaHeartbeat,
//   FaCheckCircle,
// } from "react-icons/fa";

// const DonorRegistration = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     gender: "",
//     dob: "",
//     bloodGroup: "",
//     phone: "",
//     email: "",
//     city: "",
//     address: "",
//     weight: "",
//     lastDonation: "",
//     healthCondition: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Donor Registration:", formData);
//     alert("Registration form submitted successfully!");
//   };

//   const inputClass =
//     "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100";

//   return (
//     <main className="bg-slate-50">

//       <HeroSection
//         breadcrumb="Donor Registration"
//         title="Become a Blood Donor,"
//         highlight="Become a Lifesaver."
//         description="Register as a blood donor and help us connect with people who need life-saving blood. Your one step can save someone's life."
//         icon={FaTint}
//       />

//       <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">

//         <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

//           {/* Registration Form */}
//           <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">

//             <div className="mb-7 border-b border-slate-100 pb-5">
//               <span className="text-xs font-bold uppercase tracking-wider text-red-600">
//                 Donor Information
//               </span>
//               <h2 className="mt-2 text-2xl font-bold text-slate-900">
//                 Donor Registration Form
//               </h2>
//               <p className="mt-2 text-sm text-slate-500">
//                 Please fill in your details to register as a blood donor.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-7">

//               {/* Personal Details */}
//               <div>
//                 <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
//                   <FaUser className="text-red-600" />
//                   Personal Details
//                 </h3>

//                 <div className="grid gap-4 sm:grid-cols-2">

//                   <div className="sm:col-span-2">
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Full Name *
//                     </label>
//                     <input
//                       required
//                       name="fullName"
//                       value={formData.fullName}
//                       onChange={handleChange}
//                       placeholder="Enter your full name"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Gender *
//                     </label>
//                     <select
//                       required
//                       name="gender"
//                       value={formData.gender}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="">Select Gender</option>
//                       <option value="Male">Male</option>
//                       <option value="Female">Female</option>
//                       <option value="Other">Other</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Date of Birth *
//                     </label>
//                     <input
//                       required
//                       type="date"
//                       name="dob"
//                       value={formData.dob}
//                       onChange={handleChange}
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Blood Group *
//                     </label>
//                     <select
//                       required
//                       name="bloodGroup"
//                       value={formData.bloodGroup}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="">Select Blood Group</option>
//                       {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
//                         (group) => (
//                           <option key={group} value={group}>
//                             {group}
//                           </option>
//                         )
//                       )}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Weight (kg) *
//                     </label>
//                     <input
//                       required
//                       type="number"
//                       min="1"
//                       name="weight"
//                       value={formData.weight}
//                       onChange={handleChange}
//                       placeholder="Enter weight"
//                       className={inputClass}
//                     />
//                   </div>

//                 </div>
//               </div>

//               {/* Contact Details */}
//               <div>
//                 <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
//                   <FaPhoneAlt className="text-red-600" />
//                   Contact Information
//                 </h3>

//                 <div className="grid gap-4 sm:grid-cols-2">

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Mobile Number *
//                     </label>
//                     <input
//                       required
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Enter mobile number"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Email Address
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="Enter email address"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       City *
//                     </label>
//                     <input
//                       required
//                       name="city"
//                       value={formData.city}
//                       onChange={handleChange}
//                       placeholder="Enter your city"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Last Blood Donation
//                     </label>
//                     <input
//                       type="date"
//                       name="lastDonation"
//                       value={formData.lastDonation}
//                       onChange={handleChange}
//                       className={inputClass}
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="mb-2 block text-xs font-semibold text-slate-600">
//                       Full Address *
//                     </label>
//                     <textarea
//                       required
//                       rows="3"
//                       name="address"
//                       value={formData.address}
//                       onChange={handleChange}
//                       placeholder="Enter your complete address"
//                       className={inputClass}
//                     />
//                   </div>

//                 </div>
//               </div>

//               {/* Health Information */}
//               <div>
//                 <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
//                   <FaHeartbeat className="text-red-600" />
//                   Health Information
//                 </h3>

//                 <label className="mb-2 block text-xs font-semibold text-slate-600">
//                   Do you have any existing health condition?
//                 </label>

//                 <textarea
//                   rows="3"
//                   name="healthCondition"
//                   value={formData.healthCondition}
//                   onChange={handleChange}
//                   placeholder="Mention any relevant health condition (if applicable)"
//                   className={inputClass}
//                 />

//                 <p className="mt-2 text-xs text-slate-400">
//                   Final donor eligibility will be assessed by qualified
//                   medical staff before donation.
//                 </p>
//               </div>

//               {/* Declaration */}
//               <label className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-xs leading-6 text-slate-600">
//                 <input
//                   required
//                   type="checkbox"
//                   className="mt-1 accent-red-600"
//                 />
//                 <span>
//                   I confirm that the information provided is accurate and
//                   agree to be contacted regarding blood donation.
//                 </span>
//               </label>

//               {/* Submit */}
//               <button
//                 type="submit"
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-xl"
//               >
//                 <FaCheckCircle />
//                 Register as Blood Donor
//               </button>

//             </form>
//           </div>

//           {/* Right Information Panel */}
//           <aside className="space-y-5">

//             <div className="rounded-2xl bg-gradient-to-br from-red-800 to-rose-600 p-6 text-white shadow-lg">
//               <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
//                 <FaTint size={25} />
//               </div>

//               <h3 className="text-xl font-bold">
//                 Your Blood Can Save Lives
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-red-100">
//                 A single blood donation can help multiple patients in need.
//                 Become a part of this life-saving mission.
//               </p>
//             </div>

//             <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
//               <h3 className="mb-4 font-bold text-slate-900">
//                 Registration Benefits
//               </h3>

//               {[
//                 "Get notified about donation camps",
//                 "Receive blood donation requests",
//                 "Connect with patients in need",
//                 "Become part of our donor community",
//               ].map((item, index) => (
//                 <div key={index} className="mb-4 flex items-start gap-3">
//                   <FaCheckCircle className="mt-0.5 shrink-0 text-red-500" />
//                   <p className="text-sm text-slate-600">{item}</p>
//                 </div>
//               ))}
//             </div>

//             <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
//               <div className="flex items-center gap-3">
//                 <FaMapMarkerAlt className="text-red-600" />
//                 <h3 className="font-bold text-slate-800">
//                   Need Help?
//                 </h3>
//               </div>
//               <p className="mt-3 text-sm leading-6 text-slate-600">
//                 Contact our blood bank team for registration assistance
//                 and donation-related queries.
//               </p>
//             </div>

//           </aside>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default DonorRegistration;



// "use client";

// import React, { useMemo, useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import HeroSection from "./../../components/website/common/HeroSection";

// import {
//   FaUser,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaTint,
//   FaMapMarkerAlt,
//   FaCalendarAlt,
//   FaHeartbeat,
//   FaCheckCircle,
//   FaArrowRight,
//   FaArrowLeft,
//   FaShieldAlt,
//   FaWeight,
//   FaBirthdayCake,
//   FaHandHoldingHeart,
//   FaHospital,
//   FaIdCard,
//   FaClock,
//   FaHeart,
//   FaCheck,
//   FaMobileAlt,
//   FaClipboardCheck,
//   FaExclamationCircle,
//   FaStethoscope,
// } from "react-icons/fa";
// import { FaUsers } from "react-icons/fa6";

// const bloodGroups = [
//   { name: "A+", color: "from-red-500 to-rose-600" },
//   { name: "A-", color: "from-orange-500 to-red-500" },
//   { name: "B+", color: "from-rose-500 to-pink-600" },
//   { name: "B-", color: "from-pink-500 to-rose-600" },
//   { name: "AB+", color: "from-red-600 to-orange-500" },
//   { name: "AB-", color: "from-rose-600 to-red-700" },
//   { name: "O+", color: "from-red-500 to-red-700" },
//   { name: "O-", color: "from-orange-500 to-rose-600" },
// ];

// const initialData = {
//   fullName: "",
//   gender: "",
//   dob: "",
//   bloodGroup: "",
//   weight: "",
//   phone: "",
//   email: "",
//   city: "",
//   district: "",
//   address: "",
//   lastDonation: "",
//   healthCondition: "",
//   medication: "",
//   consent: false,
// };

// const steps = [
//   {
//     title: "Personal Details",
//     subtitle: "Let's get to know you",
//     icon: FaUser,
//   },
//   {
//     title: "Contact Details",
//     subtitle: "How can we reach you?",
//     icon: FaPhoneAlt,
//   },
//   {
//     title: "Health & Review",
//     subtitle: "A few final details",
//     icon: FaHeartbeat,
//   },
// ];

// const DonorRegistration = () => {
//   const reduceMotion = useReducedMotion();

//   const [step, setStep] = useState(0);
//   const [formData, setFormData] = useState(initialData);
//   const [errors, setErrors] = useState({});
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const animation = {
//     initial: reduceMotion ? false : { opacity: 0, x: 35 },
//     animate: { opacity: 1, x: 0 },
//     exit: reduceMotion ? {} : { opacity: 0, x: -35 },
//     transition: { duration: reduceMotion ? 0 : 0.35 },
//   };

//   const age = useMemo(() => {
//     if (!formData.dob) return "";

//     const birth = new Date(formData.dob + "T00:00:00");
//     const today = new Date();

//     if (Number.isNaN(birth.getTime()) || birth > today) return "";

//     let years = today.getFullYear() - birth.getFullYear();

//     const birthdayPending =
//       today.getMonth() < birth.getMonth() ||
//       (today.getMonth() === birth.getMonth() &&
//         today.getDate() < birth.getDate());

//     if (birthdayPending) years--;

//     return years;
//   }, [formData.dob]);

//   const inputClass = (name) =>
//     `w-full rounded-xl border ${
//       errors[name] ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"
//     } px-4 py-3.5 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100`;

//   const updateField = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const selectBloodGroup = (group) => {
//     setFormData((prev) => ({
//       ...prev,
//       bloodGroup: group,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       bloodGroup: "",
//     }));
//   };

//   const validateStep = () => {
//     const newErrors = {};

//     if (step === 0) {
//       if (!formData.fullName.trim()) {
//         newErrors.fullName = "Please enter your full name.";
//       }

//       if (!formData.gender) {
//         newErrors.gender = "Please select your gender.";
//       }

//       if (!formData.dob) {
//         newErrors.dob = "Date of birth is required.";
//       } else if (age === "" || age < 18 || age > 65) {
//         newErrors.dob = "Registration requires an age between 18 and 65. Final eligibility is assessed medically.";
//       }

//       if (!formData.bloodGroup) {
//         newErrors.bloodGroup = "Please select your blood group.";
//       }

//       if (!formData.weight || Number(formData.weight) <= 0) {
//         newErrors.weight = "Please enter a valid weight.";
//       }
//     }

//     if (step === 1) {
//       if (!/^[6-9]\d{9}$/.test(formData.phone)) {
//         newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
//       }

//       if (
//         formData.email &&
//         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
//       ) {
//         newErrors.email = "Enter a valid email address.";
//       }

//       if (!formData.city.trim()) {
//         newErrors.city = "Please enter your city.";
//       }

//       if (!formData.address.trim()) {
//         newErrors.address = "Please enter your complete address.";
//       }

//       if (formData.lastDonation) {
//         const donationDate = new Date(
//           formData.lastDonation + "T00:00:00"
//         );

//         if (Number.isNaN(donationDate.getTime()) || donationDate > new Date()) {
//           newErrors.lastDonation = "Please enter a valid past donation date.";
//         }
//       }
//     }

//     if (step === 2) {
//       if (!formData.consent) {
//         newErrors.consent = "Please accept the declaration to continue.";
//       }
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleNext = () => {
//     if (!validateStep()) return;

//     setStep((prev) => Math.min(prev + 1, 2));

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   const handlePrevious = () => {
//     setErrors({});
//     setStep((prev) => Math.max(prev - 1, 0));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateStep()) return;

//     setLoading(true);

//     try {
//       // Connect your registration API here.
//       // Example:
//       // const response = await fetch("/api/donors/register", {
//       //   method: "POST",
//       //   headers: { "Content-Type": "application/json" },
//       //   body: JSON.stringify(formData),
//       // });
//       //
//       // if (!response.ok) throw new Error("Registration failed");

//       console.log("Donor Registration:", {
//         ...formData,
//         age,
//       });

//       setSubmitted(true);
//     } catch (error) {
//       setErrors({
//         submit: "Something went wrong. Please try again.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const ErrorMessage = ({ name }) =>
//     errors[name] ? (
//       <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
//         <FaExclamationCircle />
//         {errors[name]}
//       </p>
//     ) : null;

//   const Field = ({ label, name, icon: Icon, children, required = false }) => (
//     <div>
//       <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
//         {Icon && <Icon className="text-red-500" />}
//         {label}
//         {required && <span className="text-red-600">*</span>}
//       </label>
//       {children}
//       <ErrorMessage name={name} />
//     </div>
//   );

//   const renderReview = (label, value, icon) => (
//     <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3">
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
//         {React.createElement(icon)}
//       </div>
//       <div className="min-w-0">
//         <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//           {label}
//         </p>
//         <p className="mt-1 break-words text-sm font-semibold text-slate-800">
//           {value || "Not provided"}
//         </p>
//       </div>
//     </div>
//   );

//   if (submitted) {
//     return (
//       <main className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-red-50">
//         <HeroSection
//           breadcrumb="Donor Registration"
//           title="Thank You for"
//           highlight="Choosing to Save Lives."
//           description="Your willingness to donate blood can make a meaningful difference."
//           icon={FaTint}
//         />

//         <section className="px-5 py-16">
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 35, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             className="mx-auto max-w-xl rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/50 sm:p-12"
//           >
//             <motion.div
//               initial={reduceMotion ? false : { scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ type: "spring", delay: 0.2 }}
//               className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-700 text-4xl text-white shadow-xl shadow-red-200"
//             >
//               <FaCheckCircle />
//             </motion.div>

//             <h2 className="mt-7 text-3xl font-black text-slate-900">
//               Registration Submitted!
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-slate-500">
//               Thank you, {formData.fullName}. Your donor registration
//               information has been captured in this demo. Connect the
//               registration API to save it permanently.
//             </p>

//             <div className="mt-7 rounded-2xl bg-red-50 p-5">
//               <p className="text-xs font-bold uppercase tracking-widest text-red-500">
//                 Selected Blood Group
//               </p>
//               <p className="mt-2 text-4xl font-black text-red-700">
//                 {formData.bloodGroup}
//               </p>
//             </div>

//             <button
//               onClick={() => {
//                 setFormData(initialData);
//                 setErrors({});
//                 setStep(0);
//                 setSubmitted(false);
//               }}
//               className="mt-7 w-full rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1"
//             >
//               Register Another Donor
//             </button>
//           </motion.div>
//         </section>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#fffafa]">
//       <HeroSection
//         breadcrumb="Donor Registration"
//         title="Become a Blood Donor,"
//         highlight="Become a Lifesaver."
//         description="Register as a blood donor and help us connect with people who need life-saving blood. Your one step can save someone's life."
//         icon={FaTint}
//         image='./images/donor-reg.png'
//         // image='./images/donation-camp01.png'
//       />

//       {/* Background Decoration */}
//       <section className="relative px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
//         <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-rose-100/60 blur-3xl" />
//         <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-red-100/50 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">

//             {/* Main Form */}
//             <div className="overflow-hidden rounded-3xl border border-red-100/80 bg-white shadow-[0_20px_70px_-25px_rgba(190,24,40,0.17)]">

//               {/* Form Header */}
//               <div className="relative overflow-hidden bg-gradient-to-r from-[#991b1b] via-[#c81e35] to-[#f43f5e] px-6 py-7 text-white sm:px-9">
//                 <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
//                 <div className="pointer-events-none absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

//                 <div className="relative flex items-center justify-between gap-4">
//                   <div>
//                     <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]">
//                       <FaHeart /> Save Lives
//                     </span>

//                     <h2 className="mt-4 text-2xl font-black sm:text-3xl">
//                       Donor Registration
//                     </h2>

//                     <p className="mt-2 text-xs text-red-100 sm:text-sm">
//                       Complete all three steps to register.
//                     </p>
//                   </div>

//                   <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl sm:flex">
//                     <FaTint />
//                   </div>
//                 </div>
//               </div>

//               {/* Progress */}
//               <div className="px-5 pt-7 sm:px-9">
//                 <div className="mb-5 flex items-center justify-between">
//                   <span className="text-xs font-bold text-slate-500">
//                     REGISTRATION PROGRESS
//                   </span>
//                   <span className="text-xs font-black text-red-600">
//                     {Math.round(((step + 1) / 3) * 100)}% Completed
//                   </span>
//                 </div>

//                 <div className="relative mb-7">
//                   <div className="absolute left-0 right-0 top-5 h-1.5 rounded-full bg-slate-100" />

//                   <motion.div
//                     initial={false}
//                     animate={{ width: `${(step / 2) * 100}%` }}
//                     transition={{ duration: 0.5 }}
//                     className="absolute left-0 top-5 h-1.5 rounded-full bg-gradient-to-r from-red-700 to-rose-500"
//                   />

//                   <div className="relative grid grid-cols-3">
//                     {steps.map((item, index) => {
//                       const Icon = item.icon;
//                       const active = step === index;
//                       const completed = step > index;

//                       return (
//                         <div
//                           key={item.title}
//                           className="flex flex-col items-center text-center"
//                         >
//                           <motion.div
//                             animate={{
//                               scale: active ? 1.12 : 1,
//                             }}
//                             className={`z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 transition-colors duration-300 ${
//                               completed
//                                 ? "border-red-600 bg-red-600 text-white"
//                                 : active
//                                 ? "border-red-600 bg-white text-red-600 shadow-lg shadow-red-100"
//                                 : "border-slate-200 bg-white text-slate-400"
//                             }`}
//                           >
//                             {completed ? <FaCheck /> : <Icon />}
//                           </motion.div>

//                           <p
//                             className={`mt-3 text-[10px] font-black sm:text-xs ${
//                               active || completed
//                                 ? "text-red-700"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             {item.title}
//                           </p>

//                           <p className="mt-1 hidden text-[10px] text-slate-400 sm:block">
//                             {item.subtitle}
//                           </p>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>

//               {/* Form Content */}
//               <form onSubmit={handleSubmit}>
//                 <div className="min-h-[440px] px-5 pb-6 sm:px-9 sm:pb-9">
//                   <AnimatePresence mode="wait">
//                     <motion.div
//                       key={step}
//                       {...animation}
//                     >
//                       {/* STEP 1 */}
//                       {step === 0 && (
//                         <div>
//                           <div className="mb-6">
//                             <h3 className="text-xl font-black text-slate-900">
//                               Personal Information
//                             </h3>
//                             <p className="mt-1 text-xs text-slate-500">
//                               Please provide your basic personal details.
//                             </p>
//                           </div>

//                           <div className="grid gap-5 sm:grid-cols-2">
//                             <div className="sm:col-span-2">
//                               <Field
//                                 label="Full Name"
//                                 name="fullName"
//                                 icon={FaUser}
//                                 required
//                               >
//                                 <input
//                                   name="fullName"
//                                   value={formData.fullName}
//                                   onChange={updateField}
//                                   placeholder="Enter your full name"
//                                   className={inputClass("fullName")}
//                                   maxLength={100}
//                                 />
//                               </Field>
//                             </div>

//                             <Field
//                               label="Gender"
//                               name="gender"
//                               icon={FaUser}
//                               required
//                             >
//                               <select
//                                 name="gender"
//                                 value={formData.gender}
//                                 onChange={updateField}
//                                 className={inputClass("gender")}
//                               >
//                                 <option value="">Select Gender</option>
//                                 <option>Male</option>
//                                 <option>Female</option>
//                                 <option>Other</option>
//                                 <option>Prefer not to say</option>
//                               </select>
//                             </Field>

//                             <Field
//                               label="Date of Birth"
//                               name="dob"
//                               icon={FaCalendarAlt}
//                               required
//                             >
//                               <input
//                                 type="date"
//                                 name="dob"
//                                 value={formData.dob}
//                                 // max={new Date().toISOString().split("T")[0]}
//                                 onChange={updateField}
//                                 className={inputClass("dob")}
//                               />
//                               {age !== "" && (
//                                 <p className="mt-1 text-xs font-semibold text-red-600">
//                                   <FaBirthdayCake className="mr-1 inline" />
//                                   Your age: {age} years
//                                 </p>
//                               )}
//                             </Field>

//                             <div className="sm:col-span-2">
//                               <Field
//                                 label="Blood Group"
//                                 name="bloodGroup"
//                                 icon={FaTint}
//                                 required
//                               >
//                                 <div className="grid grid-cols-4 gap-3">
//                                   {bloodGroups.map((group) => (
//                                     <motion.button
//                                       key={group.name}
//                                       type="button"
//                                       whileHover={reduceMotion ? {} : { y: -3 }}
//                                       whileTap={reduceMotion ? {} : { scale: 0.94 }}
//                                       onClick={() =>
//                                         selectBloodGroup(group.name)
//                                       }
//                                       className={`relative flex h-16 items-center justify-center overflow-hidden rounded-xl border-2 transition-all ${
//                                         formData.bloodGroup === group.name
//                                           ? "border-red-600 bg-red-50 shadow-md shadow-red-100"
//                                           : "border-slate-100 bg-slate-50 hover:border-red-200"
//                                       }`}
//                                     >
//                                       <span
//                                         className={`text-lg font-black ${
//                                           formData.bloodGroup === group.name
//                                             ? "text-red-700"
//                                             : "text-slate-600"
//                                         }`}
//                                       >
//                                         {group.name}
//                                       </span>

//                                       {formData.bloodGroup === group.name && (
//                                         <span className="absolute right-1 top-1 text-[10px] text-red-600">
//                                           <FaCheckCircle />
//                                         </span>
//                                       )}
//                                     </motion.button>
//                                   ))}
//                                 </div>
//                               </Field>
//                             </div>

//                             <div className="sm:col-span-2">
//                               <Field
//                                 label="Weight (kg)"
//                                 name="weight"
//                                 icon={FaWeight}
//                                 required
//                               >
//                                 <input
//                                   type="number"
//                                   min="1"
//                                   max="300"
//                                   name="weight"
//                                   value={formData.weight}
//                                   onChange={updateField}
//                                   placeholder="Enter your weight in kg"
//                                   className={inputClass("weight")}
//                                 />
//                               </Field>
//                             </div>
//                           </div>
//                         </div>
//                       )}

//                       {/* STEP 2 */}
//                       {step === 1 && (
//                         <div>
//                           <div className="mb-6">
//                             <h3 className="text-xl font-black text-slate-900">
//                               Contact Information
//                             </h3>
//                             <p className="mt-1 text-xs text-slate-500">
//                               Enter your contact and location details.
//                             </p>
//                           </div>

//                           <div className="grid gap-5 sm:grid-cols-2">
//                             <Field
//                               label="Mobile Number"
//                               name="phone"
//                               icon={FaPhoneAlt}
//                               required
//                             >
//                               <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-slate-50 focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100">
//                                 <span className="flex items-center border-r border-slate-200 px-3 text-sm font-bold text-slate-600">
//                                   +91
//                                 </span>
//                                 <input
//                                   type="tel"
//                                   name="phone"
//                                   value={formData.phone}
//                                   onChange={(e) =>
//                                     updateField({
//                                       target: {
//                                         name: "phone",
//                                         value: e.target.value
//                                           .replace(/\D/g, "")
//                                           .slice(0, 10),
//                                       },
//                                     })
//                                   }
//                                   placeholder="10 digit mobile number"
//                                   className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
//                                 />
//                               </div>
//                               <ErrorMessage name="phone" />
//                             </Field>

//                             <Field
//                               label="Email Address"
//                               name="email"
//                               icon={FaEnvelope}
//                             >
//                               <input
//                                 type="email"
//                                 name="email"
//                                 value={formData.email}
//                                 onChange={updateField}
//                                 placeholder="example@email.com"
//                                 className={inputClass("email")}
//                               />
//                             </Field>

//                             <Field
//                               label="City"
//                               name="city"
//                               icon={FaMapMarkerAlt}
//                               required
//                             >
//                               <input
//                                 name="city"
//                                 value={formData.city}
//                                 onChange={updateField}
//                                 placeholder="Enter your city"
//                                 className={inputClass("city")}
//                               />
//                             </Field>

//                             <Field
//                               label="District"
//                               name="district"
//                               icon={FaMapMarkerAlt}
//                             >
//                               <input
//                                 name="district"
//                                 value={formData.district}
//                                 onChange={updateField}
//                                 placeholder="Enter your district"
//                                 className={inputClass("district")}
//                               />
//                             </Field>

//                             <div className="sm:col-span-2">
//                               <Field
//                                 label="Full Address"
//                                 name="address"
//                                 icon={FaMapMarkerAlt}
//                                 required
//                               >
//                                 <textarea
//                                   rows={3}
//                                   name="address"
//                                   value={formData.address}
//                                   onChange={updateField}
//                                   placeholder="House number, street, area, city..."
//                                   className={`${inputClass("address")} resize-none`}
//                                 />
//                               </Field>
//                             </div>

//                             <div className="sm:col-span-2">
//                               <Field
//                                 label="Last Blood Donation Date"
//                                 name="lastDonation"
//                                 icon={FaCalendarAlt}
//                               >
//                                 <input
//                                   type="date"
//                                   name="lastDonation"
//                                   // max={new Date().toISOString().split("T")[0]}
//                                   value={formData.lastDonation}
//                                   onChange={updateField}
//                                   className={inputClass("lastDonation")}
//                                 />
//                               </Field>
//                               <p className="mt-2 text-[10px] text-slate-400">
//                                 Leave blank if you have never donated blood.
//                               </p>
//                             </div>
//                           </div>
//                         </div>
//                       )}

//                       {/* STEP 3 */}
//                       {step === 2 && (
//                         <div>
//                           <div className="mb-6">
//                             <h3 className="text-xl font-black text-slate-900">
//                               Health Information
//                             </h3>
//                             <p className="mt-1 text-xs text-slate-500">
//                               Share relevant health details for medical review.
//                             </p>
//                           </div>

//                           <div className="space-y-5">
//                             <Field
//                               label="Existing Health Conditions"
//                               name="healthCondition"
//                               icon={FaHeartbeat}
//                             >
//                               <textarea
//                                 rows={3}
//                                 name="healthCondition"
//                                 value={formData.healthCondition}
//                                 onChange={updateField}
//                                 placeholder="Mention any relevant health condition, if applicable..."
//                                 className={`${inputClass("healthCondition")} resize-none`}
//                               />
//                             </Field>

//                             <Field
//                               label="Recent Medication (Optional)"
//                               name="medication"
//                               icon={FaStethoscope}
//                             >
//                               <textarea
//                                 rows={2}
//                                 name="medication"
//                                 value={formData.medication}
//                                 onChange={updateField}
//                                 placeholder="Mention any current medication, if applicable..."
//                                 className={`${inputClass("medication")} resize-none`}
//                               />
//                             </Field>

//                             {/* Review */}
//                             <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-4 sm:p-5">
//                               <div className="mb-4 flex items-center gap-2">
//                                 <FaClipboardCheck className="text-red-600" />
//                                 <h4 className="text-sm font-black text-slate-800">
//                                   Review Your Information
//                                 </h4>
//                               </div>

//                               <div className="grid gap-3 sm:grid-cols-2">
//                                 {renderReview(
//                                   "Full Name",
//                                   formData.fullName,
//                                   FaUser
//                                 )}
//                                 {renderReview(
//                                   "Blood Group",
//                                   formData.bloodGroup,
//                                   FaTint
//                                 )}
//                                 {renderReview(
//                                   "Age",
//                                   age === "" ? "" : `${age} Years`,
//                                   FaBirthdayCake
//                                 )}
//                                 {renderReview(
//                                   "Mobile",
//                                   formData.phone,
//                                   FaPhoneAlt
//                                 )}
//                                 {renderReview(
//                                   "City",
//                                   formData.city,
//                                   FaMapMarkerAlt
//                                 )}
//                                 {renderReview(
//                                   "Weight",
//                                   `${formData.weight} kg`,
//                                   FaWeight
//                                 )}
//                               </div>
//                             </div>

//                             {/* Declaration */}
//                             <div
//                               className={`rounded-xl border p-4 ${
//                                 errors.consent
//                                   ? "border-red-300 bg-red-50"
//                                   : "border-red-100 bg-red-50/70"
//                               }`}
//                             >
//                               <label className="flex cursor-pointer items-start gap-3">
//                                 <input
//                                   type="checkbox"
//                                   name="consent"
//                                   checked={formData.consent}
//                                   onChange={updateField}
//                                   className="mt-1 h-4 w-4 accent-red-600"
//                                 />

//                                 <span className="text-xs leading-6 text-slate-600">
//                                   I confirm that the information provided is
//                                   accurate and agree to be contacted regarding
//                                   blood donation. I understand that final
//                                   eligibility will be assessed by qualified
//                                   medical staff.
//                                 </span>
//                               </label>
//                               <ErrorMessage name="consent" />
//                             </div>

//                             <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
//                               <FaShieldAlt className="mt-1 shrink-0 text-red-600" />
//                               <p className="text-[11px] leading-5 text-slate-500">
//                                 Your information should be handled securely
//                                 and used only for donor registration and
//                                 related communication, according to the
//                                 applicable privacy policy.
//                               </p>
//                             </div>

//                             {errors.submit && (
//                               <p className="text-xs text-red-600">
//                                 {errors.submit}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </motion.div>
//                   </AnimatePresence>
//                 </div>

//                 {/* Navigation */}
//                 <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-5 py-5 sm:px-9">
//                   <button
//                     type="button"
//                     onClick={handlePrevious}
//                     disabled={step === 0 || loading}
//                     className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
//                   >
//                     <FaArrowLeft />
//                     Back
//                   </button>

//                   {step < 2 ? (
//                     <motion.button
//                       whileHover={reduceMotion ? {} : { scale: 1.03 }}
//                       whileTap={reduceMotion ? {} : { scale: 0.97 }}
//                       type="button"
//                       onClick={handleNext}
//                       className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-6 py-3.5 text-xs font-black text-white shadow-lg shadow-red-200 transition hover:shadow-red-300"
//                     >
//                       Continue
//                       <FaArrowRight />
//                     </motion.button>
//                   ) : (
//                     <motion.button
//                       whileHover={reduceMotion ? {} : { scale: 1.03 }}
//                       whileTap={reduceMotion ? {} : { scale: 0.97 }}
//                       type="submit"
//                       disabled={loading}
//                       className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-6 py-3.5 text-xs font-black text-white shadow-lg shadow-red-200 transition hover:shadow-red-300 disabled:opacity-60"
//                     >
//                       {loading ? "Submitting..." : "Submit Registration"}
//                       <FaCheckCircle />
//                     </motion.button>
//                   )}
//                 </div>
//               </form>
//             </div>

//             {/* Right Sidebar */}
//             <aside className="space-y-5">

//               {/* Impact Card */}
//               <motion.div
//                 initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#991b1b] via-[#c81e35] to-[#f43f5e] p-6 text-white shadow-xl shadow-red-200/50"
//               >
//                 <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[25px] border-white/10" />

//                 <div className="relative">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
//                     <FaHandHoldingHeart />
//                   </div>

//                   <h3 className="mt-5 text-xl font-black">
//                     Every Drop Matters.
//                   </h3>

//                   <p className="mt-3 text-xs leading-6 text-red-100">
//                     Your willingness to donate can bring hope to patients
//                     and families during difficult moments.
//                   </p>

//                   <div className="mt-6 flex items-center gap-2 border-t border-white/20 pt-5">
//                     <FaHeart className="text-red-200" />
//                     <span className="text-xs font-bold">
//                       Be Someone's Lifesaver
//                     </span>
//                   </div>
//                 </div>
//               </motion.div>

//               {/* Benefits */}
//               <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
//                 <h3 className="mb-5 flex items-center gap-2 text-sm font-black text-slate-900">
//                   <FaCheckCircle className="text-red-600" />
//                   Why Register With Us?
//                 </h3>

//                 {[
//                   {
//                     icon: FaCalendarAlt,
//                     title: "Donation Camp Updates",
//                     text: "Stay informed about upcoming camps.",
//                   },
//                   {
//                     icon: FaTint,
//                     title: "Blood Requests",
//                     text: "Get relevant donation requests.",
//                   },
//                   {
//                     icon: FaUsers,
//                     title: "Donor Community",
//                     text: "Join our life-saving community.",
//                   },
//                   {
//                     icon: FaShieldAlt,
//                     title: "Medical Guidance",
//                     text: "Receive information from our team.",
//                   },
//                 ].map((item, index) => {
//                   const Icon = item.icon;

//                   return (
//                     <motion.div
//                       key={item.title}
//                       initial={reduceMotion ? false : { opacity: 0, x: 15 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       transition={{ delay: index * 0.1 }}
//                       className="mb-4 flex items-start gap-3 last:mb-0"
//                     >
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600">
//                         <Icon />
//                       </div>

//                       <div>
//                         <h4 className="text-xs font-bold text-slate-800">
//                           {item.title}
//                         </h4>
//                         <p className="mt-1 text-[11px] leading-5 text-slate-500">
//                           {item.text}
//                         </p>
//                       </div>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               {/* Help Card */}
//               <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-5">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
//                   <FaHospital />
//                 </div>

//                 <h3 className="mt-4 text-sm font-black text-slate-900">
//                   Need Registration Help?
//                 </h3>

//                 <p className="mt-2 text-xs leading-6 text-slate-500">
//                   Our blood bank team is available to help you with
//                   registration and donation-related queries.
//                 </p>

//                 <a
//                   href="tel:+919575300110"
//                   className="mt-4 inline-flex items-center gap-2 text-xs font-black text-red-700 hover:text-red-900"
//                 >
//                   <FaPhoneAlt />
//                   Contact Our Team
//                   <FaArrowRight />
//                 </a>
//               </div>

//               {/* Trust */}
//               <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
//                 <FaShieldAlt className="text-xl text-emerald-600" />
//                 <div>
//                   <p className="text-xs font-bold text-slate-800">
//                     Privacy Matters
//                   </p>
//                   <p className="text-[10px] text-slate-500">
//                     Your details deserve secure handling.
//                   </p>
//                 </div>
//               </div>
//             </aside>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default DonorRegistration;



"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import HeroSection from "./../../components/website/common/HeroSection";

import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaTint,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaHeartbeat,
  FaCheckCircle,
  FaArrowRight,
  FaArrowLeft,
  FaShieldAlt,
  FaWeight,
  FaBirthdayCake,
  FaHandHoldingHeart,
  FaHospital,
  FaClock,
  FaHeart,
  FaCheck,
  FaClipboardCheck,
  FaExclamationCircle,
  FaStethoscope,
  FaUsers,
  FaIdCard,
} from "react-icons/fa";

import {
  UserRound,
  Phone,
  Droplet,
  HeartPulse,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const initialData = {
  fullName: "",
  gender: "",
  dob: "",
  bloodGroup: "",
  weight: "",
  phone: "",
  email: "",
  city: "",
  district: "",
  address: "",
  lastDonation: "",
  donationCenter: "",
  emergencyContact: "",
  healthCondition: "",
  medication: "",
  consent: false,
};

const steps = [
  {
    title: "Personal Information",
    short: "Personal",
    subtitle: "Your basic details",
    icon: UserRound,
  },
  {
    title: "Contact Information",
    short: "Contact",
    subtitle: "How can we reach you?",
    icon: Phone,
  },
  {
    title: "Donation Information",
    short: "Donation",
    subtitle: "Donation preferences",
    icon: Droplet,
  },
  {
    title: "Medical Information",
    short: "Medical",
    subtitle: "Health and declaration",
    icon: HeartPulse,
  },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function DonorRegistration() {
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formContentRef = useRef(null);

  // Automatically focus the first field whenever the user moves to another step.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const firstField = formContentRef.current?.querySelector(
        'input:not([type="checkbox"]):not([type="hidden"]), select, textarea'
      );
      firstField?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [step]);

  const age = useMemo(() => {
    if (!formData.dob) return "";

    const birth = new Date(formData.dob + "T00:00:00");
    const today = new Date();

    if (Number.isNaN(birth.getTime()) || birth > today) return "";

    let years = today.getFullYear() - birth.getFullYear();

    if (
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() &&
        today.getDate() < birth.getDate())
    ) {
      years--;
    }

    return years;
  }, [formData.dob]);

  const animation = {
    initial: reduceMotion ? false : { opacity: 0, x: 25 },
    animate: { opacity: 1, x: 0 },
    exit: reduceMotion ? {} : { opacity: 0, x: -25 },
    transition: { duration: reduceMotion ? 0 : 0.3 },
  };

  const inputClass = (name) =>
    `h-12 w-full rounded-xl border ${
      errors[name]
        ? "border-red-400 bg-red-50"
        : "border-slate-200 bg-slate-50"
    } px-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100`;

  const updateField = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateStep = (currentStep = step) => {
    const newErrors = {};

    if (currentStep === 0) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Please enter your full name.";
      }

      if (!formData.gender) {
        newErrors.gender = "Please select your gender.";
      }

      if (!formData.dob) {
        newErrors.dob = "Date of birth is required.";
      } else if (age === "" || age < 18 || age > 65) {
        newErrors.dob = "Registration requires an age between 18 and 65.";
      }

      if (!formData.bloodGroup) {
        newErrors.bloodGroup = "Please select your blood group.";
      }

      if (!formData.weight || Number(formData.weight) <= 0) {
        newErrors.weight = "Please enter a valid weight.";
      }
    }

    if (currentStep === 1) {
      if (!/^[6-9]\d{9}$/.test(formData.phone)) {
        newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
      }

      if (
        formData.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ) {
        newErrors.email = "Enter a valid email address.";
      }

      if (!formData.city.trim()) {
        newErrors.city = "Please enter your city.";
      }

      if (!formData.address.trim()) {
        newErrors.address = "Please enter your complete address.";
      }

      if (
        formData.emergencyContact &&
        !/^[6-9]\d{9}$/.test(formData.emergencyContact)
      ) {
        newErrors.emergencyContact = "Enter a valid 10-digit mobile number.";
      }
    }

    if (currentStep === 2) {
      if (formData.lastDonation) {
        const donationDate = new Date(
          formData.lastDonation + "T00:00:00"
        );

        if (
          Number.isNaN(donationDate.getTime()) ||
          donationDate > new Date()
        ) {
          newErrors.lastDonation = "Please enter a valid past date.";
        }
      }
    }

    if (currentStep === 3) {
      if (!formData.consent) {
        newErrors.consent = "Please accept the declaration to continue.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;

    setStep((prev) => Math.min(prev + 1, 3));

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPrevious = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const goToStep = (index) => {
    if (index <= step) {
      setErrors({});
      setStep(index);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(3)) return;

    setLoading(true);

    try {
      // Replace this demo block with your actual donor registration API.
      //
      // const response = await fetch("/api/donors/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData),
      // });
      //
      // if (!response.ok) {
      //   throw new Error("Registration failed");
      // }

      console.log("Donor Registration:", {
        ...formData,
        age,
      });

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setErrors({
        submit: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const ErrorMessage = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
        <FaExclamationCircle />
        {errors[name]}
      </p>
    ) : null;

  const Field = ({
    label,
    name,
    icon: Icon,
    children,
    required = false,
  }) => (
    <div className="min-w-0">
      <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
        {Icon && <Icon className="text-red-500" />}
        {label}
        {required && <span className="text-red-600">*</span>}
      </label>
      {children}
      <ErrorMessage name={name} />
    </div>
  );

  const renderReview = (label, value, Icon) => (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-red-50">
        <HeroSection
          breadcrumb="Donor Registration"
          title="Thank You for"
          highlight="Choosing to Save Lives."
          description="Your willingness to donate blood can make a meaningful difference."
          icon={FaTint}
        />

        <section className="px-5 py-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-xl rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/50 sm:p-12"
          >
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-700 text-4xl text-white shadow-xl shadow-red-200">
              <FaCheckCircle />
            </div>

            <h2 className="mt-7 text-3xl font-black text-slate-900">
              Registration Submitted!
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Thank you, {formData.fullName}. Your registration has been
              submitted in this demo. Connect your API to save it permanently.
            </p>

            <div className="mt-7 rounded-2xl bg-red-50 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-red-500">
                Selected Blood Group
              </p>
              <p className="mt-2 text-4xl font-black text-red-700">
                {formData.bloodGroup}
              </p>
            </div>

            <button
              onClick={() => {
                setFormData(initialData);
                setErrors({});
                setStep(0);
                setSubmitted(false);
              }}
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1"
            >
              Register Another Donor
            </button>
          </motion.div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffafa]">
      <HeroSection
        breadcrumb="Donor Registration"
        title="Become a Blood Donor,"
        highlight="Become a Lifesaver."
        description="Register as a blood donor and help us connect with people who need life-saving blood. Your one step can save someone's life."
        icon={FaTint}
        image="/images/donor-reg.png"
      />

      {/* IMPACT STATISTICS - displayed between Hero and Registration Form */}
      <section className="relative z-10 mx-auto -mt-7 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            { value: "12K+", label: "Lives Supported", icon: FaHeart },
            { value: "8.5K+", label: "Registered Donors", icon: FaUsers },
            { value: "25+", label: "Partner Hospitals", icon: FaHospital },
            { value: "40+", label: "Years of Service", icon: FaTint },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={reduceMotion ? {} : { y: -4 }}
                className="group rounded-2xl border border-red-100 bg-white p-4 shadow-[0_12px_35px_-20px_rgba(190,24,40,0.28)] transition-shadow hover:shadow-lg hover:shadow-red-100 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-md shadow-red-200 sm:h-11 sm:w-11">
                    <Icon className="text-lg" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xl font-black leading-none text-red-700 sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-[10px] font-semibold leading-snug text-slate-500 sm:text-xs">
                      {item.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="relative px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-rose-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-red-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">

            {/* Registration Form */}
            <div className="overflow-hidden rounded-3xl border border-red-100/80 bg-white shadow-[0_20px_70px_-25px_rgba(190,24,40,0.17)]">

              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-r from-[#991b1b] via-[#c81e35] to-[#f43f5e] px-6 py-7 text-white sm:px-9">
                <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]">
                      <FaHeart /> Save Lives
                    </span>

                    <h2 className="mt-4 text-2xl font-black sm:text-3xl">
                      Donor Registration
                    </h2>

                    <p className="mt-2 text-xs text-red-100 sm:text-sm">
                      Complete all four steps to register.
                    </p>
                  </div>

                  <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl sm:flex">
                    <FaTint />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-[235px_minmax(0,1fr)]">

                {/* Step Navigation */}
                <aside className="border-b border-red-100 bg-gradient-to-b from-[#F5E8E6] via-[#FFF9F7] to-[#EFE0DF] p-4 sm:p-5 md:border-b-0 md:border-r">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A91D45] text-white shadow-md">
                      <Droplet className="h-5 w-5 fill-white" />
                    </span>

                    <div>
                      <p className="text-[9px] font-bold tracking-[0.12em] text-[#8B1538]">
                        JABALPUR BLOOD BANK
                      </p>
                      <h3 className="text-sm font-extrabold text-[#74152F]">
                        Registration Steps
                      </h3>
                    </div>
                  </div>

                  <div className="mb-4 h-px bg-[#E5D2D5]" />

                  <nav
                    aria-label="Registration steps"
                    className="grid grid-cols-2 gap-2 md:grid-cols-1"
                  >
                    {steps.map((item, index) => {
                      const Icon = item.icon;
                      const active = step === index;
                      const completed = step > index;

                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => goToStep(index)}
                          disabled={index > step}
                          className={`flex min-w-0 items-center gap-2 rounded-xl border p-3 text-left transition ${
                            active
                              ? "border-[#D8B4BC] bg-white text-[#8B1538] shadow-sm"
                              : completed
                                ? "border-transparent bg-white/60 text-[#74152F]"
                                : "border-transparent text-[#92747D] opacity-70"
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                              active
                                ? "bg-[#A91D45] text-white"
                                : completed
                                  ? "bg-[#EAD6D8] text-[#74152F]"
                                  : "bg-white text-[#9C6573]"
                            }`}
                          >
                            {completed ? (
                              <FaCheck />
                            ) : (
                              <Icon className="h-4 w-4" />
                            )}
                          </span>

                          <span className="min-w-0">
                            <span className="block text-[9px] font-bold uppercase tracking-wider text-[#A91D45]">
                              Step 0{index + 1}
                            </span>
                            <span className="block text-[11px] font-bold leading-snug">
                              {item.short}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="mt-5 hidden rounded-xl border border-[#E5D2D5] bg-white/80 p-3 md:block">
                    <div className="flex items-center gap-2 text-[#8B1538]">
                      <HeartPulse className="h-5 w-5" />
                      <span className="text-xs font-bold">
                        Every drop counts
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#92747D]">
                      A few details can help us coordinate your donation.
                    </p>
                  </div>
                </aside>

                {/* Form Content */}
                <div ref={formContentRef} className="min-w-0 p-5 sm:p-7">

                  {/* Step Heading */}
                  <div className="mb-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A91D45]">
                      Donor Registration · Step 0{step + 1} of 04
                    </p>

                    <h3 className="mt-1 text-xl font-extrabold text-[#74152F] sm:text-2xl">
                      {steps[step].title}
                    </h3>

                    <p className="mt-1 text-xs text-[#92747D]">
                      {steps[step].subtitle}. Please fill in the details below.
                    </p>
                  </div>

                  {/* Progress */}
                  <div className="mb-7">
                    <div className="mb-2 flex justify-between text-[10px] font-bold">
                      <span className="text-slate-500">YOUR PROGRESS</span>
                      <span className="text-red-600">
                        {Math.round(((step + 1) / 4) * 100)}% Completed
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-[#EAD6D8]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${((step + 1) / 4) * 100}%` }}
                        transition={{ duration: 0.4 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#A91D45] to-[#F43F5E]"
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <AnimatePresence mode="wait">
                      <motion.div key={step} {...animation}>

                        {/* STEP 1 - PERSONAL */}
                        {step === 0 && (
                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                              <Field
                                label="Full Name"
                                name="fullName"
                                icon={FaUser}
                                required
                              >
                                <input
                                  className={inputClass("fullName")}
                                  name="fullName"
                                  value={formData.fullName}
                                  onChange={updateField}
                                  placeholder="Enter your full name"
                                  autoComplete="name"
                                  maxLength={100}
                                />
                              </Field>
                            </div>

                            <Field
                              label="Date of Birth"
                              name="dob"
                              icon={FaCalendarAlt}
                              required
                            >
                              <input
                                className={inputClass("dob")}
                                name="dob"
                                type="date"
                                max={new Date().toISOString().split("T")[0]}
                                value={formData.dob}
                                onChange={updateField}
                              />

                              {age !== "" && (
                                <p className="mt-1 text-xs font-semibold text-red-600">
                                  <FaBirthdayCake className="mr-1 inline" />
                                  Your age: {age} years
                                </p>
                              )}
                            </Field>

                            <Field
                              label="Gender"
                              name="gender"
                              icon={FaUser}
                              required
                            >
                              <select
                                className={inputClass("gender")}
                                name="gender"
                                value={formData.gender}
                                onChange={updateField}
                              >
                                <option value="">Select gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                                <option value="Prefer not to say">
                                  Prefer not to say
                                </option>
                              </select>
                            </Field>

                            <div className="sm:col-span-2">
                              <Field
                                label="Blood Group"
                                name="bloodGroup"
                                icon={FaTint}
                                required
                              >
                                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                                  {bloodGroups.map((group) => (
                                    <motion.button
                                      key={group}
                                      type="button"
                                      whileHover={reduceMotion ? {} : { y: -3 }}
                                      whileTap={reduceMotion ? {} : { scale: 0.95 }}
                                      onClick={() => {
                                        setFormData((prev) => ({
                                          ...prev,
                                          bloodGroup: group,
                                        }));
                                        setErrors((prev) => ({
                                          ...prev,
                                          bloodGroup: "",
                                        }));
                                      }}
                                      className={`relative flex h-14 items-center justify-center rounded-xl border-2 transition ${
                                        formData.bloodGroup === group
                                          ? "border-red-600 bg-red-50 text-red-700 shadow-md shadow-red-100"
                                          : "border-slate-100 bg-slate-50 text-slate-600 hover:border-red-200"
                                      }`}
                                    >
                                      <span className="text-base font-black">
                                        {group}
                                      </span>

                                      {formData.bloodGroup === group && (
                                        <FaCheckCircle className="absolute right-1.5 top-1.5 text-[10px] text-red-600" />
                                      )}
                                    </motion.button>
                                  ))}
                                </div>
                                <ErrorMessage name="bloodGroup" />
                              </Field>
                            </div>

                            <div className="sm:col-span-2">
                              <Field
                                label="Weight (kg)"
                                name="weight"
                                icon={FaWeight}
                                required
                              >
                                <input
                                  className={inputClass("weight")}
                                  name="weight"
                                  type="number"
                                  min="1"
                                  max="300"
                                  value={formData.weight}
                                  onChange={updateField}
                                  placeholder="Enter your weight in kg"
                                />
                              </Field>
                            </div>
                          </div>
                        )}

                        {/* STEP 2 - CONTACT */}
                        {step === 1 && (
                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <Field
                              label="Mobile Number"
                              name="phone"
                              icon={FaPhoneAlt}
                              required
                            >
                              <div className={`flex h-12 overflow-hidden rounded-xl border ${
                                errors.phone ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"
                              } focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100`}>
                                <span className="flex items-center border-r border-slate-200 px-3 text-sm font-bold text-slate-600">
                                  +91
                                </span>
                                <input
                                  type="tel"
                                  name="phone"
                                  value={formData.phone}
                                  onChange={(e) =>
                                    updateField({
                                      target: {
                                        name: "phone",
                                        value: e.target.value
                                          .replace(/\D/g, "")
                                          .slice(0, 10),
                                      },
                                    })
                                  }
                                  placeholder="10 digit mobile number"
                                  className="w-full bg-transparent px-3 text-sm outline-none"
                                />
                              </div>
                            </Field>

                            <Field
                              label="Email Address"
                              name="email"
                              icon={FaEnvelope}
                            >
                              <input
                                className={inputClass("email")}
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={updateField}
                                placeholder="you@example.com"
                              />
                            </Field>

                            <Field
                              label="City"
                              name="city"
                              icon={FaMapMarkerAlt}
                              required
                            >
                              <input
                                className={inputClass("city")}
                                name="city"
                                value={formData.city}
                                onChange={updateField}
                                placeholder="Enter your city"
                              />
                            </Field>

                            <Field
                              label="District"
                              name="district"
                              icon={FaMapMarkerAlt}
                            >
                              <input
                                className={inputClass("district")}
                                name="district"
                                value={formData.district}
                                onChange={updateField}
                                placeholder="Enter your district"
                              />
                            </Field>

                            <div className="sm:col-span-2">
                              <Field
                                label="Complete Address"
                                name="address"
                                icon={FaMapMarkerAlt}
                                required
                              >
                                <textarea
                                  className={`${inputClass("address")} h-auto min-h-24 resize-none py-3`}
                                  name="address"
                                  rows={3}
                                  value={formData.address}
                                  onChange={updateField}
                                  placeholder="House number, street, area, city..."
                                />
                              </Field>
                            </div>

                            <div className="sm:col-span-2">
                              <Field
                                label="Emergency Contact"
                                name="emergencyContact"
                                icon={FaPhoneAlt}
                              >
                                <input
                                  className={inputClass("emergencyContact")}
                                  name="emergencyContact"
                                  type="tel"
                                  value={formData.emergencyContact}
                                  onChange={(e) =>
                                    updateField({
                                      target: {
                                        name: "emergencyContact",
                                        value: e.target.value
                                          .replace(/\D/g, "")
                                          .slice(0, 10),
                                      },
                                    })
                                  }
                                  placeholder="Emergency contact mobile number"
                                />
                              </Field>
                            </div>
                          </div>
                        )}

                        {/* STEP 3 - DONATION */}
                        {step === 2 && (
                          <div className="space-y-5">
                            <div className="rounded-xl border border-red-100 bg-gradient-to-r from-rose-50 to-white p-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-xl text-red-600">
                                  <FaTint />
                                </div>
                                <div>
                                  <h4 className="text-sm font-bold text-slate-800">
                                    Donation Preferences
                                  </h4>
                                  <p className="mt-1 text-xs text-slate-500">
                                    Share your previous donation details.
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                              <Field
                                label="Last Blood Donation Date"
                                name="lastDonation"
                                icon={FaCalendarAlt}
                              >
                                <input
                                  className={inputClass("lastDonation")}
                                  name="lastDonation"
                                  type="date"
                                  max={new Date().toISOString().split("T")[0]}
                                  value={formData.lastDonation}
                                  onChange={updateField}
                                />
                                <p className="mt-1 text-[10px] text-slate-400">
                                  Leave blank if you have never donated.
                                </p>
                              </Field>

                              <Field
                                label="Preferred Donation Center"
                                name="donationCenter"
                                icon={FaHospital}
                              >
                                <select
                                  className={inputClass("donationCenter")}
                                  name="donationCenter"
                                  value={formData.donationCenter}
                                  onChange={updateField}
                                >
                                  <option value="">Select center</option>
                                  <option value="Jabalpur Main Center">
                                    Jabalpur Main Center
                                  </option>
                                  <option value="City Blood Donation Center">
                                    City Blood Donation Center
                                  </option>
                                  <option value="Any Available Center">
                                    Any Available Center
                                  </option>
                                </select>
                              </Field>
                            </div>

                            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                              <h4 className="text-sm font-bold text-slate-800">
                                Your Donation Details
                              </h4>

                              <div className="mt-4 grid grid-cols-2 gap-3">
                                {renderReview(
                                  "Blood Group",
                                  formData.bloodGroup,
                                  Droplet
                                )}
                                {renderReview(
                                  "Last Donation",
                                  formData.lastDonation || "First time donor",
                                  CalendarDays
                                )}
                                {renderReview(
                                  "Donation Center",
                                  formData.donationCenter || "Not selected",
                                  MapPin
                                )}
                                {renderReview(
                                  "City",
                                  formData.city,
                                  MapPin
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* STEP 4 - MEDICAL */}
                        {step === 3 && (
                          <div className="space-y-5">
                            <Field
                              label="Existing Health Conditions"
                              name="healthCondition"
                              icon={FaHeartbeat}
                            >
                              <textarea
                                className={`${inputClass("healthCondition")} h-auto min-h-24 resize-none py-3`}
                                name="healthCondition"
                                rows={3}
                                value={formData.healthCondition}
                                onChange={updateField}
                                placeholder="Mention any relevant health condition, if applicable..."
                              />
                            </Field>

                            <Field
                              label="Recent Medication"
                              name="medication"
                              icon={FaStethoscope}
                            >
                              <textarea
                                className={`${inputClass("medication")} h-auto min-h-20 resize-none py-3`}
                                name="medication"
                                rows={2}
                                value={formData.medication}
                                onChange={updateField}
                                placeholder="Mention any current medication, if applicable..."
                              />
                            </Field>

                            {/* Review */}
                            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-4">
                              <div className="mb-4 flex items-center gap-2">
                                <FaClipboardCheck className="text-red-600" />
                                <h4 className="text-sm font-black text-slate-800">
                                  Review Your Information
                                </h4>
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">
                                {renderReview("Full Name", formData.fullName, UserRound)}
                                {renderReview("Blood Group", formData.bloodGroup, Droplet)}
                                {renderReview("Age", age === "" ? "" : `${age} Years`, FaBirthdayCake)}
                                {renderReview("Mobile", formData.phone, Phone)}
                                {renderReview("City", formData.city, MapPin)}
                                {renderReview("Weight", `${formData.weight} kg`, FaWeight)}
                              </div>
                            </div>

                            {/* Declaration */}
                            <div
                              className={`rounded-xl border p-4 ${
                                errors.consent
                                  ? "border-red-300 bg-red-50"
                                  : "border-red-100 bg-red-50/70"
                              }`}
                            >
                              <label className="flex cursor-pointer items-start gap-3">
                                <input
                                  type="checkbox"
                                  name="consent"
                                  checked={formData.consent}
                                  onChange={updateField}
                                  className="mt-1 h-4 w-4 accent-red-600"
                                />

                                <span className="text-xs leading-6 text-slate-600">
                                  I confirm that the information provided is
                                  accurate and agree to be contacted regarding
                                  blood donation. I understand that final
                                  eligibility will be assessed by qualified
                                  medical staff.
                                </span>
                              </label>

                              <ErrorMessage name="consent" />
                            </div>

                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                              <FaShieldAlt className="mt-1 shrink-0 text-red-600" />
                              <p className="text-[11px] leading-5 text-slate-500">
                                Your information should be handled securely
                                and used only for donor registration and
                                related communication according to the
                                applicable privacy policy.
                              </p>
                            </div>

                            {errors.submit && (
                              <p className="text-xs text-red-600">
                                {errors.submit}
                              </p>
                            )}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={goPrevious}
                        disabled={step === 0 || loading}
                        className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <FaArrowLeft />
                        Back
                      </button>

                      {step < 3 ? (
                        <motion.button
                          whileHover={reduceMotion ? {} : { scale: 1.03 }}
                          whileTap={reduceMotion ? {} : { scale: 0.97 }}
                          type="button"
                          onClick={goNext}
                          className="flex min-h-11 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-7 py-3 text-xs font-black text-white shadow-lg shadow-red-200 transition hover:shadow-red-300"
                        >
                          Next Step
                          <FaArrowRight />
                        </motion.button>
                      ) : (
                        <motion.button
                          whileHover={reduceMotion ? {} : { scale: 1.03 }}
                          whileTap={reduceMotion ? {} : { scale: 0.97 }}
                          type="submit"
                          disabled={loading}
                          className="flex min-h-11 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-7 py-3 text-xs font-black text-white shadow-lg shadow-red-200 transition hover:shadow-red-300 disabled:opacity-60"
                        >
                          {loading ? "Submitting..." : "Register as Donor"}
                          <FaCheckCircle />
                        </motion.button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="space-y-5">

              {/* Impact Card */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#991b1b] via-[#c81e35] to-[#f43f5e] p-6 text-white shadow-xl shadow-red-200/50"
              >
                <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[25px] border-white/10" />

                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
                    <FaHandHoldingHeart />
                  </div>

                  <h3 className="mt-5 text-xl font-black">
                    Every Drop Matters.
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-red-100">
                    Your willingness to donate can bring hope to patients
                    and families during difficult moments.
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-white/20 pt-5">
                    <FaHeart className="text-red-200" />
                    <span className="text-xs font-bold">
                      Be Someone's Lifesaver
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Benefits */}
              <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
                <h3 className="mb-5 flex items-center gap-2 text-sm font-black text-slate-900">
                  <FaCheckCircle className="text-red-600" />
                  Why Register With Us?
                </h3>

                {[
                  {
                    icon: FaCalendarAlt,
                    title: "Donation Camp Updates",
                    text: "Stay informed about upcoming camps.",
                  },
                  {
                    icon: FaTint,
                    title: "Blood Requests",
                    text: "Get relevant donation requests.",
                  },
                  {
                    icon: FaUsers,
                    title: "Donor Community",
                    text: "Join our life-saving community.",
                  },
                  {
                    icon: FaShieldAlt,
                    title: "Medical Guidance",
                    text: "Receive information from our team.",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={reduceMotion ? false : { opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="mb-4 flex items-start gap-3 last:mb-0"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600">
                        <Icon />
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-slate-800">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-[11px] leading-5 text-slate-500">
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Help Card */}
              <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <FaHospital />
                </div>

                <h3 className="mt-4 text-sm font-black text-slate-900">
                  Need Registration Help?
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Our blood bank team is available to help you with
                  registration and donation-related queries.
                </p>

                <a
                  href="tel:+919575300110"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-black text-red-700 hover:text-red-900"
                >
                  <FaPhoneAlt />
                  Contact Our Team
                  <FaArrowRight />
                </a>
              </div>

              {/* Trust */}
              <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
                <FaShieldAlt className="text-xl text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Privacy Matters
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Your details deserve secure handling.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}


