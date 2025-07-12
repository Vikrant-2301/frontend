"use client";

import React from "react";
import { Youtube } from "lucide-react";

const RegistrationClosedPage = () => {
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-white via-blue-50 to-white px-4 py-16 flex items-center justify-center">
      <div className="w-full max-w-3xl text-center space-y-10">
        {/* Final Jury Section */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-200 p-6 md:p-10 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-blue-800">
            Final Jury Successfully Conducted
          </h2>
          <p className="text-gray-700 text-base leading-relaxed">
            The final jury for <strong>DiscoverArch – The Social Hub</strong> was held on{" "}
            <span className="text-blue-900 font-semibold">
              12th July 2025, 2:00–5:00 PM IST
            </span>. We extend our heartfelt thanks to all participants and jury members for their
            contributions.
          </p>
          <p className="text-blue-600 text-sm font-medium">
            Missed it?{" "}
            <a
              href="https://www.youtube.com/watch?v=OCSXf1m_WH8"
              className="underline hover:text-blue-800 inline-flex items-center gap-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch it on YouTube <Youtube className="w-4 h-4" />
            </a>
          </p>
        </div>

        {/* Results Section */}
        <div className="bg-yellow-50 rounded-3xl shadow-md border border-yellow-200 p-6 md:p-10 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-yellow-800">Results Announcement</h2>
          <p className="text-gray-800 text-base leading-relaxed">
            Results will be announced on{" "}
            <span className="text-yellow-900 font-semibold underline underline-offset-2">
              30th July 2025
            </span>{" "}
            via email to shortlisted participants and on our social media platforms.
          </p>
        </div>
      </div>
    </main>
  );
};

export default RegistrationClosedPage;









// "use client";
// import React, { useState } from "react";
// import { FaSpinner } from "react-icons/fa";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import toast, { Toaster } from "react-hot-toast";
// import { Loader2 } from "lucide-react";

// function Loader() {
//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-70 backdrop-blur-sm z-50">
//       <div className="p-6 md:w-96 h-56 flex flex-col justify-center items-center rounded-xl bg-white shadow-xl text-center animate-fadeIn">
//         {/* Spinning Loader */}
//         <Loader2 className="w-10 h-10 text-blue-900 animate-spin mb-4" />

//         <h2 className="text-xl font-semibold text-gray-800">
//           Please Hold Tight!
//         </h2>
//         <p className="text-gray-600 mt-1">Do not press back or refresh.</p>
//         <p className="text-gray-500 text-sm">
//           Your response is being recorded...
//         </p>
//       </div>
//     </div>
//   );
// }


// const RegistrationForm = () => {
//   const router = useRouter();

//   const handleRegistrationTypeChange = (e) => {
//     const { value } = e.target;
  
//     setFormData((prevState) => ({
//       ...prevState,
//       registrationType: value,
//       teamSize: value === "team" ? prevState.teamSize : "", // Reset team size for individual
//       teamMembers: value === "team" ? prevState.teamMembers : [], // Reset team members for individual
//     }));
  
//     setErrors((prevErrors) => ({
//       ...prevErrors,
//       registrationType: value ? "" : "Please select a registration type",
//     }));
//   };
  

//   const handleTeamSizeChange = (e) => {
//     const teamSize = parseInt(e.target.value, 10) || 0;
  
//     setFormData((prevState) => ({
//       ...prevState,
//       teamSize: teamSize,
//       teamMembers: Array.from({ length: teamSize }, (_, index) => ({
//         fullName: prevState.teamMembers[index]?.fullName || "",
//         email: prevState.teamMembers[index]?.email || "",
//         phoneNumber: prevState.teamMembers[index]?.phoneNumber || "",
//         academicYear: prevState.teamMembers[index]?.academicYear || "",
//         dob: prevState.teamMembers[index]?.dob || "",
//         collegeName: prevState.teamMembers[index]?.collegeName || "",
//         course: prevState.teamMembers[index]?.course || "",
//       })),
//     }));
  
//     setErrors((prevErrors) => ({
//       ...prevErrors,
//       teamSize: teamSize > 0 ? "" : "Please select a team size",
//     }));
//   };
  
//   const handleTeamMemberChange = (index, event) => {
//     const { name, value } = event.target;

