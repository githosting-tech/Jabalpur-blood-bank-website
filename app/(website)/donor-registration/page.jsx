// "use client";

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";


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
//   FaClock,
//   FaHeart,
//   FaCheck,
//   FaClipboardCheck,
//   FaExclamationCircle,
//   FaStethoscope,
//   FaUsers,
//   FaIdCard,
// } from "react-icons/fa";

// import {
//   UserRound,
//   Phone,
//   Droplet,
//   HeartPulse,
//   CalendarDays,
//   MapPin,
//   CheckCircle2,
// } from "lucide-react";
// import HeroSection from "@/app/components/website/common/HeroSection";
// import DonorImpactStats from "./components/DonorImpactStats";
// import DonorRegistrationCard from "./components/DonorRegistrationCard";
// import RegistrationSteps from "./components/RegistrationSteps";
// import DonorSidebar from "./components/DonorSidebar";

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
//   donationCenter: "",
//   emergencyContact: "",
//   healthCondition: "",
//   medication: "",
//   consent: false,
// };

// const steps = [
//   {
//     title: "Personal Information",
//     short: "Personal",
//     subtitle: "Your basic details",
//     icon: UserRound,
//   },
//   {
//     title: "Contact Information",
//     short: "Contact",
//     subtitle: "How can we reach you?",
//     icon: Phone,
//   },
//   {
//     title: "Donation Information",
//     short: "Donation",
//     subtitle: "Donation preferences",
//     icon: Droplet,
//   },
//   {
//     title: "Medical Information",
//     short: "Medical",
//     subtitle: "Health and declaration",
//     icon: HeartPulse,
//   },
// ];

// const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// export default function DonorRegistration() {
//   const reduceMotion = useReducedMotion();

//   const [step, setStep] = useState(0);
//   const [formData, setFormData] = useState(initialData);
//   const [errors, setErrors] = useState({});
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const formContentRef = useRef(null);

//   // Automatically focus the first field whenever the user moves to another step.
//   useEffect(() => {
//     const frame = requestAnimationFrame(() => {
//       const firstField = formContentRef.current?.querySelector(
//         'input:not([type="checkbox"]):not([type="hidden"]), select, textarea'
//       );
//       firstField?.focus();
//     });

//     return () => cancelAnimationFrame(frame);
//   }, [step]);

//   const age = useMemo(() => {
//     if (!formData.dob) return "";

//     const birth = new Date(formData.dob + "T00:00:00");
//     const today = new Date();

//     if (Number.isNaN(birth.getTime()) || birth > today) return "";

//     let years = today.getFullYear() - birth.getFullYear();

//     if (
//       today.getMonth() < birth.getMonth() ||
//       (today.getMonth() === birth.getMonth() &&
//         today.getDate() < birth.getDate())
//     ) {
//       years--;
//     }

//     return years;
//   }, [formData.dob]);

//   const animation = {
//     initial: reduceMotion ? false : { opacity: 0, x: 25 },
//     animate: { opacity: 1, x: 0 },
//     exit: reduceMotion ? {} : { opacity: 0, x: -25 },
//     transition: { duration: reduceMotion ? 0 : 0.3 },
//   };

//   const inputClass = (name) =>
//     `h-12 w-full rounded-xl border ${
//       errors[name]
//         ? "border-red-400 bg-red-50"
//         : "border-slate-200 bg-slate-50"
//     } px-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100`;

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

//   const validateStep = (currentStep = step) => {
//     const newErrors = {};

//     if (currentStep === 0) {
//       if (!formData.fullName.trim()) {
//         newErrors.fullName = "Please enter your full name.";
//       }

//       if (!formData.gender) {
//         newErrors.gender = "Please select your gender.";
//       }

//       if (!formData.dob) {
//         newErrors.dob = "Date of birth is required.";
//       } else if (age === "" || age < 18 || age > 65) {
//         newErrors.dob = "Registration requires an age between 18 and 65.";
//       }

//       if (!formData.bloodGroup) {
//         newErrors.bloodGroup = "Please select your blood group.";
//       }

//       if (!formData.weight || Number(formData.weight) <= 0) {
//         newErrors.weight = "Please enter a valid weight.";
//       }
//     }

//     if (currentStep === 1) {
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

