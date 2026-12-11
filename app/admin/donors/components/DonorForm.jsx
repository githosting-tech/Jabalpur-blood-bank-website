
// "use client";

// import { useState } from "react";
// import { UserPlus, Droplet } from "lucide-react";

// const initialForm = {
//   fullName: "",
//   gender: "",
//   dob: "",
//   bloodGroup: "",
//   phone: "",
//   email: "",
//   city: "",
//   address: "",
//   weight: "",
//   lastDonation: "",
//   healthCondition: "",
// };

// export default function DonorForm({
//   onSubmit,
//   onCancel,
//   initialData,
// }) {
//   const [formData, setFormData] = useState(() => ({
//     ...initialForm,
//     ...initialData,
//   }));

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newErrors = {};

//     if (!formData.fullName.trim())
//       newErrors.fullName = "Name is required";

//     if (!formData.phone.trim())
//       newErrors.phone = "Mobile number is required";
//     else if (!/^[6-9]\d{9}$/.test(formData.phone))
//       newErrors.phone = "Enter a valid 10-digit mobile number";

//     if (!formData.bloodGroup)
//       newErrors.bloodGroup = "Select blood group";

//     if (!formData.gender)
//       newErrors.gender = "Select gender";

//     if (!formData.dob)
//       newErrors.dob = "Date of birth is required";

//     if (!formData.city.trim())
//       newErrors.city = "City is required";

//     if (Object.keys(newErrors).length) {
//       setErrors(newErrors);
//       return;
//     }

//     onSubmit(formData);
//   };

//   const inputClass =
//     "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white";

//   const fields = [
//     {
//       label: "Full Name",
//       name: "fullName",
//       placeholder: "Enter full name",
//       required: true,
//     },
//     {
//       label: "Date of Birth",
//       name: "dob",
//       type: "date",
//       required: true,
//     },
//     {
//       label: "Mobile Number",
//       name: "phone",
//       placeholder: "Enter 10 digit mobile number",
//       required: true,
//     },
//     {
//       label: "Email Address",
//       name: "email",
//       type: "email",
//       placeholder: "Enter email address",
//     },
//     {
//       label: "City",
//       name: "city",
//       placeholder: "Enter city",
//       required: true,
//     },
//     {
//       label: "Weight (KG)",
//       name: "weight",
//       type: "number",
//       placeholder: "Enter weight",
//     },
//     {
//       label: "Last Donation Date",
//       name: "lastDonation",
//       type: "date",
//     },
//   ];

