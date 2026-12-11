
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Droplet, HeartPulse, X, ArrowRight, ArrowLeft,
  UserRound, Phone, CalendarDays, MapPin, Mail,
  Weight, Heart, ShieldCheck, CheckCircle2,
  HandHeart, Hospital, Users, ClipboardCheck,
  Stethoscope, Cake, Check
} from "lucide-react";

const sections = [
  { title: "Personal Information", subtitle: "Basic personal details", icon: UserRound },
  { title: "Contact Information", subtitle: "Contact and location details", icon: Phone },
  { title: "Donation Information", subtitle: "Your donation preferences", icon: Droplet },
  { title: "Medical Information", subtitle: "Health details and review", icon: HeartPulse },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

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

const inputClass =
  "w-full rounded-xl border border-red-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50";

function Field({ label, icon: Icon, required, children }) {
  return (
    <div className="min-w-0">
      <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
        {Icon && <Icon className="h-3.5 w-3.5 text-red-600" />}
        {label}
        {required && <span className="text-red-600">*</span>}
      </label>
      {children}
    </div>
  );
}

function calculateAge(dob) {
  if (!dob) return "";
  const birth = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birth.getFullYear();
  const month = today.getMonth() - birth.getMonth();

  if (
    month < 0 ||
    (month === 0 && today.getDate() < birth.getDate())
  ) age--;

  return age >= 0 ? age : "";
}

export default function DonorRegistrationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const reduceMotion = useReducedMotion();
  const age = calculateAge(formData.dob);

  const updateField = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleClose = () => {
    if (loading) return;
    onClose();
    setStep(0);
    setFormData(initialData);
    setErrors({});
    setSubmitted(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const validateStep = () => {
    const newErrors = {};

    if (step === 0) {
      if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
      if (!formData.gender) newErrors.gender = "Please select gender";
      if (!formData.dob) newErrors.dob = "Date of birth is required";
      else if (age === "" || age < 18 || age > 65)
        newErrors.dob = "Donor age should be between 18 and 65 years";

      if (!formData.bloodGroup) newErrors.bloodGroup = "Select blood group";
      if (!formData.weight) newErrors.weight = "Weight is required";
      else if (+formData.weight < 45 || +formData.weight > 300)
        newErrors.weight = "Please enter a valid weight (minimum 45 kg)";
    }

    if (step === 1) {
      if (!/^[6-9]\d{9}$/.test(formData.phone))
        newErrors.phone = "Enter a valid 10-digit mobile number";
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = "Enter a valid email address";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.address.trim()) newErrors.address = "Address is required";
    }

    if (step === 3) {
      if (!formData.consent)
        newErrors.consent = "Please accept the declaration";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setStep((prev) => Math.min(prev + 1, 3));
  };

  const handlePrevious = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep()) return;

    setLoading(true);

    try {
      // API integration:
      // const response = await fetch("/api/donors", {
      //   method: "POST",
      //   body: (() => {
      //     const data = new FormData();
      //     Object.entries(formData).forEach(([key, value]) =>
      //       data.append(key, String(value))
      //     );
      //     return data;
      //   })(),
      // });
      //
      // if (!response.ok) throw new Error("Registration failed");

      console.log("Donor Registration Data:", formData);
      setSubmitted(true);
    } catch (error) {
      setErrors({ submit: error.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  const animation = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.25 },
      };

  if (!isOpen) return null;

  const benefits = [
    { icon: CalendarDays, title: "Donation Camp Updates", text: "Stay informed about upcoming camps." },
    { icon: Droplet, title: "Blood Requests", text: "Get relevant donation requests." },
    { icon: Users, title: "Donor Community", text: "Join our life-saving community." },
    { icon: ShieldCheck, title: "Medical Guidance", text: "Get guidance from our team." },
  ];

  const reviewItems = [
    ["Full Name", formData.fullName, UserRound],
    ["Blood Group", formData.bloodGroup, Droplet],
    ["Age", age === "" ? "" : `${age} Years`, Cake],
    ["Mobile", formData.phone, Phone],
    ["City", formData.city, MapPin],
    ["Weight", formData.weight ? `${formData.weight} kg` : "", Weight],
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-2 backdrop-blur-md sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative my-auto w-full max-w-[1250px] overflow-hidden rounded-3xl border border-red-100 bg-[#FFFCFC] shadow-2xl"
      >
        <button
          onClick={handleClose}
          disabled={loading}
          aria-label="Close registration"
          className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-red-100 bg-white text-red-600 shadow-sm transition hover:bg-red-50"
        >
          <X size={18} />
        </button>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">

          {/* Main Form */}
          <div className="min-w-0 overflow-hidden bg-white">

            {/* Header */}
            <div className="relative overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-rose-500 px-6 py-7 text-white sm:px-9">
              <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute bottom-[-80px] right-52 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest">
                    <Heart size={13} /> Save Lives
                  </span>

                  <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                    Donor Registration
                  </h2>

                  <p className="mt-2 text-xs text-red-100 sm:text-sm">
                    Become a hero. Give blood, save lives.
                  </p>
                </div>

                <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
                  <Droplet size={34} className="fill-white" />
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="px-5 pt-7 sm:px-9">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[10px] font-black tracking-widest text-slate-500">
                  REGISTRATION PROGRESS
                </span>
                <span className="text-xs font-black text-red-600">
                  {Math.round(((step + 1) / 4) * 100)}% Completed
                </span>
              </div>

              <div className="relative mb-8">
                <div className="absolute left-0 right-0 top-5 h-1.5 rounded-full bg-slate-100" />

                <motion.div
                  initial={false}
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-0 top-5 h-1.5 rounded-full bg-gradient-to-r from-red-700 to-rose-500"
                />

                <div className="relative grid grid-cols-4">
                  {sections.map((item, index) => {
                    const Icon = item.icon;
                    const active = step === index;
                    const completed = step > index;

                    return (
                      <div key={item.title} className="flex flex-col items-center text-center">
                        <motion.div
                          animate={{ scale: active ? 1.1 : 1 }}
                          className={`z-10 flex h-10 w-10 items-center justify-center rounded-xl border-2 transition ${
                            completed
                              ? "border-red-600 bg-red-600 text-white"
                              : active
                                ? "border-red-600 bg-white text-red-600 shadow-lg shadow-red-100"
                                : "border-slate-200 bg-white text-slate-400"
                          }`}
                        >
                          {completed ? <Check size={18} /> : <Icon size={17} />}
                        </motion.div>

                        <p className={`mt-2 text-[9px] font-black sm:text-[11px] ${
                          active || completed ? "text-red-700" : "text-slate-400"
                        }`}>
                          {["Personal", "Contact", "Donation", "Medical"][index]}
                        </p>
                        <p className="mt-1 hidden text-[9px] text-slate-400 sm:block">
                          Step 0{index + 1}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Form */}
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-12 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={46} />
                </div>
                <h3 className="mt-5 text-2xl font-black text-slate-800">
                  Registration Successful!
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                  Thank you for registering as a blood donor. Your willingness to donate can help save lives.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-7 rounded-xl bg-gradient-to-r from-red-700 to-rose-500 px-8 py-3 text-sm font-bold text-white shadow-lg"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="min-h-[410px] px-5 pb-7 sm:px-9">

                  <AnimatePresence mode="wait">
                    <motion.div key={step} {...animation}>

                      {/* STEP 1 */}
                      {step === 0 && (
                        <div>
                          <div className="mb-6">
                            <h3 className="text-xl font-black text-slate-900">Personal Information</h3>
                            <p className="mt-1 text-xs text-slate-500">Please provide your basic personal details.</p>
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                              <Field label="Full Name" icon={UserRound} required>
                                <input name="fullName" value={formData.fullName} onChange={updateField} placeholder="Enter your full name" maxLength={100} className={inputClass} />
                                {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                              </Field>
                            </div>

                            <Field label="Gender" icon={UserRound} required>
                              <select name="gender" value={formData.gender} onChange={updateField} className={inputClass}>
                                <option value="">Select Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                                <option>Prefer not to say</option>
                              </select>
                              {errors.gender && <p className="mt-1 text-xs text-red-600">{errors.gender}</p>}
                            </Field>

                            <Field label="Date of Birth" icon={CalendarDays} required>
                              <input type="date" name="dob" value={formData.dob} max={new Date().toISOString().split("T")[0]} onChange={updateField} className={inputClass} />
                              {age !== "" && <p className="mt-1 text-xs font-semibold text-red-600"><Cake size={13} className="mr-1 inline" /> Your age: {age} years</p>}
                              {errors.dob && <p className="mt-1 text-xs text-red-600">{errors.dob}</p>}
                            </Field>

                            <div className="sm:col-span-2">
                              <Field label="Blood Group" icon={Droplet} required>
                                <div className="grid grid-cols-4 gap-3">
                                  {bloodGroups.map((group) => (
                                    <motion.button
                                      key={group}
                                      type="button"
                                      whileHover={reduceMotion ? {} : { y: -3 }}
                                      whileTap={reduceMotion ? {} : { scale: 0.94 }}
                                      onClick={() => {
                                        setFormData((prev) => ({ ...prev, bloodGroup: group }));
                                        setErrors((prev) => ({ ...prev, bloodGroup: "" }));
                                      }}
                                      className={`relative flex h-14 items-center justify-center rounded-xl border-2 transition ${
                                        formData.bloodGroup === group
                                          ? "border-red-600 bg-red-50 shadow-md shadow-red-100"
                                          : "border-slate-100 bg-slate-50 hover:border-red-200"
                                      }`}
                                    >
                                      <span className={`text-lg font-black ${formData.bloodGroup === group ? "text-red-700" : "text-slate-600"}`}>
                                        {group}
                                      </span>
                                      {formData.bloodGroup === group && <CheckCircle2 size={13} className="absolute right-1 top-1 text-red-600" />}
                                    </motion.button>
                                  ))}
                                </div>
                                {errors.bloodGroup && <p className="mt-1 text-xs text-red-600">{errors.bloodGroup}</p>}
                              </Field>
                            </div>

                            <div className="sm:col-span-2">
                              <Field label="Weight (kg)" icon={Weight} required>
                                <input type="number" name="weight" min="1" max="300" value={formData.weight} onChange={updateField} placeholder="Enter your weight in kg" className={inputClass} />
                                {errors.weight && <p className="mt-1 text-xs text-red-600">{errors.weight}</p>}
                              </Field>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 2 */}
                      {step === 1 && (
                        <div>
                          <div className="mb-6">
                            <h3 className="text-xl font-black text-slate-900">Contact Information</h3>
                            <p className="mt-1 text-xs text-slate-500">Enter your contact and location details.</p>
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Mobile Number" icon={Phone} required>
                              <div className="flex overflow-hidden rounded-xl border border-red-100 bg-white focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-50">
                                <span className="flex items-center border-r border-red-100 px-3 text-sm font-bold text-slate-600">+91</span>
                                <input type="tel" name="phone" value={formData.phone} onChange={(e) => updateField({ target: { name: "phone", value: e.target.value.replace(/\D/g, "").slice(0, 10) } })} placeholder="10 digit mobile number" className="w-full bg-transparent px-3 py-3 text-sm outline-none" />
                              </div>
                              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                            </Field>

                            <Field label="Email Address" icon={Mail}>
                              <input type="email" name="email" value={formData.email} onChange={updateField} placeholder="example@email.com" className={inputClass} />
                              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                            </Field>

                            <Field label="City" icon={MapPin} required>
                              <input name="city" value={formData.city} onChange={updateField} placeholder="Enter your city" className={inputClass} />
                              {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                            </Field>

                            <Field label="District" icon={MapPin}>
                              <input name="district" value={formData.district} onChange={updateField} placeholder="Enter your district" className={inputClass} />
                            </Field>

                            <div className="sm:col-span-2">
                              <Field label="Full Address" icon={MapPin} required>
                                <textarea rows={3} name="address" value={formData.address} onChange={updateField} placeholder="House number, street, area, city..." className={`${inputClass} resize-none`} />
                                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                              </Field>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 3 */}
                      {step === 2 && (
                        <div>
                          <div className="mb-6">
                            <h3 className="text-xl font-black text-slate-900">Donation Information</h3>
                            <p className="mt-1 text-xs text-slate-500">Share your previous donation and preferences.</p>
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Last Blood Donation Date" icon={CalendarDays}>
                              <input type="date" name="lastDonation" max={new Date().toISOString().split("T")[0]} value={formData.lastDonation} onChange={updateField} className={inputClass} />
                              <p className="mt-2 text-[10px] text-slate-400">Leave blank if you have never donated blood.</p>
                            </Field>

                            <Field label="Preferred Donation Center" icon={Hospital}>
                              <select name="donationCenter" value={formData.donationCenter} onChange={updateField} className={inputClass}>
                                <option value="">Select center</option>
                                <option value="Jabalpur Main Center">Jabalpur Main Center</option>
                                <option value="City Blood Donation Center">City Blood Donation Center</option>
                                <option value="Any Available Center">Any Available Center</option>
                              </select>
                            </Field>

                            <div className="sm:col-span-2">
                              <Field label="Emergency Contact Number" icon={Phone}>
                                <input type="tel" name="emergencyContact" value={formData.emergencyContact} onChange={(e) => updateField({ target: { name: "emergencyContact", value: e.target.value.replace(/\D/g, "").slice(0, 10) } })} placeholder="10 digit emergency contact number" className={inputClass} />
                              </Field>
                            </div>
                          </div>

                          <div className="mt-6 rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-5">
                            <div className="flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-600">
                                <HeartPulse size={22} />
                              </div>
                              <div>
                                <h4 className="text-sm font-black text-slate-800">Your Donation Makes a Difference</h4>
                                <p className="mt-1 text-xs text-slate-500">One donation can help save lives.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 4 */}
                      {step === 3 && (
                        <div>
                          <div className="mb-6">
                            <h3 className="text-xl font-black text-slate-900">Medical Information</h3>
                            <p className="mt-1 text-xs text-slate-500">Share relevant health details for medical review.</p>
                          </div>

                          <div className="space-y-5">
                            <Field label="Existing Health Conditions" icon={HeartPulse}>
                              <textarea rows={3} name="healthCondition" value={formData.healthCondition} onChange={updateField} placeholder="Mention any relevant health condition, if applicable..." className={`${inputClass} resize-none`} />
                            </Field>

                            <Field label="Recent Medication (Optional)" icon={Stethoscope}>
                              <textarea rows={2} name="medication" value={formData.medication} onChange={updateField} placeholder="Mention any current medication, if applicable..." className={`${inputClass} resize-none`} />
                            </Field>

                            {/* Review */}
                            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-4 sm:p-5">
                              <div className="mb-4 flex items-center gap-2">
                                <ClipboardCheck className="text-red-600" size={19} />
                                <h4 className="text-sm font-black text-slate-800">Review Your Information</h4>
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">
                                {reviewItems.map(([label, value, Icon]) => (
                                  <div key={label} className="flex min-w-0 items-center gap-2 rounded-xl border border-white bg-white/80 p-3">
                                    <Icon size={16} className="shrink-0 text-red-600" />
                                    <div className="min-w-0">
                                      <p className="text-[10px] text-slate-400">{label}</p>
                                      <p className="truncate text-xs font-bold text-slate-700">{value || "Not provided"}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Consent */}
                            <div className={`rounded-xl border p-4 ${errors.consent ? "border-red-300 bg-red-50" : "border-red-100 bg-red-50/70"}`}>
                              <label className="flex cursor-pointer items-start gap-3">
                                <input type="checkbox" name="consent" checked={formData.consent} onChange={updateField} className="mt-1 h-4 w-4 shrink-0 accent-red-600" />
                                <span className="text-xs leading-6 text-slate-600">
                                  I confirm that the information provided is accurate and agree to be contacted regarding blood donation. I understand that final eligibility will be assessed by qualified medical staff.
                                </span>
                              </label>
                              {errors.consent && <p className="mt-2 text-xs text-red-600">{errors.consent}</p>}
                            </div>

                            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                              <ShieldCheck className="mt-1 shrink-0 text-red-600" size={19} />
                              <p className="text-[11px] leading-5 text-slate-500">
                                Your information should be handled securely and used only for donor registration and related communication, according to the applicable privacy policy.
                              </p>
                            </div>

                            {errors.submit && <p className="text-xs text-red-600">{errors.submit}</p>}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between gap-3 border-t border-red-50 bg-slate-50/80 px-5 py-5 sm:px-9">
                  <button type="button" onClick={step === 0 ? handleClose : handlePrevious} disabled={loading} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600 disabled:opacity-40">
                    {step === 0 ? "Cancel" : <><ArrowLeft size={15} /> Back</>}
                  </button>

                  {step < 3 ? (
                    <motion.button whileHover={reduceMotion ? {} : { scale: 1.03 }} whileTap={reduceMotion ? {} : { scale: 0.97 }} type="button" onClick={handleNext} className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-500 px-6 py-3 text-xs font-black text-white shadow-lg shadow-red-200">
                      Continue <ArrowRight size={16} />
                    </motion.button>
                  ) : (
                    <motion.button whileHover={reduceMotion ? {} : { scale: 1.03 }} whileTap={reduceMotion ? {} : { scale: 0.97 }} type="submit" disabled={loading} className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-rose-500 px-6 py-3 text-xs font-black text-white shadow-lg shadow-red-200 disabled:opacity-60">
                      {loading ? "Submitting..." : "Register as Donor"}
                      <CheckCircle2 size={16} />
                    </motion.button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="hidden space-y-5 bg-[#FFFAFA] p-5 lg:block">

            {/* Impact Card */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-rose-500 p-6 text-white shadow-xl shadow-red-200/50"
            >
              <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[25px] border-white/10" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <HandHeart size={26} />
                </div>
                <h3 className="mt-5 text-xl font-black">Every Drop Matters.</h3>
                <p className="mt-3 text-xs leading-6 text-red-100">
                  Your willingness to donate can bring hope to patients and families during difficult moments.
                </p>
                <div className="mt-6 flex items-center gap-2 border-t border-white/20 pt-5">
                  <Heart size={16} className="text-red-200" />
                  <span className="text-xs font-bold">Be Someone's Lifesaver</span>
                </div>
              </div>
            </motion.div>

            {/* Benefits */}
            <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
              <h3 className="mb-5 flex items-center gap-2 text-sm font-black text-slate-900">
                <CheckCircle2 className="text-red-600" size={18} />
                Why Register With Us?
              </h3>

              {benefits.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="mb-4 flex items-start gap-3 last:mb-0"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
                      <p className="mt-1 text-[11px] leading-5 text-slate-500">{item.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Help */}
            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <Hospital size={20} />
              </div>
              <h3 className="mt-4 text-sm font-black text-slate-900">Need Registration Help?</h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Our blood bank team is available to help you with registration and donation-related queries.
              </p>
              <a href="tel:+919575300110" className="mt-4 inline-flex items-center gap-2 text-xs font-black text-red-700 hover:text-red-900">
                <Phone size={14} /> Contact Our Team <ArrowRight size={14} />
              </a>
            </div>

            {/* Trust */}
            <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
              <ShieldCheck className="text-xl text-emerald-600" size={22} />
              <div>
                <p className="text-xs font-bold text-slate-800">Privacy Matters</p>
                <p className="text-[10px] text-slate-500">Your details deserve secure handling.</p>
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
}
