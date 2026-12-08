
// "use client";

// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   CalendarDays,
//   Clock,
//   MapPin,
//   User,
//   Phone,
//   Users,
//   Building2,
//   FileText,
//   CheckCircle2,
//   X,
// } from "lucide-react";

// const Donationcampfrom = ({
//   initialData = null,
//   onSubmit,
//   onCancel,
//   loading = false,
// }) => {
//   const [formData, setFormData] = useState({
//     campName: "",
//     organizer: "",
//     campDate: "",
//     startTime: "",
//     endTime: "",
//     venue: "",
//     city: "",
//     contactPerson: "",
//     contactNumber: "",
//     expectedDonors: "",
//     description: "",
//     status: "Upcoming",
//   });

//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         campName: initialData.campName || "",
//         organizer: initialData.organizer || "",
//         campDate: initialData.campDate || "",
//         startTime: initialData.startTime || "",
//         endTime: initialData.endTime || "",
//         venue: initialData.venue || "",
//         city: initialData.city || "",
//         contactPerson: initialData.contactPerson || "",
//         contactNumber: initialData.contactNumber || "",
//         expectedDonors: initialData.expectedDonors || "",
//         description: initialData.description || "",
//         status: initialData.status || "Upcoming",
//       });
//     }
//   }, [initialData]);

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

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.campName.trim())
//       newErrors.campName = "Camp name is required";

//     if (!formData.organizer.trim())
//       newErrors.organizer = "Organizer name is required";

//     if (!formData.campDate)
//       newErrors.campDate = "Camp date is required";

//     if (!formData.startTime)
//       newErrors.startTime = "Start time is required";

//     if (!formData.endTime)
//       newErrors.endTime = "End time is required";

//     if (
//       formData.startTime &&
//       formData.endTime &&
//       formData.endTime <= formData.startTime
//     ) {
//       newErrors.endTime = "End time must be after start time";
//     }

//     if (!formData.venue.trim())
//       newErrors.venue = "Venue is required";

//     if (!formData.city.trim())
//       newErrors.city = "City is required";

//     if (!formData.contactPerson.trim())
//       newErrors.contactPerson = "Contact person is required";

//     if (!/^[0-9]{10}$/.test(formData.contactNumber))
//       newErrors.contactNumber = "Enter a valid 10-digit number";

//     if (
//       formData.expectedDonors === "" ||
//       Number(formData.expectedDonors) < 1
//     ) {
//       newErrors.expectedDonors = "Enter expected donors";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     onSubmit?.({
//       ...formData,
//       expectedDonors: Number(formData.expectedDonors),
//     });
//   };

//   const inputClass =
//     "w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-2 focus:ring-red-50";

//   const labelClass =
//     "mb-1.5 block text-xs font-semibold text-gray-700";

//   const renderField = (
//     label,
//     name,
//     icon,
//     type = "text",
//     placeholder = "",
//     extra = {}
//   ) => {
//     const Icon = icon;

//     return (
//       <div>
//         <label className={labelClass}>
//           {label} <span className="text-red-500">*</span>
//         </label>

//         <div className="relative">
//           {Icon && (
//             <Icon
//               size={15}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
//             />
//           )}

//           <input
//             type={type}
//             name={name}
//             value={formData[name]}
//             onChange={handleChange}
//             placeholder={placeholder}
//             className={`${inputClass} ${Icon ? "pl-9" : ""}`}
//             {...extra}
//           />
//         </div>

//         {errors[name] && (
//           <p className="mt-1 text-[10px] text-red-500">
//             {errors[name]}
//           </p>
//         )}
//       </div>
//     );
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-5">

//       {/* FORM HEADER */}
//       <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 p-3">
//         <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-md shadow-red-200">
//           <CalendarDays size={20} />
//         </div>

//         <div>
//           <h3 className="text-sm font-bold text-gray-800">
//             {initialData ? "Update Donation Camp" : "Camp Information"}
//           </h3>
//           <p className="mt-0.5 text-[11px] text-gray-500">
//             Fill in the details of your blood donation camp.
//           </p>
//         </div>
//       </div>