//   return (
//     <form onSubmit={handleSubmit} className="p-5">
//       <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-3">
//         <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
//           <Droplet size={21} />
//         </div>
//         <div>
//           <h3 className="text-sm font-bold text-gray-800">
//             Donor Information
//           </h3>
//           <p className="mt-0.5 text-xs text-gray-400">
//             Enter personal and contact details
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         {fields.slice(0, 2).map((field) => (
//           <div key={field.name}>
//             <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//               {field.label} {field.required && <span className="text-red-500">*</span>}
//             </label>
//             <input
//               {...field}
//               value={formData[field.name]}
//               onChange={handleChange}
//               className={inputClass}
//             />
//             {errors[field.name] && (
//               <p className="mt-1 text-xs text-red-500">
//                 {errors[field.name]}
//               </p>
//             )}
//           </div>
//         ))}

//         <div>
//           <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//             Gender *
//           </label>
//           <select
//             name="gender"
//             value={formData.gender}
//             onChange={handleChange}
//             className={inputClass}
//           >
//             <option value="">Select Gender</option>
//             {["Male", "Female", "Other"].map((v) => (
//               <option key={v} value={v}>{v}</option>
//             ))}
//           </select>
//           {errors.gender && <p className="mt-1 text-xs text-red-500">{errors.gender}</p>}
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//             Blood Group *
//           </label>
//           <select
//             name="bloodGroup"
//             value={formData.bloodGroup}
//             onChange={handleChange}
//             className={inputClass}
//           >
//             <option value="">Select Blood Group</option>
//             {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((v) => (
//               <option key={v} value={v}>{v}</option>
//             ))}
//           </select>
//           {errors.bloodGroup && <p className="mt-1 text-xs text-red-500">{errors.bloodGroup}</p>}
//         </div>

//         {fields.slice(2).map((field) => (
//           <div key={field.name}>
//             <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//               {field.label} {field.required && <span className="text-red-500">*</span>}
//             </label>
//             <input
//               {...field}
//               value={formData[field.name]}
//               onChange={handleChange}
//               className={inputClass}
//             />
//             {errors[field.name] && (
//               <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>
//             )}
//           </div>
//         ))}

//         <div>
//           <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//             Health Condition
//           </label>
//           <select
//             name="healthCondition"
//             value={formData.healthCondition}
//             onChange={handleChange}
//             className={inputClass}
//           >
//             <option value="">Select Condition</option>
//             <option value="Healthy">Healthy</option>
//             <option value="Under Medication">Under Medication</option>
//             <option value="Other">Other</option>
//           </select>
//         </div>

//         <div className="sm:col-span-2">
//           <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//             Full Address
//           </label>
//           <textarea
//             name="address"
//             rows={2}
//             value={formData.address}
//             onChange={handleChange}
//             placeholder="Enter complete address"
//             className={inputClass}
//           />
//         </div>
//       </div>

//       <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
//         <button
//           type="button"
//           onClick={onCancel}
//           className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
//         >
//           Cancel
//         </button>

//         <button
//           type="submit"
//           className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-100 transition hover:-translate-y-0.5"
//         >
//           <UserPlus size={17} />
//           Save Donor
//         </button>
//       </div>
//     </form>
//   );
// }




// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   UserRound,
//   User,
//   Phone,
//   Mail,
//   MapPin,
//   CalendarDays,
//   Droplet,
//   Weight,
//   HeartPulse,
//   Camera,
//   Upload,
//   X,
//   ImagePlus,
//   Trash2,
//   ClipboardList,
//   ShieldCheck,
//   Activity,
//   Save,
//   ArrowLeft,
//   Info,
//   CheckCircle2,
// } from "lucide-react";

// const bloodGroups = [
//   "A+",
//   "A-",
//   "B+",
//   "B-",
//   "AB+",
//   "AB-",
//   "O+",
//   "O-",
// ];

// const initialForm = {
//   fullName: "",
//   gender: "",
//   dob: "",
//   bloodGroup: "",
//   phone: "",
//   email: "",
//   city: "",
//   address: "",
//   weight: "",
//   lastDonation: "",
//   healthCondition: "",
// };

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.08 },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 12 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.35 },
//   },
// };

// function SectionTitle({
//   icon: Icon,
//   title,
//   description,
// }) {
//   return (
//     <div className="mb-5 flex items-center gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
//         <Icon size={19} />
//       </div>

//       <div>
//         <h3 className="text-sm font-bold text-slate-800">
//           {title}
//         </h3>
//         <p className="mt-0.5 text-xs text-slate-500">
//           {description}
//         </p>
//       </div>
//     </div>
//   );
// }

// function FieldLabel({ children, required }) {
//   return (
//     <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//       {children}
//       {required && (
//         <span className="ml-1 text-red-500">*</span>
//       )}
//     </label>
//   );
// }

// function Input({
//   label,
//   icon: Icon,
//   required,
//   error,
//   className = "",
//   ...props
// }) {
//   return (
//     <div className={className}>
//       <FieldLabel required={required}>{label}</FieldLabel>

//       <div className="relative">
//         {Icon && (
//           <Icon
//             size={16}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//           />
//         )}

//         <input
//           {...props}
//           className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
//             Icon ? "pl-10" : ""
//           } ${
//             error ? "border-red-400" : "border-slate-200"
//           }`}
//         />
//       </div>

//       {error && (
//         <p className="mt-1 text-[11px] font-medium text-red-500">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// function Select({
//   label,
//   icon: Icon,
//   required,
//   error,
//   children,
//   ...props
// }) {
//   return (
//     <div>
//       <FieldLabel required={required}>{label}</FieldLabel>

//       <div className="relative">
//         {Icon && (
//           <Icon
//             size={16}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//           />
//         )}

//         <select
//           {...props}
//           className={`h-11 w-full appearance-none rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
//             Icon ? "pl-10" : ""
//           } ${
//             error ? "border-red-400" : "border-slate-200"
//           }`}
//         >
//           {children}
//         </select>
//       </div>

//       {error && (
//         <p className="mt-1 text-[11px] font-medium text-red-500">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// function Textarea({
//   label,
//   icon: Icon,
//   required,
//   error,
//   ...props
// }) {
//   return (
//     <div>
//       <FieldLabel required={required}>{label}</FieldLabel>

//       <div className="relative">
//         {Icon && (
//           <Icon
//             size={16}
//             className="absolute left-3 top-3 text-slate-400"
//           />
//         )}

//         <textarea
//           {...props}
//           className={`min-h-[100px] w-full resize-none rounded-xl border bg-white px-3 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
//             Icon ? "pl-10" : ""
//           } ${
//             error ? "border-red-400" : "border-slate-200"
//           }`}
//         />
//       </div>

//       {error && (
//         <p className="mt-1 text-[11px] font-medium text-red-500">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// export default function DonorForm({
//   onSubmit,
//   onCancel,
//   initialData = null,
// }) {
//   const fileInputRef = useRef(null);

//   const [formData, setFormData] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [preview, setPreview] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [removeImage, setRemoveImage] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const isEdit = Boolean(initialData);

//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         ...initialForm,
//         ...initialData,
//       });

//       setPreview(initialData.image_url || initialData.image || "");
//     } else {
//       setFormData(initialForm);
//       setPreview("");
//     }

//     setImageFile(null);
//     setRemoveImage(false);
//     setErrors({});
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     if (errors[name]) {
//       setErrors((prev) => ({
//         ...prev,
//         [name]: "",
//       }));
//     }
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     const allowedTypes = [
//       "image/jpeg",
//       "image/png",
//       "image/webp",
//     ];

//     if (!allowedTypes.includes(file.type)) {
//       alert("Please select JPG, PNG or WEBP image.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image size must be less than 5 MB.");
//       e.target.value = "";
//       return;
//     }

//     setImageFile(file);
//     setPreview(URL.createObjectURL(file));
//     setRemoveImage(false);
//   };

//   const handleRemoveImage = () => {
//     setPreview("");
//     setImageFile(null);
//     setRemoveImage(true);

//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!formData.fullName.trim()) {
//       newErrors.fullName = "Full name is required";
//     }

//     if (!formData.gender) {
//       newErrors.gender = "Please select gender";
//     }

//     if (!formData.dob) {
//       newErrors.dob = "Date of birth is required";
//     }

//     if (!formData.bloodGroup) {
//       newErrors.bloodGroup = "Please select blood group";
//     }

//     if (!formData.phone.trim()) {
//       newErrors.phone = "Mobile number is required";
//     } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
//       newErrors.phone = "Enter valid 10 digit mobile number";
//     }

//     if (
//       formData.email &&
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
//     ) {
//       newErrors.email = "Enter valid email address";
//     }

//     if (!formData.city.trim()) {
//       newErrors.city = "City is required";
//     }

//     if (!formData.weight) {
//       newErrors.weight = "Weight is required";
//     } else if (
//       Number(formData.weight) < 30 ||
//       Number(formData.weight) > 250
//     ) {
//       newErrors.weight = "Enter valid weight";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     const payload = new FormData();

//     Object.entries(formData).forEach(([key, value]) => {
//       payload.append(key, value ?? "");
//     });

//     if (imageFile) {
//       payload.append("image_file", imageFile);
//     }

//     payload.append("remove_image", String(removeImage));

//     try {
//       setSaving(true);

//       if (onSubmit) {
//         await onSubmit(payload, formData);
//       }
//     } catch (error) {
//       console.error("Donor form submission error:", error);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const Card = ({ children, className = "" }) => (
//     <motion.section
//       variants={itemVariants}
//       className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}
//     >
//       {children}
//     </motion.section>
//   );

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_300px]"
//       >
//         {/* LEFT COLUMN */}
//         <div className="space-y-4">

//           {/* BASIC INFORMATION */}
//           <Card>
//             <SectionTitle
//               icon={UserRound}
//               title="Basic Information"
//               description="Enter donor's personal information"
//             />

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div className="sm:col-span-2">
//                 <Input
//                   label="Full Name"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   placeholder="Enter donor full name"
//                   icon={User}
//                   required
//                   error={errors.fullName}
//                 />
//               </div>

//               <Select
//                 label="Gender"
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleChange}
//                 icon={UserRound}
//                 required
//                 error={errors.gender}
//               >
//                 <option value="">Select Gender</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//               </Select>

//               <Input
//                 label="Date of Birth"
//                 name="dob"
//                 type="date"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 icon={CalendarDays}
//                 required
//                 error={errors.dob}
//               />

//               <Select
//                 label="Blood Group"
//                 name="bloodGroup"
//                 value={formData.bloodGroup}
//                 onChange={handleChange}
//                 icon={Droplet}
//                 required
//                 error={errors.bloodGroup}
//               >
//                 <option value="">Select Blood Group</option>
//                 {bloodGroups.map((group) => (
//                   <option key={group} value={group}>
//                     {group}
//                   </option>
//                 ))}
//               </Select>

//               <Input
//                 label="Weight (KG)"
//                 name="weight"
//                 type="number"
//                 min="30"
//                 max="250"
//                 value={formData.weight}
//                 onChange={handleChange}
//                 placeholder="Enter weight"
//                 icon={Weight}
//                 required
//                 error={errors.weight}
//               />
//             </div>
//           </Card>

//           {/* CONTACT INFORMATION */}
//           <Card>
//             <SectionTitle
//               icon={Phone}
//               title="Contact Information"
//               description="Donor contact and address details"
//             />

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <Input
//                 label="Mobile Number"
//                 name="phone"
//                 type="tel"
//                 maxLength={10}
//                 value={formData.phone}
//                 onChange={handleChange}
//                 placeholder="10 digit mobile number"
//                 icon={Phone}
//                 required
//                 error={errors.phone}
//               />

//               <Input
//                 label="Email Address"
//                 name="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="example@email.com"
//                 icon={Mail}
//                 error={errors.email}
//               />

//               <div className="sm:col-span-2">
//                 <Input
//                   label="City"
//                   name="city"
//                   value={formData.city}
//                   onChange={handleChange}
//                   placeholder="Enter city"
//                   icon={MapPin}
//                   required
//                   error={errors.city}
//                 />
//               </div>

//               <div className="sm:col-span-2">
//                 <Textarea
//                   label="Full Address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   placeholder="Enter complete address"
//                   icon={MapPin}
//                   rows={3}
//                 />
//               </div>
//             </div>
//           </Card>

//           {/* DONATION AND HEALTH */}
//           <Card>
//             <SectionTitle
//               icon={HeartPulse}
//               title="Donation & Health Details"
//               description="Previous donation and health information"
//             />

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <Input
//                 label="Last Donation Date"
//                 name="lastDonation"
//                 type="date"
//                 value={formData.lastDonation}
//                 onChange={handleChange}
//                 icon={CalendarDays}
//               />

//               <div className="sm:col-span-2">
//                 <Textarea
//                   label="Health Condition"
//                   name="healthCondition"
//                   value={formData.healthCondition}
//                   onChange={handleChange}
//                   placeholder="Enter relevant health information..."
//                   icon={Activity}
//                   rows={3}
//                 />
//               </div>
//             </div>

//             <div className="mt-4 flex gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3">
//               <Info
//                 size={17}
//                 className="mt-0.5 shrink-0 text-amber-600"
//               />
//               <p className="text-xs leading-5 text-amber-800">
//                 Verify donor eligibility and health information
//                 according to your blood bank's screening process
//                 before accepting a donation.
//               </p>
//             </div>
//           </Card>
//         </div>

//         {/* RIGHT COLUMN */}
//         <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">

//           {/* DONOR PHOTO */}
//           <Card>
//             <SectionTitle
//               icon={Camera}
//               title="Donor Profile Photo"
//               description="Upload donor's profile image"
//             />

//             <div className="flex flex-col items-center">
//               <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-red-200 bg-gradient-to-br from-red-50 to-rose-100">
//                 {preview ? (
//                   <img
//                     src={preview}
//                     alt="Donor preview"
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center text-red-400">
//                     <ImagePlus size={34} strokeWidth={1.5} />
//                     <span className="mt-2 text-xs font-semibold">
//                       No Photo
//                     </span>
//                   </div>
//                 )}

//                 {preview && (
//                   <button
//                     type="button"
//                     onClick={handleRemoveImage}
//                     className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red-600 shadow-md transition hover:bg-red-50"
//                     title="Remove photo"
//                   >
//                     <Trash2 size={15} />
//                   </button>
//                 )}
//               </div>

//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept="image/jpeg,image/png,image/webp"
//                 onChange={handleImageChange}
//                 className="hidden"
//               />

//               <button
//                 type="button"
//                 onClick={() => fileInputRef.current?.click()}
//                 className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-xs font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100"
//               >
//                 <Upload size={15} />
//                 {preview ? "Change Photo" : "Upload Photo"}
//               </button>

//               <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
//                 JPG, PNG or WEBP
//                 <br />
//                 Maximum file size: 5 MB
//               </p>
//             </div>
//           </Card>

//           {/* BLOOD GROUP SUMMARY */}
//           <Card>
//             <SectionTitle
//               icon={Droplet}
//               title="Blood Group"
//               description="Selected donor blood group"
//             />

//             <div className="rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-rose-500 p-5 text-white">
//               <div className="flex items-center justify-between">
//                 <span className="text-xs font-medium text-white/80">
//                   DONOR BLOOD TYPE
//                 </span>
//                 <Droplet size={23} className="text-white/80" />
//               </div>

//               <div className="mt-3 text-5xl font-extrabold tracking-tight">
//                 {formData.bloodGroup || "--"}
//               </div>

//               <div className="mt-3 flex items-center gap-2 text-xs text-white/85">
//                 <ShieldCheck size={15} />
//                 Blood group information
//               </div>
//             </div>

//             <div className="mt-4 grid grid-cols-4 gap-2">
//               {bloodGroups.map((group) => (
//                 <button
//                   key={group}
//                   type="button"
//                   onClick={() =>
//                     setFormData((prev) => ({
//                       ...prev,
//                       bloodGroup: group,
//                     }))
//                   }
//                   className={`rounded-lg border py-2 text-xs font-bold transition ${
//                     formData.bloodGroup === group
//                       ? "border-red-500 bg-red-50 text-red-600"
//                       : "border-slate-200 bg-white text-slate-500 hover:border-red-200 hover:text-red-600"
//                   }`}
//                 >
//                   {group}
//                 </button>
//               ))}
//             </div>

//             {errors.bloodGroup && (
//               <p className="mt-2 text-xs text-red-500">
//                 {errors.bloodGroup}
//               </p>
//             )}
//           </Card>

//           {/* DONOR SUMMARY */}
//           <Card>
//             <SectionTitle
//               icon={ClipboardList}
//               title="Donor Summary"
//               description="Quick registration overview"
//             />

//             <div className="space-y-3">
//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-xs text-slate-500">
//                   Donor Name
//                 </span>
//                 <span className="max-w-[150px] truncate text-right text-xs font-semibold text-slate-800">
//                   {formData.fullName || "Not entered"}
//                 </span>
//               </div>

//               <div className="h-px bg-slate-100" />

//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-xs text-slate-500">
//                   Blood Group
//                 </span>
//                 <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
//                   {formData.bloodGroup || "--"}
//                 </span>
//               </div>

//               <div className="h-px bg-slate-100" />

//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-xs text-slate-500">
//                   Mobile
//                 </span>
//                 <span className="text-xs font-semibold text-slate-800">
//                   {formData.phone || "--"}
//                 </span>
//               </div>

//               <div className="h-px bg-slate-100" />

//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-xs text-slate-500">
//                   City
//                 </span>
//                 <span className="max-w-[150px] truncate text-xs font-semibold text-slate-800">
//                   {formData.city || "--"}
//                 </span>
//               </div>

//               <div className="h-px bg-slate-100" />

//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-xs text-slate-500">
//                   Last Donation
//                 </span>
//                 <span className="text-xs font-semibold text-slate-800">
//                   {formData.lastDonation || "Not available"}
//                 </span>
//               </div>
//             </div>
//           </Card>

//           {/* STATUS */}
//           <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
//             <div className="flex items-center gap-2">
//               <CheckCircle2 size={18} className="text-green-600" />
//               <span className="text-xs font-bold text-green-700">
//                 Donor Registration
//               </span>
//             </div>
//             <p className="mt-2 text-[11px] leading-5 text-green-700/80">
//               Please verify all donor details before submitting
//               the registration.
//             </p>
//           </div>
//         </div>
//       </motion.div>

//       {/* ACTION BAR */}
//       <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5">
//         <div>
//           <h3 className="text-sm font-bold text-slate-800">
//             {isEdit ? "Update Donor Details?" : "Ready to Register Donor?"}
//           </h3>
//           <p className="mt-1 text-xs text-slate-500">
//             Review the information before saving.
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={onCancel}
//             disabled={saving}
//             className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
//           >
//             <X size={15} />
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={saving}
//             className="flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-5 text-xs font-bold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             <Save size={15} />
//             {saving
//               ? "Saving..."
//               : isEdit
//                 ? "Update Donor"
//                 : "Save Donor"}
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// }




"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  User,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Droplet,
  Weight,
  HeartPulse,
  Camera,
  Upload,
  X,
  ImagePlus,
  Trash2,
  ClipboardList,
  ShieldCheck,
  Activity,
  Save,
  ArrowLeft,
  Info,
  CheckCircle2,
} from "lucide-react";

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