//     setFormData((prevState) => ({
//       ...prevState,
//       teamMembers: prevState.teamMembers.map((member, i) =>
//         i === index ? { ...member, [name]: value } : member
//       ),
//     }));

//     setErrors((prevErrors) => ({
//       ...prevErrors,
//       [`teamMember${index}${name}`]: value ? "" : `Please enter ${name}`,
//     }));
//   };

//   // ✅ Move useState inside the component
//   const [loadingPayment, setLoadingPayment] = useState(false);
//   const [loadingUpdate, setLoadingUpdate] = useState(false);
//   const [formData, setFormData] = useState({
//     registrationType: "individual",
//     teamSize: "",
//     teamMembers: [],
//   });

//   const [errors, setErrors] = useState({});

//   const validateEmail = (email) => {
//     return String(email)
//       .toLowerCase()
//       .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
//   };

//   const validatePhone = (phone) => {
//     return String(phone || "").match(/^\d{10}$/);
//   };
  

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     // Real-time validation
//     const newErrors = { ...errors };
//     switch (name) {
//       case "email":
//         if (!validateEmail(value)) {
//           newErrors.email = "Please enter a valid email address";
//         } else {
//           delete newErrors.email;
//         }
//         break;
//       case "phoneNumber":
//         if (!validatePhone(value)) {
//           newErrors.phoneNumber = "Phone number must be 10 digits";
//         } else {
//           delete newErrors.phoneNumber;
//         }
//         break;
//       case "fullName":
//         if (value.length < 3) {
//           newErrors.fullName = "Name must be at least 3 characters long";
//         } else {
//           delete newErrors.fullName;
//         }
//         break;
//       default:
//         break;
//     }
//     setErrors(newErrors);
//   };

//   const validateIndividual = () => {
//     let newErrors = { ...errors };
//     let isValid = true;
  
//     if (!formData.fullName || formData.fullName.length < 3) {
//       newErrors.fullName = "Name must be at least 3 characters long";
//       isValid = false;
//     }
  
//     if (!validateEmail(formData.email)) {
//       newErrors.email = "Please enter a valid email address";
//       isValid = false;
//     }
  
//     if (!validatePhone(formData.phoneNumber)) {
//       newErrors.phoneNumber = "Phone number must be 10 digits";
//       isValid = false;
//     }
  
//     if (!formData.dob) {
//       newErrors.dob = "Date of birth is required";
//       isValid = false;
//     }
  
//     if (!formData.collegeName) {
//       newErrors.collegeName = "College name is required";
//       isValid = false;
//     }
  
//     if (!formData.course) {
//       newErrors.course = "Course is required";
//       isValid = false;
//     }
  
//     setErrors(newErrors);
//     return isValid;
//   };
  

//   const validateTeamMembers = () => {
//     let newErrors = { ...errors };
//     let isValid = true;
  
//     formData.teamMembers.forEach((member, index) => {
//       if (!member.fullName || member.fullName.trim().length < 3) {
//         newErrors[`teamMember${index}FullName`] = "Name must be at least 3 characters long";
//         isValid = false;
//       } else {
//         delete newErrors[`teamMember${index}FullName`];
//       }
  
//       if (!validateEmail(member.email)) {
//         newErrors[`teamMember${index}Email`] = "Invalid email address";
//         isValid = false;
//       } else {
//         delete newErrors[`teamMember${index}Email`];
//       }
  
//       if (!validatePhone(member.phoneNumber)) {
//         newErrors[`teamMember${index}PhoneNumber`] = "Phone number must be 10 digits";
//         isValid = false;
//       } else {
//         delete newErrors[`teamMember${index}PhoneNumber`];
//       }
//     });
  
//     setErrors(newErrors);
//     return isValid; // Only proceed if all members are valid
//   };
  
//   const makePayment = async (e) => {
//     e.preventDefault();
  
//     // Validate Individual or Team Registration
//     if (
//       (formData.registrationType === "individual" && !validateIndividual()) ||
//       (formData.registrationType === "team" && !validateTeamMembers())
//     ) {
//       toast.error("Please correct the errors before proceeding.");
//       return;
//     }
  
//     try {
//       const key = "rzp_live_8oRm9OX8RCbPFd";
//       const numStudents = formData.registrationType === "individual" ? 1 : formData.teamMembers.length;
//       const totalAmount = numStudents * 50000;
  