//       {/* BASIC DETAILS */}
//       <div>
//         <h4 className="mb-3 text-xs font-bold text-gray-800">
//           Basic Information
//         </h4>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

//           {renderField(
//             "Camp Name",
//             "campName",
//             CalendarDays,
//             "text",
//             "Enter camp name"
//           )}

//           {renderField(
//             "Organizer Name",
//             "organizer",
//             Building2,
//             "text",
//             "Enter organization name"
//           )}

//           {renderField(
//             "Camp Date",
//             "campDate",
//             CalendarDays,
//             "date"
//           )}

//           <div>
//             <label className={labelClass}>Camp Status</label>

//             <select
//               name="status"
//               value={formData.status}
//               onChange={handleChange}
//               className={inputClass}
//             >
//               <option value="Upcoming">Upcoming</option>
//               <option value="Ongoing">Ongoing</option>
//               <option value="Completed">Completed</option>
//               <option value="Cancelled">Cancelled</option>
//             </select>
//           </div>

//         </div>
//       </div>

//       {/* TIME DETAILS */}
//       <div>
//         <h4 className="mb-3 text-xs font-bold text-gray-800">
//           Camp Schedule
//         </h4>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

//           {renderField(
//             "Start Time",
//             "startTime",
//             Clock,
//             "time"
//           )}

//           {renderField(
//             "End Time",
//             "endTime",
//             Clock,
//             "time"
//           )}

//         </div>
//       </div>

//       {/* LOCATION */}
//       <div>
//         <h4 className="mb-3 text-xs font-bold text-gray-800">
//           Location Details
//         </h4>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

//           {renderField(
//             "Venue / Address",
//             "venue",
//             MapPin,
//             "text",
//             "Enter camp venue"
//           )}

//           {renderField(
//             "City",
//             "city",
//             MapPin,
//             "text",
//             "Enter city"
//           )}

//         </div>
//       </div>

//       {/* CONTACT DETAILS */}
//       <div>
//         <h4 className="mb-3 text-xs font-bold text-gray-800">
//           Contact Information
//         </h4>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

//           {renderField(
//             "Contact Person",
//             "contactPerson",
//             User,
//             "text",
//             "Enter contact person name"
//           )}

//           {renderField(
//             "Contact Number",
//             "contactNumber",
//             Phone,
//             "tel",
//             "10-digit mobile number",
//             {
//               maxLength: 10,
//               inputMode: "numeric",
//               onInput: (e) => {
//                 e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
//               },
//             }
//           )}

//           {renderField(
//             "Expected Donors",
//             "expectedDonors",
//             Users,
//             "number",
//             "Enter expected donors",
//             { min: 1 }
//           )}

//         </div>
//       </div>

//       {/* DESCRIPTION */}
//       <div>
//         <label className={labelClass}>
//           Camp Description
//         </label>

//         <div className="relative">
//           <FileText
//             size={15}
//             className="absolute left-3 top-3 text-gray-400"
//           />

//           <textarea
//             name="description"
//             rows={3}
//             value={formData.description}
//             onChange={handleChange}
//             placeholder="Write about the donation camp..."
//             className={`${inputClass} resize-none pl-9`}
//           />
//         </div>
//       </div>

//       {/* FOOTER BUTTONS */}
//       <div className="flex flex-col-reverse justify-end gap-2 border-t border-gray-100 pt-4 sm:flex-row">

//         <button
//           type="button"
//           onClick={onCancel}
//           className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
//         >
//           <X size={15} />
//           Cancel
//         </button>

//         <button
//           type="submit"
//           disabled={loading}
//           className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
//         >
//           <CheckCircle2 size={16} />
//           {loading
//             ? "Saving..."
//             : initialData
//               ? "Update Camp"
//               : "Save Camp"}
//         </button>

//       </div>

//     </form>
//   );
// };

// export default Donationcampfrom;



"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  Phone,
  Users,
  Building2,
  FileText,
  CheckCircle2,
  X,
  ImagePlus,
  Trash2,
  Upload,
  Save,
  Info,
  ShieldCheck,
  Activity,
  ClipboardList,
  Camera,
} from "lucide-react";