const initialForm = {
  fullName: "",
  gender: "",
  dob: "",
  bloodGroup: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  weight: "",
  lastDonation: "",
  healthCondition: "",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

function SectionTitle({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-50 to-rose-100 text-red-600">
        <Icon size={19} />
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-800">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <motion.section
      variants={itemVariants}
      className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function FieldLabel({ children, required }) {
  return (
    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
      {children}
      {required && (
        <span className="ml-1 text-red-500">*</span>
      )}
    </label>
  );
}

function Input({
  label,
  icon: Icon,
  required,
  error,
  className = "",
  ...props
}) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 z-20 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          {...props}
          className={`h-11 w-full pointer-events-auto cursor-text rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
            Icon ? "pl-10" : ""
          } ${
            error ? "border-red-400" : "border-slate-200"
          }`}
        />
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  label,
  icon: Icon,
  required,
  error,
  children,
  ...props
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 z-20 -translate-y-1/2 text-slate-400"
          />
        )}

        <select
          {...props}
          className={`h-11 w-full appearance-none rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
            Icon ? "pl-10" : ""
          } ${
            error ? "border-red-400" : "border-slate-200"
          }`}
        >
          {children}
        </select>
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Textarea({
  label,
  icon: Icon,
  required,
  error,
  ...props
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-3 z-20 text-slate-400"
          />
        )}

        <textarea
          {...props}
          className={`w-full pointer-events-auto cursor-text min-h-[100px] resize-none rounded-xl border bg-white px-3 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
            Icon ? "pl-10" : ""
          } ${
            error ? "border-red-400" : "border-slate-200"
          }`}
        />
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function DonorForm({
  onSubmit,
  onCancel,
  initialData = null,
}) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [saving, setSaving] = useState(false);

  // console.log("sdfgdfgdgff",empId)

  const isEdit = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialForm,
        ...initialData,
      });

      setPreview(initialData.image_url || initialData.image || "");
    } else {
      setFormData(initialForm);
      setPreview("");
    }

    setImageFile(null);
    setRemoveImage(false);
    setErrors({});
  // Depend on the donor identity, not the object reference.
  // This prevents the form from resetting on every parent re-render.
  }, [initialData?.id, initialData?.donor_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setRemoveImage(false);
  };

  const handleRemoveImage = () => {
    setPreview("");
    setImageFile(null);
    setRemoveImage(true);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }

    if (!formData.dob) {
      newErrors.dob = "Date of birth is required";
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup = "Please select blood group";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter valid 10 digit mobile number";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter valid email address";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.weight) {
      newErrors.weight = "Weight is required";
    } else if (
      Number(formData.weight) < 30 ||
      Number(formData.weight) > 250
    ) {
      newErrors.weight = "Enter valid weight";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      payload.append(key, value ?? "");
    });

    if (imageFile) {
      payload.append("image_file", imageFile);
    }

    payload.append("remove_image", String(removeImage));

    try {
      setSaving(true);

      if (onSubmit) {
        await onSubmit(payload, formData);
      }
    } catch (error) {
      console.error("Donor form submission error:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_300px]"
      >
        {/* LEFT COLUMN */}
        <div className="space-y-4">

          {/* BASIC INFORMATION */}
          <Card>
            <SectionTitle
              icon={UserRound}
              title="Basic Information"
              description="Enter donor's personal information"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter donor full name"
                  icon={User}
                  required
                  error={errors.fullName}
                />
              </div>

              <Select
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                icon={UserRound}
                required
                error={errors.gender}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Select>

              <Input
                label="Date of Birth"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                icon={CalendarDays}
                required
                error={errors.dob}
              />

              <Select
                label="Blood Group"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                icon={Droplet}
                required
                error={errors.bloodGroup}
              >
                <option value="">Select Blood Group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </Select>

              <Input
                label="Weight (KG)"
                name="weight"
                type="number"
                min="30"
                max="250"
                value={formData.weight}
                onChange={handleChange}
                placeholder="Enter weight"
                icon={Weight}
                required
                error={errors.weight}
              />
            </div>
          </Card>

          {/* CONTACT INFORMATION */}
          <Card>
            <SectionTitle
              icon={Phone}
              title="Contact Information"
              description="Donor contact and address details"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Mobile Number"
                name="phone"
                type="tel"
                maxLength={10}
                value={formData.phone}
                onChange={handleChange}
                placeholder="10 digit mobile number"
                icon={Phone}
                required
                error={errors.phone}
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                icon={Mail}
                error={errors.email}
              />

              <div className="sm:col-span-2">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  icon={MapPin}
                  required
                  error={errors.city}
                />
              </div>

              <div className="sm:col-span-2">
                <Textarea
                  label="Full Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  icon={MapPin}
                  rows={3}
                />
              </div>
            </div>
          </Card>

          {/* DONATION AND HEALTH */}
          <Card>
            <SectionTitle
              icon={HeartPulse}
              title="Donation & Health Details"
              description="Previous donation and health information"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Last Donation Date"
                name="lastDonation"
                type="date"
                value={formData.lastDonation}
                onChange={handleChange}
                icon={CalendarDays}
              />

              <div className="sm:col-span-2">
                <Textarea
                  label="Health Condition"
                  name="healthCondition"
                  value={formData.healthCondition}
                  onChange={handleChange}
                  placeholder="Enter relevant health information..."
                  icon={Activity}
                  rows={3}
                />
              </div>
            </div>

            <div className="mt-4 flex gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3">
              <Info
                size={17}
                className="mt-0.5 shrink-0 text-amber-600"
              />
              <p className="text-xs leading-5 text-amber-800">
                Verify donor eligibility and health information
                according to your blood bank's screening process
                before accepting a donation.
              </p>
            </div>
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">

          {/* DONOR PHOTO */}
          <Card>
            <SectionTitle
              icon={Camera}
              title="Donor Profile Photo"
              description="Upload donor's profile image"
            />

            <div className="flex flex-col items-center">
              <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-red-200 bg-gradient-to-br from-red-50 to-rose-100">
                {preview ? (
                  <img
                    src={preview}
                    alt="Donor preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-red-400">
                    <ImagePlus size={34} strokeWidth={1.5} />
                    <span className="mt-2 text-xs font-semibold">
                      No Photo
                    </span>
                  </div>
                )}

                {preview && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red-600 shadow-md transition hover:bg-red-50"
                    title="Remove photo"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-xs font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100"
              >
                <Upload size={15} />
                {preview ? "Change Photo" : "Upload Photo"}
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
                JPG, PNG or WEBP
                <br />
                Maximum file size: 5 MB
              </p>
            </div>
          </Card>

          {/* BLOOD GROUP SUMMARY */}
          <Card>
            <SectionTitle
              icon={Droplet}
              title="Blood Group"
              description="Selected donor blood group"
            />

            <div className="rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-rose-500 p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/80">
                  DONOR BLOOD TYPE
                </span>
                <Droplet size={23} className="text-white/80" />
              </div>

              <div className="mt-3 text-5xl font-extrabold tracking-tight">
                {formData.bloodGroup || "--"}
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-white/85">
                <ShieldCheck size={15} />
                Blood group information
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {bloodGroups.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      bloodGroup: group,
                    }))
                  }
                  className={`rounded-lg border py-2 text-xs font-bold transition ${
                    formData.bloodGroup === group
                      ? "border-red-500 bg-red-50 text-red-600"
                      : "border-slate-200 bg-white text-slate-500 hover:border-red-200 hover:text-red-600"
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>

            {errors.bloodGroup && (
              <p className="mt-2 text-xs text-red-500">
                {errors.bloodGroup}
              </p>
            )}
          </Card>

          {/* DONOR SUMMARY */}
          <Card>
            <SectionTitle
              icon={ClipboardList}
              title="Donor Summary"
              description="Quick registration overview"
            />

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Donor Name
                </span>
                <span className="max-w-[150px] truncate text-right text-xs font-semibold text-slate-800">
                  {formData.fullName || "Not entered"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Blood Group
                </span>
                <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
                  {formData.bloodGroup || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Mobile
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {formData.phone || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  City
                </span>
                <span className="max-w-[150px] truncate text-xs font-semibold text-slate-800">
                  {formData.city || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Last Donation
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {formData.lastDonation || "Not available"}
                </span>
              </div>
            </div>
          </Card>

          {/* STATUS */}
          <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-600" />
              <span className="text-xs font-bold text-green-700">
                Donor Registration
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-green-700/80">
              Please verify all donor details before submitting
              the registration.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ACTION BAR */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5">
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {isEdit ? "Update Donor Details?" : "Ready to Register Donor?"}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Review the information before saving.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <X size={15} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-5 text-xs font-bold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={15} />
            {saving
              ? "Saving..."
              : isEdit
                ? "Update Donor"
                : "Save Donor"}
          </button>
        </div>
      </div>
    </form>
  );
}