//       setLoadingPayment(true);
  
//       const response = await fetch("/api/razorpay", {
//         method: "POST",
//         body: JSON.stringify({ totalAmount }),
//         headers: { "Content-Type": "application/json" },
//       });
  
//       const data = await response.json();
//       if (!data || !data.order) throw new Error("Invalid order response from server");
  
//       const { order } = data;
  
//       const options = {
//         key: key,
//         name: "DiscoverArch",
//         currency: "INR",
//         amount: totalAmount,
//         description: "Discoverarch Registration Fees",
//         order_id: order.id,
//         handler: async function (response) {
//           const paymentData = {
//             razorpay_payment_id: response.razorpay_payment_id,
//             razorpay_order_id: response.razorpay_order_id,
//             razorpay_signature: response.razorpay_signature,
//           };
  
//           const verifyResponse = await fetch("/api/paymentverify", {
//             method: "POST",
//             body: JSON.stringify(paymentData),
//             headers: { "Content-Type": "application/json" },
//           });
  
//           const verificationResult = await verifyResponse.json();
  
//           if (verificationResult.message === "success") {
//             console.log("✅ Payment successful");
  
//             try {
//               setLoadingUpdate(true);
  
//               // ✅ Step 1: Submit form to Google Sheets
//               const formResponse = await axios.post("/api/form", { formData, paymentData });
  
//               console.log("📄 Form Data Before Processing:", formData);
//               console.log("💳 Payment Data:", paymentData);
//               console.log("📩 Form submission response:", formResponse);
  
//               if (!formResponse || !formResponse.data || formResponse.data.msg !== "success") {
//                 toast.error(formResponse?.data?.msg || "Failed to update Google Sheets");
//                 return;
//               }
  
//               toast.success("Registering...");
//               toast.success("Registration Success!");
  
//               // ✅ Step 2: Construct email payload
//               const emailPayload = {
//                 paymentId: paymentData.razorpay_payment_id,
//               };
  
//               if (formData.registrationType === "team" && formData.teamMembers?.length > 0) {
//                 emailPayload.teamMembers = formData.teamMembers.map((member) => ({
//                   name: member.fullName,
//                   email: member.email,
//                 }));
//               } else {
//                 // Individual Registration
//                 emailPayload.individual = {
//                   name: formData.fullName,
//                   email: formData.email,
//                 };
//               }
  
//               console.log("📩 Email Payload to be sent:", JSON.stringify(emailPayload, null, 2));
  
//               // ✅ Step 3: Send Emails
//               try {
//                 const emailResponse = await axios.post("/api/email", emailPayload);
//                 console.log("📧 Email API Response:", emailResponse.data);
//               } catch (emailError) {
//                 console.error("❌ Email API Error:", emailError.response?.data || emailError.message);
//                 toast.error("Failed to send email. Please check your inbox later.");
//               }
  
//               // ✅ Step 4: Redirect to success page
//               console.log("🔀 Redirecting to:", `/paymentsuccess?paymentid=${paymentData.razorpay_payment_id}`);
//               router.push(`/paymentsuccess?paymentid=${paymentData.razorpay_payment_id}`);
  
//             } catch (error) {
//               console.error("❌ Error in registration process:", error);
//               toast.error(error?.response?.data?.msg || error?.message || "Error in registration");
//             } finally {
//               setLoadingUpdate(false);
//             }
//           } else {
//             toast.error("Payment Failed!");
//             router.push("/");
//             console.log("❌ Payment failed");
//           }
//         },
//       };
  
//       const paymentObject = new window.Razorpay(options);
//       paymentObject.open();
  
//       window.addEventListener("beforeunload", function () {
//         toast.error("Payment Failed! You have exited the payment process.");
//       });
  
//       paymentObject.on("payment.failed", function () {
//         toast.error("Payment failed. Please try again. Contact support for help");
//       });
  
//     } catch (error) {
//       toast.error("Payment Failed", error.message);
//       console.error("❌ Payment Error:", error);
//       router.push("/");
//     } finally {
//       setLoadingPayment(false);
//     }
//   };
  
//   return (
//     <section id="#register" className="bg-white text-[#010101] ">
//       {loadingPayment || loadingUpdate ? <Loader /> : null}
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
//       <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-4xl transition-all duration-300 transform hover:scale-[1.02]">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Student Registration</h2>
        