const initialForm = {
  campName: "",
  organizer: "",
  campDate: "",
  startTime: "",
  endTime: "",
  venue: "",
  city: "",
  contactPerson: "",
  contactNumber: "",
  expectedDonors: "",
  description: "",
  status: "Upcoming",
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

function SectionTitle({ icon: Icon, title, description }) {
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
      {required && <span className="ml-1 text-red-500">*</span>}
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
          className={`h-11 w-full cursor-text rounded-xl border bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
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

function Textarea({ label, icon: Icon, required, error, ...props }) {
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
          className={`min-h-[100px] w-full resize-none rounded-xl border bg-white px-3 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-50 ${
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

export default function Donationcampfrom({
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

  const isEdit = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialForm,
        ...initialData,
      });

      setPreview(
        initialData.image_url || initialData.image || ""
      );
    } else {
      setFormData(initialForm);
      setPreview("");
    }

    setImageFile(null);
    setRemoveImage(false);
    setErrors({});
  }, [initialData?.id, initialData?.camp_id]);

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

    if (!formData.campName.trim())
      newErrors.campName = "Camp name is required";

    if (!formData.organizer.trim())
      newErrors.organizer = "Organizer name is required";

    if (!formData.campDate)
      newErrors.campDate = "Camp date is required";

    if (!formData.startTime)
      newErrors.startTime = "Start time is required";

    if (!formData.endTime)
      newErrors.endTime = "End time is required";

    if (
      formData.startTime &&
      formData.endTime &&
      formData.endTime <= formData.startTime
    ) {
      newErrors.endTime = "End time must be after start time";
    }

    if (!formData.venue.trim())
      newErrors.venue = "Venue is required";

    if (!formData.city.trim())
      newErrors.city = "City is required";

    if (!formData.contactPerson.trim())
      newErrors.contactPerson = "Contact person is required";

    if (!/^[6-9]\d{9}$/.test(formData.contactNumber))
      newErrors.contactNumber = "Enter valid 10 digit mobile number";

    if (
      !formData.expectedDonors ||
      Number(formData.expectedDonors) < 1
    ) {
      newErrors.expectedDonors = "Enter expected donors";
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
      await onSubmit?.(payload, formData);
    } catch (error) {
      console.error("Donation camp submission error:", error);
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
              icon={CalendarDays}
              title="Camp Information"
              description="Enter basic donation camp details"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <Input
                  label="Camp Name"
                  name="campName"
                  value={formData.campName}
                  onChange={handleChange}
                  placeholder="Enter donation camp name"
                  icon={CalendarDays}
                  required
                  error={errors.campName}
                />
              </div>

              <Input
                label="Organizer Name"
                name="organizer"
                value={formData.organizer}
                onChange={handleChange}
                placeholder="Organization / Institution"
                icon={Building2}
                required
                error={errors.organizer}
              />

              <Input
                label="Camp Date"
                name="campDate"
                type="date"
                value={formData.campDate}
                onChange={handleChange}
                icon={CalendarDays}
                required
                error={errors.campDate}
              />

              <Select
                label="Camp Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                icon={Activity}
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </Select>

              <Input
                label="Expected Donors"
                name="expectedDonors"
                type="number"
                min="1"
                value={formData.expectedDonors}
                onChange={handleChange}
                placeholder="Expected donor count"
                icon={Users}
                required
                error={errors.expectedDonors}
              />

            </div>
          </Card>

          {/* SCHEDULE */}
          <Card>
            <SectionTitle
              icon={Clock}
              title="Camp Schedule"
              description="Set camp starting and ending time"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <Input
                label="Start Time"
                name="startTime"
                type="time"
                value={formData.startTime}
                onChange={handleChange}
                icon={Clock}
                required
                error={errors.startTime}
              />

              <Input
                label="End Time"
                name="endTime"
                type="time"
                value={formData.endTime}
                onChange={handleChange}
                icon={Clock}
                required
                error={errors.endTime}
              />

            </div>
          </Card>

          {/* LOCATION */}
          <Card>
            <SectionTitle
              icon={MapPin}
              title="Location Details"
              description="Enter donation camp venue and address"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <Input
                  label="Venue / Address"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Enter complete camp venue"
                  icon={MapPin}
                  required
                  error={errors.venue}
                />
              </div>

              <div className="sm:col-span-2">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city name"
                  icon={MapPin}
                  required
                  error={errors.city}
                />
              </div>

            </div>
          </Card>

          {/* CONTACT INFORMATION */}
          <Card>
            <SectionTitle
              icon={Phone}
              title="Contact Information"
              description="Camp coordinator and contact details"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <Input
                label="Contact Person"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleChange}
                placeholder="Enter contact person"
                icon={User}
                required
                error={errors.contactPerson}
              />

              <Input
                label="Contact Number"
                name="contactNumber"
                type="tel"
                maxLength={10}
                inputMode="numeric"
                value={formData.contactNumber}
                onChange={(e) => {
                  const value = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10);

                  setFormData((prev) => ({
                    ...prev,
                    contactNumber: value,
                  }));

                  setErrors((prev) => ({
                    ...prev,
                    contactNumber: "",
                  }));
                }}
                placeholder="10 digit mobile number"
                icon={Phone}
                required
                error={errors.contactNumber}
              />

            </div>
          </Card>

          {/* DESCRIPTION */}
          <Card>
            <SectionTitle
              icon={FileText}
              title="Camp Description"
              description="Add additional information about this camp"
            />

            <Textarea
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write about the donation camp, activities and other details..."
              icon={FileText}
              rows={4}
            />
          </Card>

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">

          {/* CAMP IMAGE */}
          <Card>
            <SectionTitle
              icon={Camera}
              title="Camp Cover Image"
              description="Upload donation camp image"
            />

            <div className="flex flex-col items-center">

              <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-red-200 bg-gradient-to-br from-red-50 to-rose-100">

                {preview ? (
                  <img
                    src={preview}
                    alt="Camp preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-red-400">
                    <ImagePlus size={34} strokeWidth={1.5} />
                    <span className="mt-2 text-xs font-semibold">
                      No Camp Image
                    </span>
                  </div>
                )}

                {preview && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red-600 shadow-md transition hover:bg-red-50"
                    title="Remove image"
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
                {preview ? "Change Image" : "Upload Image"}
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
                JPG, PNG or WEBP
                <br />
                Maximum file size: 5 MB
              </p>

            </div>
          </Card>

          {/* CAMP SUMMARY */}
          <Card>
            <SectionTitle
              icon={ClipboardList}
              title="Camp Summary"
              description="Quick camp information overview"
            />

            <div className="space-y-3">

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Camp Name
                </span>
                <span className="max-w-[150px] truncate text-right text-xs font-semibold text-slate-800">
                  {formData.campName || "Not entered"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Organizer
                </span>
                <span className="max-w-[150px] truncate text-right text-xs font-semibold text-slate-800">
                  {formData.organizer || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Camp Date
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {formData.campDate || "--"}
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Expected Donors
                </span>
                <span className="text-xs font-bold text-red-600">
                  {formData.expectedDonors || "0"}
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
                  Contact
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {formData.contactNumber || "--"}
                </span>
              </div>

            </div>
          </Card>

          {/* STATUS CARD */}
          <Card>
            <SectionTitle
              icon={ShieldCheck}
              title="Camp Status"
              description="Current camp status"
            />

            <div className="rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-rose-500 p-5 text-white">

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/80">
                  CAMP STATUS
                </span>
                <Activity size={22} className="text-white/80" />
              </div>

              <div className="mt-3 text-2xl font-extrabold">
                {formData.status}
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-white/85">
                <CheckCircle2 size={15} />
                Donation camp information
              </div>

            </div>
          </Card>

          {/* INFO */}
          <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
            <div className="flex items-center gap-2">
              <Info size={18} className="text-amber-600" />
              <span className="text-xs font-bold text-amber-700">
                Important Information
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-amber-800">
              Verify camp venue, organizer, schedule and contact
              details before publishing the donation camp.
            </p>
          </div>

        </div>

      </motion.div>

      {/* ACTION BAR */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5">

        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {isEdit ? "Update Donation Camp?" : "Ready to Create Camp?"}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Review all camp details before saving.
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
                ? "Update Camp"
                : "Save Camp"}
          </button>

        </div>
      </div>

    </form>
  );
}