//       if (
//         formData.emergencyContact &&
//         !/^[6-9]\d{9}$/.test(formData.emergencyContact)
//       ) {
//         newErrors.emergencyContact = "Enter a valid 10-digit mobile number.";
//       }
//     }

//     if (currentStep === 2) {
//       if (formData.lastDonation) {
//         const donationDate = new Date(
//           formData.lastDonation + "T00:00:00"
//         );

//         if (
//           Number.isNaN(donationDate.getTime()) ||
//           donationDate > new Date()
//         ) {
//           newErrors.lastDonation = "Please enter a valid past date.";
//         }
//       }
//     }

//     if (currentStep === 3) {
//       if (!formData.consent) {
//         newErrors.consent = "Please accept the declaration to continue.";
//       }
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const goNext = () => {
//     if (!validateStep()) return;

//     setStep((prev) => Math.min(prev + 1, 3));

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const goPrevious = () => {
//     setErrors({});
//     setStep((prev) => Math.max(prev - 1, 0));
//   };

//   const goToStep = (index) => {
//     if (index <= step) {
//       setErrors({});
//       setStep(index);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateStep(3)) return;

//     setLoading(true);

//     try {
//       // Replace this demo block with your actual donor registration API.
//       //
//       // const response = await fetch("/api/donors/register", {
//       //   method: "POST",
//       //   headers: { "Content-Type": "application/json" },
//       //   body: JSON.stringify(formData),
//       // });
//       //
//       // if (!response.ok) {
//       //   throw new Error("Registration failed");
//       // }

//       console.log("Donor Registration:", {
//         ...formData,
//         age,
//       });

//       setSubmitted(true);
//       window.scrollTo({ top: 0, behavior: "smooth" });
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

//   const Field = ({
//     label,
//     name,
//     icon: Icon,
//     children,
//     required = false,
//   }) => (
//     <div className="min-w-0">
//       <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
//         {Icon && <Icon className="text-red-500" />}
//         {label}
//         {required && <span className="text-red-600">*</span>}
//       </label>
//       {children}
//       <ErrorMessage name={name} />
//     </div>
//   );

//   const renderReview = (label, value, Icon) => (
//     <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3">
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
//         <Icon className="h-4 w-4" />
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
//             initial={reduceMotion ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="mx-auto max-w-xl rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/50 sm:p-12"
//           >
//             <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-700 text-4xl text-white shadow-xl shadow-red-200">
//               <FaCheckCircle />
//             </div>

//             <h2 className="mt-7 text-3xl font-black text-slate-900">
//               Registration Submitted!
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-slate-500">
//               Thank you, {formData.fullName}. Your registration has been
//               submitted in this demo. Connect your API to save it permanently.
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
//         image="/images/donor-reg.png"
//       />

//       <DonorImpactStats />

//       <section className="relative px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
//         <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-rose-100/60 blur-3xl" />
//         <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-red-100/50 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">

//             {/* Registration Form */}
//             <DonorRegistrationCard>
//               <div className="grid md:grid-cols-[235px_minmax(0,1fr)]">

//                 <RegistrationSteps
//                   steps={steps}
//                   step={step}
//                   goToStep={goToStep}
//                 />

//                 {/* Form Content */}

//                     {/* rahul */}

// <div ref={formContentRef} className="min-w-0 p-5 sm:p-7">

//   {/* Step Heading */}
//   <div className="mb-5">
//     <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A91D45]">
//       Donor Registration · Step 0{step + 1} of 04
//     </p>

//     <h3 className="mt-1 text-xl font-extrabold text-[#74152F] sm:text-2xl">
//       {steps[step].title}
//     </h3>

//     <p className="mt-1 text-xs text-[#92747D]">
//       {steps[step].subtitle}. Please fill in the details below.
//     </p>
//   </div>

//   {/* Progress */}
//   <div className="mb-7">
//     <div className="mb-2 flex justify-between text-[10px] font-bold">
//       <span className="text-slate-500">YOUR PROGRESS</span>
//       <span className="text-red-600">
//         {Math.round(((step + 1) / 4) * 100)}% Completed
//       </span>
//     </div>

//     <div className="h-1.5 overflow-hidden rounded-full bg-[#EAD6D8]">
//       <motion.div
//         initial={false}
//         animate={{ width: `${((step + 1) / 4) * 100}%` }}
//         transition={{ duration: 0.4 }}
//         className="h-full rounded-full bg-gradient-to-r from-[#A91D45] to-[#F43F5E]"
//       />
//     </div>
//   </div>

//   <form onSubmit={handleSubmit}>
//     <AnimatePresence mode="wait">
//       <motion.div key={step} {...animation}>

//         {/* STEP 1 - PERSONAL */}
//         {step === 0 && (
//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//             <div className="sm:col-span-2">
//               <Field label="Full Name" name="fullName" icon={FaUser} required>
//                 <input
//                   id="fullName"
//                   className={inputClass("fullName")}
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={updateField}
//                   placeholder="Enter your full name"
//                   autoComplete="name"
//                   maxLength={100}
//                 />
//               </Field>
//             </div>

//             <Field label="Date of Birth" name="dob" icon={FaCalendarAlt} required>
//               <input
//                 id="dob"
//                 className={inputClass("dob")}
//                 name="dob"
//                 type="date"
//                 max={new Date().toISOString().split("T")[0]}
//                 value={formData.dob}
//                 onChange={updateField}
//               />

//               {age !== "" && (
//                 <p className="mt-1 text-xs font-semibold text-red-600">
//                   <FaBirthdayCake className="mr-1 inline" />
//                   Your age: {age} years
//                 </p>
//               )}
//             </Field>

//             <Field label="Gender" name="gender" icon={FaUser} required>
//               <select
//                 id="gender"
//                 className={inputClass("gender")}
//                 name="gender"
//                 value={formData.gender}
//                 onChange={updateField}
//               >
//                 <option value="">Select gender</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//                 <option value="Prefer not to say">Prefer not to say</option>
//               </select>
//             </Field>

//             {/* BLOOD GROUP DROPDOWN */}
//             <div className="sm:col-span-2">
//               <Field
//                 label="Blood Group"
//                 name="bloodGroup"
//                 icon={FaTint}
//                 required
//               >
//                 <select
//                   id="bloodGroup"
//                   className={`${inputClass("bloodGroup")} cursor-pointer`}
//                   name="bloodGroup"
//                   value={formData.bloodGroup}
//                   onChange={updateField}
//                 >
//                   <option value="">Select your blood group</option>
//                   {bloodGroups.map((group) => (
//                     <option key={group} value={group}>
//                       {group}
//                     </option>
//                   ))}
//                 </select>
//                 <ErrorMessage name="bloodGroup" />
//               </Field>
//             </div>

//             <div className="sm:col-span-2">
//               <Field label="Weight (kg)" name="weight" icon={FaWeight} required>
//                 <input
//                   id="weight"
//                   className={inputClass("weight")}
//                   name="weight"
//                   type="number"
//                   min="1"
//                   max="300"
//                   value={formData.weight}
//                   onChange={updateField}
//                   placeholder="Enter your weight in kg"
//                 />
//               </Field>
//             </div>
//           </div>
//         )}

//         {/* STEP 2 - CONTACT */}
//         {step === 1 && (
//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//             <Field label="Mobile Number" name="phone" icon={FaPhoneAlt} required>
//               <div className={`flex h-12 overflow-hidden rounded-xl border ${
//                 errors.phone
//                   ? "border-red-400 bg-red-50"
//                   : "border-slate-200 bg-slate-50"
//               } focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100`}>
//                 <span className="flex items-center border-r border-slate-200 px-3 text-sm font-bold text-slate-600">
//                   +91
//                 </span>
//                 <input
//                   id="phone"
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={(e) =>
//                     updateField({
//                       target: {
//                         name: "phone",
//                         value: e.target.value.replace(/\D/g, "").slice(0, 10),
//                       },
//                     })
//                   }
//                   placeholder="10 digit mobile number"
//                   className="w-full bg-transparent px-3 text-sm outline-none"
//                 />
//               </div>
//             </Field>

//             <Field label="Email Address" name="email" icon={FaEnvelope}>
//               <input
//                 id="email"
//                 className={inputClass("email")}
//                 name="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={updateField}
//                 placeholder="you@example.com"
//               />
//             </Field>

//             <Field label="City" name="city" icon={FaMapMarkerAlt} required>
//               <input
//                 id="city"
//                 className={inputClass("city")}
//                 name="city"
//                 value={formData.city}
//                 onChange={updateField}
//                 placeholder="Enter your city"
//               />
//             </Field>

//             <Field label="District" name="district" icon={FaMapMarkerAlt}>
//               <input
//                 id="district"
//                 className={inputClass("district")}
//                 name="district"
//                 value={formData.district}
//                 onChange={updateField}
//                 placeholder="Enter your district"
//               />
//             </Field>

//             <div className="sm:col-span-2">
//               <Field label="Complete Address" name="address" icon={FaMapMarkerAlt} required>
//                 <textarea
//                   id="address"
//                   className={`${inputClass("address")} h-auto min-h-24 resize-none py-3`}
//                   name="address"
//                   rows={3}
//                   value={formData.address}
//                   onChange={updateField}
//                   placeholder="House number, street, area, city..."
//                 />
//               </Field>
//             </div>

//             <div className="sm:col-span-2">
//               <Field label="Emergency Contact" name="emergencyContact" icon={FaPhoneAlt}>
//                 <input
//                   id="emergencyContact"
//                   className={inputClass("emergencyContact")}
//                   name="emergencyContact"
//                   type="tel"
//                   value={formData.emergencyContact}
//                   onChange={(e) =>
//                     updateField({
//                       target: {
//                         name: "emergencyContact",
//                         value: e.target.value.replace(/\D/g, "").slice(0, 10),
//                       },
//                     })
//                   }
//                   placeholder="Emergency contact mobile number"
//                 />
//               </Field>
//             </div>
//           </div>
//         )}

//         {/* STEP 3 - DONATION */}
//         {step === 2 && (
//           <div className="space-y-5">

//             <div className="rounded-xl border border-red-100 bg-gradient-to-r from-rose-50 to-white p-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-xl text-red-600">
//                   <FaTint />
//                 </div>
//                 <div>
//                   <h4 className="text-sm font-bold text-slate-800">
//                     Donation Preferences
//                   </h4>
//                   <p className="mt-1 text-xs text-slate-500">
//                     Share your previous donation details.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="grid gap-5 sm:grid-cols-2">
//               <Field label="Last Blood Donation Date" name="lastDonation" icon={FaCalendarAlt}>
//                 <input
//                   id="lastDonation"
//                   className={inputClass("lastDonation")}
//                   name="lastDonation"
//                   type="date"
//                   max={new Date().toISOString().split("T")[0]}
//                   value={formData.lastDonation}
//                   onChange={updateField}
//                 />
//                 <p className="mt-1 text-[10px] text-slate-400">
//                   Leave blank if you have never donated.
//                 </p>
//               </Field>

//               <Field label="Preferred Donation Center" name="donationCenter" icon={FaHospital}>
//                 <select
//                   id="donationCenter"
//                   className={inputClass("donationCenter")}
//                   name="donationCenter"
//                   value={formData.donationCenter}
//                   onChange={updateField}
//                 >
//                   <option value="">Select center</option>
//                   <option value="Jabalpur Main Center">Jabalpur Main Center</option>
//                   <option value="City Blood Donation Center">City Blood Donation Center</option>
//                   <option value="Any Available Center">Any Available Center</option>
//                 </select>
//               </Field>
//             </div>

//             <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
//               <h4 className="text-sm font-bold text-slate-800">
//                 Your Donation Details
//               </h4>
//               <div className="mt-4 grid grid-cols-2 gap-3">
//                 {renderReview("Blood Group", formData.bloodGroup, Droplet)}
//                 {renderReview("Last Donation", formData.lastDonation || "First time donor", CalendarDays)}
//                 {renderReview("Donation Center", formData.donationCenter || "Not selected", MapPin)}
//                 {renderReview("City", formData.city, MapPin)}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* STEP 4 - MEDICAL */}
//         {step === 3 && (
//           <div className="space-y-5">

//             <Field label="Existing Health Conditions" name="healthCondition" icon={FaHeartbeat}>
//               <textarea
//                 id="healthCondition"
//                 className={`${inputClass("healthCondition")} h-auto min-h-24 resize-none py-3`}
//                 name="healthCondition"
//                 rows={3}
//                 value={formData.healthCondition}
//                 onChange={updateField}
//                 placeholder="Mention any relevant health condition, if applicable..."
//               />
//             </Field>

//             <Field label="Recent Medication" name="medication" icon={FaStethoscope}>
//               <textarea
//                 id="medication"
//                 className={`${inputClass("medication")} h-auto min-h-20 resize-none py-3`}
//                 name="medication"
//                 rows={2}
//                 value={formData.medication}
//                 onChange={updateField}
//                 placeholder="Mention any current medication, if applicable..."
//               />
//             </Field>

//             <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-4">
//               <div className="mb-4 flex items-center gap-2">
//                 <FaClipboardCheck className="text-red-600" />
//                 <h4 className="text-sm font-black text-slate-800">
//                   Review Your Information
//                 </h4>
//               </div>

//               <div className="grid gap-3 sm:grid-cols-2">
//                 {renderReview("Full Name", formData.fullName, UserRound)}
//                 {renderReview("Blood Group", formData.bloodGroup, Droplet)}
//                 {renderReview("Age", age === "" ? "" : `${age} Years`, FaBirthdayCake)}
//                 {renderReview("Mobile", formData.phone, Phone)}
//                 {renderReview("City", formData.city, MapPin)}
//                 {renderReview("Weight", `${formData.weight} kg`, FaWeight)}
//               </div>
//             </div>

//             <div className={`rounded-xl border p-4 ${
//               errors.consent ? "border-red-300 bg-red-50" : "border-red-100 bg-red-50/70"
//             }`}>
//               <label className="flex cursor-pointer items-start gap-3">
//                 <input
//                   type="checkbox"
//                   name="consent"
//                   checked={formData.consent}
//                   onChange={updateField}
//                   className="mt-1 h-4 w-4 accent-red-600"
//                 />
//                 <span className="text-xs leading-6 text-slate-600">
//                   I confirm that the information provided is accurate and agree to be contacted regarding blood donation. I understand that final eligibility will be assessed by qualified medical staff.
//                 </span>
//               </label>
//               <ErrorMessage name="consent" />
//             </div>

//             <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
//               <FaShieldAlt className="mt-1 shrink-0 text-red-600" />
//               <p className="text-[11px] leading-5 text-slate-500">
//                 Your information should be handled securely and used only for donor registration and related communication according to the applicable privacy policy.
//               </p>
//             </div>

//             {errors.submit && (
//               <p className="text-xs text-red-600">{errors.submit}</p>
//             )}
//           </div>
//         )}

//       </motion.div>
//     </AnimatePresence>

//     {/* NAVIGATION */}
//     <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

//       <button
//         type="button"
//         onClick={goPrevious}
//         disabled={step === 0 || loading}
//         className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
//       >
//         <FaArrowLeft />
//         Back
//       </button>

//       {step < 3 ? (
//         <motion.button
//           whileHover={reduceMotion ? {} : { scale: 1.03 }}
//           whileTap={reduceMotion ? {} : { scale: 0.97 }}
//           type="button"
//           onClick={goNext}
//           className="flex min-h-11 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-7 py-3 text-xs font-black text-white shadow-lg shadow-red-200 transition hover:shadow-red-300"
//         >
//           Next Step
//           <FaArrowRight />
//         </motion.button>
//       ) : (
//         <motion.button
//           whileHover={reduceMotion ? {} : { scale: 1.03 }}
//           whileTap={reduceMotion ? {} : { scale: 0.97 }}
//           type="submit"
//           disabled={loading}
//           className="flex min-h-11 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 px-7 py-3 text-xs font-black text-white shadow-lg shadow-red-200 transition hover:shadow-red-300 disabled:opacity-60"
//         >
//           {loading ? "Submitting..." : "Register as Donor"}
//           <FaCheckCircle />
//         </motion.button>
//       )}
//     </div>
//   </form>
// </div>

//                     {/* rahul */}


                
//               </div>
//             </DonorRegistrationCard>

//             {/* RIGHT SIDEBAR */}
//             <DonorSidebar />
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }




"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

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
  FaHospital,
  FaClipboardCheck,
  FaExclamationCircle,
  FaStethoscope,
} from "react-icons/fa";

import {
  UserRound,
  Phone,
  Droplet,
  HeartPulse,
  CalendarDays,
  MapPin,
} from "lucide-react";

import HeroSection from "@/app/components/website/common/HeroSection";
import DonorImpactStats from "./components/DonorImpactStats";
import DonorRegistrationCard from "./components/DonorRegistrationCard";
import RegistrationSteps from "./components/RegistrationSteps";
import DonorSidebar from "./components/DonorSidebar";

// ======================================================
// CONSTANTS
// ======================================================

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

const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

// ======================================================
// FIELD COMPONENT - OUTSIDE MAIN COMPONENT
// IMPORTANT: Prevents input remounting on every keystroke
// ======================================================

const ErrorMessage = ({ name, errors }) => {
  if (!errors?.[name]) return null;

  return (
    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
      <FaExclamationCircle />
      {errors[name]}
    </p>
  );
};

const Field = ({
  label,
  name,
  icon: Icon,
  children,
  required = false,
  errors,
}) => {
  return (
    <div className="min-w-0">
      <label
        htmlFor={name}
        className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700"
      >
        {Icon && <Icon className="text-red-500" />}

        {label}

        {required && (
          <span className="text-red-600">*</span>
        )}
      </label>

      {children}

      <ErrorMessage name={name} errors={errors} />
    </div>
  );
};

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function DonorRegistration() {
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const formContentRef = useRef(null);

  // ======================================================
  // AUTO FOCUS ONLY WHEN STEP CHANGES
  // Never focus inputs during typing
  // ======================================================

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const firstField = formContentRef.current?.querySelector(
        'input:not([type="checkbox"]):not([type="hidden"]), select, textarea'
      );

      firstField?.focus({ preventScroll: true });
    });

    return () => cancelAnimationFrame(frame);
  }, [step]);

  // ======================================================
  // AGE CALCULATION
  // ======================================================

  const age = useMemo(() => {
    if (!formData.dob) return "";

    const birth = new Date(formData.dob + "T00:00:00");
    const today = new Date();

    if (Number.isNaN(birth.getTime()) || birth > today) {
      return "";
    }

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

  // ======================================================
  // ANIMATION
  // ======================================================

  const animation = {
    initial: reduceMotion ? false : { opacity: 0, x: 25 },
    animate: { opacity: 1, x: 0 },
    exit: reduceMotion ? {} : { opacity: 0, x: -25 },
    transition: {
      duration: reduceMotion ? 0 : 0.3,
    },
  };

  // ======================================================
  // INPUT STYLING
  // ======================================================

  const inputClass = (name) =>
    `h-12 w-full rounded-xl border ${
      errors[name]
        ? "border-red-400 bg-red-50"
        : "border-slate-200 bg-slate-50"
    } px-4 text-sm text-slate-700 outline-none transition-all
    placeholder:text-slate-400
    focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100`;

  // ======================================================
  // UPDATE FIELD
  // ======================================================

  const updateField = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      submit: "",
    }));
  };

  // ======================================================
  // VALIDATION
  // ======================================================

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
        newErrors.dob =
          "Registration requires an age between 18 and 65.";
      }

      if (!formData.bloodGroup) {
        newErrors.bloodGroup =
          "Please select your blood group.";
      }

      if (!formData.weight || Number(formData.weight) <= 0) {
        newErrors.weight = "Please enter a valid weight.";
      }
    }

    if (currentStep === 1) {
      if (!/^[6-9]\d{9}$/.test(formData.phone)) {
        newErrors.phone =
          "Enter a valid 10-digit Indian mobile number.";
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
        newErrors.emergencyContact =
          "Enter a valid 10-digit mobile number.";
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
          newErrors.lastDonation =
            "Please enter a valid past date.";
        }
      }
    }

    if (currentStep === 3) {
      if (!formData.consent) {
        newErrors.consent =
          "Please accept the declaration to continue.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ======================================================
  // NAVIGATION
  // ======================================================

  const goNext = () => {
    if (!validateStep()) return;

    setStep((prev) => Math.min(prev + 1, 3));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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

  // ======================================================
  // SUBMIT
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(3)) return;

    setLoading(true);

    try {
      // Connect your actual API here.

      // const response = await fetch("/api/donors/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ ...formData, age }),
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

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      setErrors({
        submit: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // REVIEW CARD
  // ======================================================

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

  // ======================================================
  // SUCCESS SCREEN
  // ======================================================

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
              type="button"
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

  // ======================================================
  // MAIN PAGE
  // ======================================================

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

      <DonorImpactStats />

      <section className="relative px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-rose-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-red-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">

            {/* REGISTRATION FORM */}

            <DonorRegistrationCard>

              <div className="grid md:grid-cols-[235px_minmax(0,1fr)]">

                <RegistrationSteps
                  steps={steps}
                  step={step}
                  goToStep={goToStep}
                />

                {/* FORM CONTENT */}

                <div
                  ref={formContentRef}
                  className="min-w-0 p-5 sm:p-7"
                >

                  {/* STEP HEADING */}

                  {/* <div className="mb-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A91D45]">
                      Donor Registration · Step 0{step + 1} of 04
                    </p>

                    <h3 className="mt-1 text-xl font-extrabold text-[#74152F] sm:text-2xl">
                      {steps[step].title}
                    </h3>

                    <p className="mt-1 text-xs text-[#92747D]">
                      {steps[step].subtitle}. Please fill in the details below.
                    </p>
                  </div> */}

                  {/* PROGRESS */}

                  {/* <div className="mb-7">
                    <div className="mb-2 flex justify-between text-[10px] font-bold">
                      <span className="text-slate-500">
                        YOUR PROGRESS
                      </span>

                      <span className="text-red-600">
                        {Math.round(((step + 1) / 4) * 100)}% Completed
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-[#EAD6D8]">
                      <motion.div
                        initial={false}
                        animate={{
                          width: `${((step + 1) / 4) * 100}%`,
                        }}
                        transition={{ duration: 0.4 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#A91D45] to-[#F43F5E]"
                      />
                    </div>
                  </div> */}


{/* STEP HEADING + CIRCULAR PROGRESS */}
<div className="mb-6 flex items-center justify-between gap-4">
  <div className="min-w-0">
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

  {/* CIRCULAR PROGRESS */}
  <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center">
    <svg
      className="h-full w-full -rotate-90"
      viewBox="0 0 80 80"
    >
      <circle
        cx="40"
        cy="40"
        r="34"
        stroke="#F5DDE3"
        strokeWidth="6"
        fill="none"
      />

      <motion.circle
        cx="40"
        cy="40"
        r="34"
        stroke="url(#progressGradient)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={2 * Math.PI * 34}
        initial={false}
        animate={{
          strokeDashoffset:
            2 * Math.PI * 34 * (1 - (step + 1) / 4),
        }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />

      <defs>
        <linearGradient
          id="progressGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#A91D45" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>
      </defs>
    </svg>

    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <motion.span
        key={step}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-lg font-black text-[#A91D45]"
      >
        {Math.round(((step + 1) / 4) * 100)}%
      </motion.span>

      <span className="text-[8px] font-bold uppercase tracking-wider text-[#92747D]">
        Progress
      </span>
    </div>
  </div>
</div>


                  <form onSubmit={handleSubmit}>

                    <AnimatePresence mode="wait">

                      <motion.div key={step} {...animation}>

                        {/* =================================
                            STEP 1 - PERSONAL INFORMATION
                        ================================= */}

                        {step === 0 && (
                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div className="sm:col-span-2">
                              <Field
                                label="Full Name"
                                name="fullName"
                                icon={FaUser}
                                required
                                errors={errors}
                              >
                                <input
                                  id="fullName"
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
                              errors={errors}
                            >
                              <input
                                id="dob"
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
                              errors={errors}
                            >
                              <select
                                id="gender"
                                className={`${inputClass("gender")} cursor-pointer`}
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

                            {/* BLOOD GROUP DROPDOWN */}

                            <div className="sm:col-span-2">
                              <Field
                                label="Blood Group"
                                name="bloodGroup"
                                icon={FaTint}
                                required
                                errors={errors}
                              >
                                <select
                                  id="bloodGroup"
                                  className={`${inputClass("bloodGroup")} cursor-pointer font-bold`}
                                  name="bloodGroup"
                                  value={formData.bloodGroup}
                                  onChange={updateField}
                                >
                                  <option value="">
                                    Select your blood group
                                  </option>

                                  {bloodGroups.map((group) => (
                                    <option key={group} value={group}>
                                      {group}
                                    </option>
                                  ))}
                                </select>
                              </Field>
                            </div>

                            <div className="sm:col-span-2">
                              <Field
                                label="Weight (kg)"
                                name="weight"
                                icon={FaWeight}
                                required
                                errors={errors}
                              >
                                <input
                                  id="weight"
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

                        {/* =================================
                            STEP 2 - CONTACT INFORMATION
                        ================================= */}

                        {step === 1 && (
                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <Field
                              label="Mobile Number"
                              name="phone"
                              icon={FaPhoneAlt}
                              required
                              errors={errors}
                            >
                              <div className={`flex h-12 overflow-hidden rounded-xl border ${
                                errors.phone
                                  ? "border-red-400 bg-red-50"
                                  : "border-slate-200 bg-slate-50"
                              } focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100`}>
                                <span className="flex items-center border-r border-slate-200 px-3 text-sm font-bold text-slate-600">
                                  +91
                                </span>

                                <input
                                  id="phone"
                                  type="tel"
                                  name="phone"
                                  value={formData.phone}
                                  onChange={(e) =>
                                    updateField({
                                      target: {
                                        name: "phone",
                                        value: e.target.value.replace(/\D/g, "").slice(0, 10),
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
                              errors={errors}
                            >
                              <input
                                id="email"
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
                              errors={errors}
                            >
                              <input
                                id="city"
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
                              errors={errors}
                            >
                              <input
                                id="district"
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
                                errors={errors}
                              >
                                <textarea
                                  id="address"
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
                                errors={errors}
                              >
                                <input
                                  id="emergencyContact"
                                  className={inputClass("emergencyContact")}
                                  name="emergencyContact"
                                  type="tel"
                                  value={formData.emergencyContact}
                                  onChange={(e) =>
                                    updateField({
                                      target: {
                                        name: "emergencyContact",
                                        value: e.target.value.replace(/\D/g, "").slice(0, 10),
                                      },
                                    })
                                  }
                                  placeholder="Emergency contact mobile number"
                                />
                              </Field>
                            </div>

                          </div>
                        )}

                        {/* =================================
                            STEP 3 - DONATION INFORMATION
                        ================================= */}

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
                                errors={errors}
                              >
                                <input
                                  id="lastDonation"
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
                                errors={errors}
                              >
                                <select
                                  id="donationCenter"
                                  className={`${inputClass("donationCenter")} cursor-pointer`}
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

                        {/* =================================
                            STEP 4 - MEDICAL INFORMATION
                        ================================= */}

                        {step === 3 && (
                          <div className="space-y-5">

                            <Field
                              label="Existing Health Conditions"
                              name="healthCondition"
                              icon={FaHeartbeat}
                              errors={errors}
                            >
                              <textarea
                                id="healthCondition"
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
                              errors={errors}
                            >
                              <textarea
                                id="medication"
                                className={`${inputClass("medication")} h-auto min-h-20 resize-none py-3`}
                                name="medication"
                                rows={2}
                                value={formData.medication}
                                onChange={updateField}
                                placeholder="Mention any current medication, if applicable..."
                              />
                            </Field>

                            {/* REVIEW INFORMATION */}

                            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-4">

                              <div className="mb-4 flex items-center gap-2">
                                <FaClipboardCheck className="text-red-600" />

                                <h4 className="text-sm font-black text-slate-800">
                                  Review Your Information
                                </h4>
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">

                                {renderReview(
                                  "Full Name",
                                  formData.fullName,
                                  UserRound
                                )}

                                {renderReview(
                                  "Blood Group",
                                  formData.bloodGroup,
                                  Droplet
                                )}

                                {renderReview(
                                  "Age",
                                  age === "" ? "" : `${age} Years`,
                                  FaBirthdayCake
                                )}

                                {renderReview(
                                  "Mobile",
                                  formData.phone,
                                  Phone
                                )}

                                {renderReview(
                                  "City",
                                  formData.city,
                                  MapPin
                                )}

                                {renderReview(
                                  "Weight",
                                  `${formData.weight} kg`,
                                  FaWeight
                                )}

                              </div>
                            </div>

                            {/* DECLARATION */}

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

                              <ErrorMessage
                                name="consent"
                                errors={errors}
                              />
                            </div>

                            {/* PRIVACY */}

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

                    {/* =================================
                        NAVIGATION BUTTONS
                    ================================= */}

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

            </DonorRegistrationCard>

            {/* RIGHT SIDEBAR */}

            <DonorSidebar />

          </div>
        </div>
      </section>
    </main>
  );
}