//         <form onSubmit={makePayment} className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Registration Type Field */}
//             <div className="space-y-2">
//               <label htmlFor="registrationType" className="block text-sm font-medium text-gray-700">
//                 Register As
//               </label>
//               <select
//                 id="registrationType"
//                 name="registrationType"
//                 value={formData.registrationType}
//                 onChange={handleRegistrationTypeChange}
//                 className={`w-full px-4 py-2 rounded-md border ${errors.registrationType ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                 aria-label="Registration Type"
//               >
//                 <option value="individual">Individual</option>
//                 <option value="team">Team</option>
//               </select>
//             </div>

//             {formData.registrationType === "team" && (
//               <div className="space-y-2">
//                 <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700">
//                   Number of Team Members
//                 </label>
//                 <select
//                   id="teamSize"
//                   name="teamSize"
//                   value={formData.teamSize}
//                   onChange={handleTeamSizeChange}
//                   className={`w-full px-4 py-2 rounded-md border ${errors.teamSize ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                   aria-label="Team Size"
//                 >
//                   <option value="">Select Size</option>
//                   <option value="2">2 Members</option>
//                   <option value="3">3 Members</option>
//                   <option value="4">4 Members</option>
//                 </select>
//                 {errors.teamSize && (
//                   <p className="text-red-500 text-sm" role="alert">{errors.teamSize}</p>
//                 )}
//               </div>
//             )}

//             {/* Individual Fields */}
//             {formData.registrationType === "individual" && (
//               <>
//                 {/* Full Name Field */}
//                 <div className="space-y-2">
//                   <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     id="fullName"
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleInputChange}
//                     className={`w-full px-4 py-2 rounded-md border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label="Full Name"
//                     aria-invalid={errors.fullName ? "true" : "false"}
//                   />
//                   {errors.fullName && (
//                     <p className="text-red-500 text-sm" role="alert">{errors.fullName}</p>
//                   )}
//                 </div>

//                 {/* Email Field */}
//                 <div className="space-y-2">
//                   <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     id="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className={`w-full px-4 py-2 rounded-md border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label="Email Address"
//                     aria-invalid={errors.email ? "true" : "false"}
//                     list="email-suggestions"
//                   />
//                   <datalist id="email-suggestions">
//                     <option value="@gmail.com" />
//                     <option value="@yahoo.com" />
//                     <option value="@outlook.com" />
//                   </datalist>
//                   {errors.email && (
//                     <p className="text-red-500 text-sm" role="alert">{errors.email}</p>
//                   )}
//                 </div>

//                 {/* Date of Birth Field */}
//                 <div className="space-y-2">
//                   <label htmlFor="dob" className="block text-sm font-medium text-gray-700">
//                     Date of Birth
//                   </label>
//                   <input
//                     type="date"
//                     id="dob"
//                     name="dob"
//                     value={formData.dob}
//                     onChange={handleInputChange}
//                     className={`w-full px-4 py-2 rounded-md border ${errors.dob ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label="Date of Birth"
//                   />
//                   {errors.dob && (
//                     <p className="text-red-500 text-sm" role="alert">{errors.dob}</p>
//                   )}
//                 </div>

//                 {/* Course */}
// <div className="space-y-2">
//   <label htmlFor="course" className="block text-sm font-medium text-gray-700">
//     Course
//   </label>
//   <div className="flex items-center">
//     <select
//       id="course"
//       name="course"
//       value={formData.course}
//       onChange={handleInputChange}
//       className={`w-full px-4 py-2 rounded-md border ${
//         errors.course ? 'border-red-500' : 'border-gray-300'
//       } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//       aria-label="Course"
//     >
//       <option value="">Select Your Course</option>
//       <option value="Diploma">Diploma</option>
//       <option value="B.Arch.">B.Arch.</option>
//     </select>
//   </div>
//   {errors.course && <p className="text-red-500 text-sm" role="alert">{errors.course}</p>}
// </div>

// {/* Academic Year Field */}
// <div className="space-y-2">
//   <label htmlFor="academicYear" className="block text-sm font-medium text-gray-700">
//     Academic Year
//   </label>
//   <div className="flex items-center">
//     <select
//       id="academicYear"
//       name="academicYear"
//       value={formData.academicYear}
//       onChange={handleInputChange}
//       className={`w-full px-4 py-2 rounded-md border ${
//         errors.academicYear ? 'border-red-500' : 'border-gray-300'
//       } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//       aria-label="Academic Year"
//     >
//       <option value="">Select Academic Year</option>
//       <option value="1st Year">1st Year</option>
//       <option value="2nd Year">2nd Year</option>
//       <option value="3rd Year">3rd Year</option>
//       <option value="4th Year">4th Year</option>
//       <option value="5th Year">5th Year</option>
//     </select>
//   </div>
//   {errors.academicYear && <p className="text-red-500 text-sm" role="alert">{errors.academicYear}</p>}
// </div>


//                 {/* College Name Field */}
//                 <div className="space-y-2">
//                   <label htmlFor="collegeName" className="block text-sm font-medium text-gray-700">
//                     College Name
//                   </label>
//                   <input
//                     type="text"
//                     id="collegeName"
//                     name="collegeName"
//                     value={formData.collegeName}
//                     onChange={handleInputChange}
//                     className={`w-full px-4 py-2 rounded-md border ${errors.collegeName ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label="College Name"
//                   />
//                   {errors.collegeName && (
//                     <p className="text-red-500 text-sm" role="alert">{errors.collegeName}</p>
//                   )}
//                 </div>

//                 {/* Phone Number Field */}
//                 <div className="space-y-2">
//                   <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     id="phoneNumber"
//                     name="phoneNumber"
//                     value={formData.phoneNumber}
//                     onChange={handleInputChange}
//                     className={`w-full px-4 py-2 rounded-md border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label="Phone Number"
//                   />
//                   {errors.phoneNumber && (
//                     <p className="text-red-500 text-sm" role="alert">{errors.phoneNumber}</p>
//                   )}
//                 </div>
//               </>
//             )}

//             {/* Team Member Fields */}
//             {formData.registrationType === "team" && formData.teamMembers.map((member, index) => (
//               <div key={index} className="space-y-4">
//                 <h3 className="text-lg font-semibold">Team Member {index + 1}</h3>

//                 {/* Full Name Field */}
//                 <div className="space-y-2">
//                   <label htmlFor={`teamMember${index}FullName`} className="block text-sm font-medium text-gray-700">
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     id={`teamMember${index}FullName`}
//                     name="fullName"
//                     value={member.fullName}
//                     onChange={(e) => handleTeamMemberChange(index, e)}
//                     className={`w-full px-4 py-2 rounded-md border ${errors[`teamMember${index}FullName`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label={`Team Member ${index + 1} Full Name`}
//                   />
//                   {errors[`teamMember${index}FullName`] && (
//                     <p className="text-red-500 text-sm" role="alert">{errors[`teamMember${index}FullName`]}</p>
//                   )}
//                 </div>

//                 {/* Email Address Field */}
//                 <div className="space-y-2">
//                   <label htmlFor={`teamMember${index}Email`} className="block text-sm font-medium text-gray-700">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     id={`teamMember${index}Email`}
//                     name="email"
//                     value={member.email}
//                     onChange={(e) => handleTeamMemberChange(index, e)}
//                     className={`w-full px-4 py-2 rounded-md border ${errors[`teamMember${index}Email`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label={`Team Member ${index + 1} Email Address`}
//                   />
//                   {errors[`teamMember${index}Email`] && (
//                     <p className="text-red-500 text-sm" role="alert">{errors[`teamMember${index}Email`]}</p>
//                   )}
//                 </div>

//                 {/* Date of Birth Field */}
//                 <div className="space-y-2">
//                   <label htmlFor={`teamMembers${index}Dob`} className="block text-sm font-medium text-gray-700">
//                     Date of Birth
//                   </label>
//                   <input
//                     type="date"
//                     id={`teamMembers${index}Dob`}
//                     name="dob"
//                     value={member.dob}
//                     onChange={(e) => handleTeamMemberChange(index, e)}
//                     className={`w-full px-4 py-2 rounded-md border ${errors[`teamMembers${index}Dob`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label={`Team Member ${index + 1} Date of Birth`}
//                   />
//                   {errors[`teamMembers${index}Dob`] && (
//                     <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}Dob`]}</p>
//                   )}
//                 </div>

//                 {/* Course */}
// <div className="space-y-2">
//   <label htmlFor={`teamMembers${index}Course`} className="block text-sm font-medium text-gray-700">
//     Course
//   </label>
//   <div className="flex items-center">
//     <select
//       id={`teamMembers${index}Course`}
//       name="course"
//       value={member.course}
//       onChange={(e) => handleTeamMemberChange(index, e)}
//       className={`w-full px-4 py-2 rounded-md border ${
//         errors[`teamMembers${index}Course`] ? 'border-red-500' : 'border-gray-300'
//       } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//       aria-label={`Team Member ${index + 1} Course`}
//     >
//       <option value="">Select Your Course</option>
//       <option value="Diploma">Diploma</option>
//       <option value="B.Arch.">B.Arch.</option>
//     </select>
//   </div>
//   {errors[`teamMembers${index}Course`] && (
//     <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}Course`]}</p>
//   )}
// </div>

// {/* Academic Year Field */}
// <div className="space-y-2">
//   <label htmlFor={`teamMembers${index}AcademicYear`} className="block text-sm font-medium text-gray-700">
//     Academic Year
//   </label>
//   <div className="flex items-center">
//     <select
//       id={`teamMembers${index}AcademicYear`}
//       name="academicYear"
//       value={member.academicYear}
//       onChange={(e) => handleTeamMemberChange(index, e)}
//       className={`w-full px-4 py-2 rounded-md border ${
//         errors[`teamMembers${index}AcademicYear`] ? 'border-red-500' : 'border-gray-300'
//       } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//       aria-label={`Team Member ${index + 1} Academic Year`}
//     >
//       <option value="">Select Academic Year</option>
//       <option value="1st Year">1st Year</option>
//       <option value="2nd Year">2nd Year</option>
//       <option value="3rd Year">3rd Year</option>
//       <option value="4th Year">4th Year</option>
//       <option value="5th Year">5th Year</option>
//     </select>
//   </div>
//   {errors[`teamMembers${index}AcademicYear`] && (
//     <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}AcademicYear`]}</p>
//   )}
// </div>


//                 {/* College Name Field */}
//                 <div className="space-y-2">
//                   <label htmlFor={`teamMembers${index}CollegeName`} className="block text-sm font-medium text-gray-700">
//                     College Name
//                   </label>
//                   <input
//                     type="text"
//                     id={`teamMembers${index}CollegeName`}
//                     name="collegeName"
//                     value={member.collegeName}
//                     onChange={(e) => handleTeamMemberChange(index, e)}
//                     className={`w-full px-4 py-2 rounded-md border ${errors[`teamMembers${index}CollegeName`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label={`Team Member ${index + 1} College Name`}
//                   />
//                   {errors[`teamMembers${index}CollegeName`] && (
//                     <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}CollegeName`]}</p>
//                   )}
//                 </div>

//                 {/* Phone Number Field */}
//                 <div className="space-y-2">
//                   <label htmlFor={`teamMember${index}PhoneNumber`} className="block text-sm font-medium text-gray-700">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     id={`teamMember${index}PhoneNumber`}
//                     name="phoneNumber"
//                     value={member.phoneNumber}
//                     onChange={(e) => handleTeamMemberChange(index, e)}
//                     className={`w-full px-4 py-2 rounded-md border ${errors[`teamMember${index}PhoneNumber`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
//                     aria-label={`Team Member ${index + 1} Phone Number`}
//                   />
//                   {errors[`teamMember${index}PhoneNumber`] && (
//                     <p className="text-red-500 text-sm" role="alert">{errors[`teamMember${index}PhoneNumber`]}</p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button
//             type="submit"
//             className={`w-full bg-blue-900 text-white px-4 py-2 rounded-md font-medium transition-all duration-300 hover:bg-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
//             loadingPayment ? "opacity-75 cursor-not-allowed" : ""
//             }`}
//               disabled={loadingPayment || loadingUpdate}
//           >
//             {loadingPayment ? (
//             <span className="flex items-center justify-center">
//             <FaSpinner className="animate-spin mr-2" />
//              Redirecting to Payment...
//             </span>
//             ) : loadingUpdate ? (
//               "Submitting Details..."
//             ) : (
//               "Continue Application"
//             )}
//           </button>

//         </form>
//       </div>
//     </div>
//     <Toaster/>
//     </section>
//   );
// };

// export default RegistrationForm;
