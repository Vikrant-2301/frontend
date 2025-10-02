"use client";

import RegistrationForm from "@/components/register";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// --- CONTROL PANEL ---
// Set this to `true` when you want to open registrations for the competition.
const IS_COMPETITION_LIVE = false;
// -------------------

// Helper icon component
const CalendarIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

// This component is shown when the competition is not yet live
const CompetitionComingSoon = () => (
  <section className="min-h-screen flex items-center justify-center bg-zinc-50 px-4 py-12">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-y-6 text-center lg:text-left items-center lg:items-start"
        >
          <span className="bg-teal-100 text-teal-800 text-sm font-semibold px-4 py-1 rounded-full self-start">
            Upcoming Competition
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-zinc-900">
            Student Project Awards
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed max-w-xl">
            Showcase your best architectural and design projects. A platform for
            emerging talents to gain recognition and launch their careers.
          </p>
          <div className="mt-4">
            <div className="bg-zinc-100 border border-zinc-200 rounded-lg p-4 flex items-center gap-4">
              <CalendarIcon className="text-zinc-500 h-6 w-6 flex-shrink-0" />
              <p className="font-semibold text-zinc-700">
                Dates will be announced soon. Stay tuned!
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Button
              size="lg"
              disabled
              className="inline-flex items-center gap-3 px-8 py-4 font-semibold text-lg cursor-not-allowed"
            >
              Registration Coming Soon
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative w-full h-80 lg:h-[32rem] hidden lg:block group"
        >
          <div className="absolute inset-0 bg-teal-300 rounded-3xl transform -rotate-3 group-hover:rotate-2 transition-transform duration-500"></div>
          <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl transform rotate-2 group-hover:-rotate-1 transition-transform duration-500 border-4 border-white">
            <Image
              src="/assets/ui/comp.png"
              alt="Student Project Awards"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default function RegisterPage() {
  if (IS_COMPETITION_LIVE) {
    return (
      <div>
        <RegistrationForm />
      </div>
    );
  }

  return <CompetitionComingSoon />;
}
// "use client";
// import React, { useState, useRef, useCallback, memo } from "react";
// import { FaArrowRight, FaArrowLeft, FaUsers, FaUser, FaCheckCircle, FaRegCreditCard, FaTicketAlt } from "react-icons/fa";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import toast, { Toaster } from "react-hot-toast";
// import { Loader2 } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { countries } from "@/data/countries";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// // --- UI & Utility Components ---

// const CollegeInput = memo(({ value, onChange, onBlur, error, index = null }) => {
//     const [suggestions, setSuggestions] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const debounceTimeout = useRef(null);

//     const fetchSuggestions = useCallback((query) => {
//         if (query.length < 2) {
//             setSuggestions([]);
//             return;
//         }
//         setIsLoading(true);
//         fetch(`http://universities.hipolabs.com/search?name=${query}`)
//             .then(res => res.json())
//             .then(data => {
//                 const uniqueNames = [...new Set(data.map(item => item.name))];
//                 setSuggestions(uniqueNames.slice(0, 5));
//             })
//             .catch(err => console.error("Failed to fetch universities:", err))
//             .finally(() => setIsLoading(false));
//     }, []);

//     const handleInputChange = useCallback((e) => {
//         const newValue = e.target.value;
//         onChange(e);

//         if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
//         debounceTimeout.current = setTimeout(() => fetchSuggestions(newValue), 300);
//     }, [onChange, fetchSuggestions]);
    
//     const handleSelectSuggestion = (name) => {
//         const event = { target: { name: 'collegeName', value: name, _id: `collegeName_${index}` } };
//         onChange(event);
//         setSuggestions([]);
//         onBlur(event);
//     };

//     return (
//         <div className="relative">
//             <Input
//                 type="text"
//                 id={index !== null ? `teamMember${index}CollegeName` : "collegeName"}
//                 name="collegeName"
//                 value={value}
//                 onChange={handleInputChange}
//                 onBlur={onBlur}
//                 className={error ? 'border-red-500' : ''}
//                 autoComplete="off"
//                 placeholder="Search for your college..."
//             />
//             {isLoading && <Loader2 className="absolute top-1/2 right-3 -translate-y-1/2 h-5 w-5 animate-spin text-gray-400" />}
//             {suggestions.length > 0 && (
//                 <ul className="absolute z-50 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-48 overflow-y-auto shadow-lg">
//                     {suggestions.map((name, i) => (
//                         <li key={i} className="px-4 py-2 cursor-pointer hover:bg-gray-100" onClick={() => handleSelectSuggestion(name)}>
//                             {name}
//                         </li>
//                     ))}
//                 </ul>
//             )}
//         </div>
//     );
// });
// CollegeInput.displayName = 'CollegeInput';

// const Loader = () => (
//     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm z-[9999]">
//         <div className="p-8 flex flex-col justify-center items-center rounded-2xl bg-white shadow-2xl text-center">
//             <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-5" />
//             <h2 className="text-xl font-bold text-gray-800">Processing Securely</h2>
//             <p className="text-gray-600 mt-2">Please do not refresh or go back.</p>
//         </div>
//     </div>
// );

// const StepIndicator = ({ currentStep }) => {
//     const steps = ["Registration Type", "Participant Details", "Payment"];
//     return (
//         <div className="space-y-6">
//             {steps.map((step, index) => (
//                 <div key={index} className="flex items-center gap-4">
//                     <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${currentStep > index + 1 ? 'bg-green-500 border-green-500' : currentStep === index + 1 ? 'bg-blue-600 border-blue-600' : 'bg-transparent border-blue-200/50'}`}>
//                         {currentStep > index + 1 ? <FaCheckCircle className="text-white"/> : <span className={`font-bold ${currentStep === index + 1 ? 'text-white' : 'text-blue-200/80'}`}>{index + 1}</span>}
//                     </div>
//                     <div>
//                         <p className={`text-sm transition-colors ${currentStep === index + 1 ? 'text-white' : 'text-blue-200/60'}`}>Step {index + 1}</p>
//                         <p className={`font-semibold transition-colors ${currentStep >= index + 1 ? 'text-white' : 'text-blue-200/80'}`}>{step}</p>
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// };


// // --- Form Step Components ---

// const Step1_RegistrationType = ({ formData, handleRegistrationTypeChange, handleTeamSizeChange }) => (
//     <div>
//         <h3 className="text-2xl font-bold mb-2 text-left text-gray-800">Registration Type</h3>
//         <p className="text-left text-gray-500 mb-8">Are you participating solo or with a team?</p>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <button onClick={() => handleRegistrationTypeChange('individual')} className={`p-6 border-2 rounded-xl text-left flex items-center gap-4 transition-all duration-300 ${formData.registrationType === 'individual' ? 'border-blue-600 bg-blue-50 shadow-lg' : 'border-gray-300 hover:border-blue-400 hover:shadow-md'}`}>
//                 <FaUser className="text-4xl text-blue-600 flex-shrink-0"/>
//                 <div>
//                     <span className="font-semibold text-lg text-gray-800">Individual</span>
//                     <p className="text-sm text-gray-600">Register as a solo participant.</p>
//                 </div>
//             </button>
//             <button onClick={() => handleRegistrationTypeChange('team')} className={`p-6 border-2 rounded-xl text-left flex items-center gap-4 transition-all duration-300 ${formData.registrationType === 'team' ? 'border-blue-600 bg-blue-50 shadow-lg' : 'border-gray-300 hover:border-blue-400 hover:shadow-md'}`}>
//                 <FaUsers className="text-4xl text-blue-600 flex-shrink-0"/>
//                 <div>
//                     <span className="font-semibold text-lg text-gray-800">Team</span>
//                     <p className="text-sm text-gray-600">Register with 2 to 4 members.</p>
//                 </div>
//             </button>
//         </div>
//         {formData.registrationType === 'team' && (
//             <motion.div initial={{ opacity: 0, y:10 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
//                 <Label htmlFor="teamSize">Number of Team Members</Label>
//                 <Select onValueChange={(value) => handleTeamSizeChange({ target: { value } })}>
//                     <SelectTrigger className="w-full mt-2"><SelectValue placeholder="Select team size" /></SelectTrigger>
//                     <SelectContent>
//                         {[2, 3, 4].map(size => <SelectItem key={size} value={size.toString()}>{size} Members</SelectItem>)}
//                     </SelectContent>
//                 </Select>
//             </motion.div>
//         )}
//     </div>
// );

// const ParticipantForm = memo(({ participant, onChange, onBlur, errors, isTeam = false, index = 0, handleNationalityChange }) => {
//     const prefix = isTeam ? `team${index}` : 'individual';
//     const getError = (fieldName) => errors[`${prefix}${fieldName}`];

//     return (
//         <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div><Label htmlFor={`fullName_${index}`}>Full Name</Label><Input id={`fullName_${index}`} name="fullName" value={participant.fullName} onChange={onChange} onBlur={onBlur} className={getError('fullName') ? 'border-red-500' : ''} />{getError('fullName') && <p className="error-message">{getError('fullName')}</p>}</div>
//                 <div><Label htmlFor={`email_${index}`}>Email</Label><Input id={`email_${index}`} type="email" name="email" value={participant.email} onChange={onChange} onBlur={onBlur} className={getError('email') ? 'border-red-500' : ''} />{getError('email') && <p className="error-message">{getError('email')}</p>}</div>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div><Label htmlFor={`nationality_${index}`}>Nationality</Label>
//                     <Select value={participant.nationality} onValueChange={(value) => handleNationalityChange({ target: { value } }, isTeam ? index : null)}>
//                         <SelectTrigger><SelectValue/></SelectTrigger>
//                         <SelectContent>{countries.map(c=><SelectItem key={c.code} value={c.name}>{c.name}</SelectItem>)}</SelectContent>
//                     </Select>
//                 </div>
//                 <div><Label htmlFor={`phoneNumber_${index}`}>Phone</Label><div className="flex"><span className="prefix">{participant.dialCode}</span><Input id={`phoneNumber_${index}`} type="tel" name="phoneNumber" value={participant.phoneNumber} onChange={onChange} onBlur={onBlur} className={`input-prefix ${getError('phoneNumber') ? 'border-red-500' : ''}`} /></div>{getError('phoneNumber') && <p className="error-message">{getError('phoneNumber')}</p>}</div>
//             </div>
//             <div><Label htmlFor={`collegeName_${index}`}>College Name</Label><CollegeInput value={participant.collegeName} onChange={onChange} onBlur={onBlur} error={getError('collegeName')} index={isTeam ? index : null} />{getError('collegeName') && <p className="error-message">{getError('collegeName')}</p>}</div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div><Label htmlFor={`dob_${index}`}>Date of Birth</Label><Input id={`dob_${index}`} type="date" name="dob" value={participant.dob} onChange={onChange} onBlur={onBlur} className={getError('dob') ? 'border-red-500' : ''} />{getError('dob') && <p className="error-message">{getError('dob')}</p>}</div>
//                 <div><Label htmlFor={`course_${index}`}>Course</Label>
//                     <Select value={participant.course} onValueChange={(value) => onChange({ target: { name: 'course', value } })}>
//                         <SelectTrigger className={getError('course') ? 'border-red-500' : ''}><SelectValue placeholder="Select"/></SelectTrigger>
//                         <SelectContent><SelectItem value="Diploma">Diploma</SelectItem><SelectItem value="B.Arch.">B.Arch.</SelectItem></SelectContent>
//                     </Select>{getError('course') && <p className="error-message">{getError('course')}</p>}
//                 </div>
//                 <div><Label htmlFor={`academicYear_${index}`}>Academic Year</Label>
//                     <Select value={participant.academicYear} onValueChange={(value) => onChange({ target: { name: 'academicYear', value } })}>
//                         <SelectTrigger className={getError('academicYear') ? 'border-red-500' : ''}><SelectValue placeholder="Select"/></SelectTrigger>
//                         <SelectContent>{[...Array(5)].map((_,i)=><SelectItem key={i+1} value={`${i+1}${['st','nd','rd'][i]||'th'} Year`}>{`${i+1}${['st','nd','rd'][i]||'th'} Year`}</SelectItem>)}</SelectContent>
//                     </Select>{getError('academicYear') && <p className="error-message">{getError('academicYear')}</p>}</div>
//                 </div>
            
//         </div>
//     );
// });
// ParticipantForm.displayName = 'ParticipantForm';

// const Step2_ParticipantDetails = ({ formData, handleInputChange, handleTeamMemberChange, handleBlur, errors, handleNationalityChange }) => (
//     <div>
//         <h3 className="text-2xl font-bold mb-2 text-left text-gray-800">Participant Details</h3>
//         <p className="text-left text-gray-500 mb-8">
//             {formData.registrationType === 'individual' ? "Please provide your information below." : "Please provide information for each team member."}
//         </p>
//         {formData.registrationType === 'individual' ? (
//             <ParticipantForm participant={formData} onChange={handleInputChange} onBlur={(e) => handleBlur(e, null)} errors={errors} isTeam={false} handleNationalityChange={handleNationalityChange}/>
//         ) : (
//             <div className="space-y-12">
//                 {formData.teamMembers.map((member, index) => (
//                     <div key={index} className="border-b border-gray-200 pb-10 last:border-b-0 last:pb-0">
//                         <h4 className="font-bold text-xl mb-6 text-gray-800">Team Member {index + 1}</h4>
//                         <ParticipantForm participant={member} onChange={(e) => handleTeamMemberChange(index, e)} onBlur={(e) => handleBlur(e, index)} errors={errors} isTeam={true} index={index} handleNationalityChange={handleNationalityChange} />
//                     </div>
//                 ))}
//             </div>
//         )}
//         <div className="mt-6">
//             <Label htmlFor="howDidYouKnow">How did you hear about us?</Label>
//             <Select onValueChange={(value) => handleInputChange({ target: { name: 'howDidYouKnow', value } })}>
//                 <SelectTrigger className="w-full mt-2"><SelectValue placeholder="Select an option" /></SelectTrigger>
//                 <SelectContent>
//                     <SelectItem value="Instagram">Instagram</SelectItem>
//                     <SelectItem value="LinkedIn">LinkedIn</SelectItem>
//                     <SelectItem value="Facebook">Facebook</SelectItem>
//                     <SelectItem value="Ads">Ads</SelectItem>
//                     <SelectItem value="College Group">College Group</SelectItem>
//                     <SelectItem value="Teachers">Teachers</SelectItem>
//                     <SelectItem value="Other">Other</SelectItem>
//                 </SelectContent>
//             </Select>
//         </div>
//     </div>
// );

// const Step3_Payment = ({ formData, couponCode, setCouponCode, handleApplyCoupon, couponMessage, discount, calculateTotal, makePayment, loading }) => {
//     const [showCoupon, setShowCoupon] = useState(false);

//     return (
//         <div>
//             <h3 className="text-2xl font-bold mb-2 text-left text-gray-800">Final Step: Payment</h3>
//             <p className="text-left text-gray-500 mb-8">Review your order and complete the payment to finalize your registration.</p>

//             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
//                 <h4 className="font-semibold text-lg text-gray-800">Order Summary</h4>
                
//                 <div className="space-y-3 text-sm border-t border-slate-200 pt-4">
//                     <div className="flex justify-between">
//                         <span className="text-gray-600">Base Price:</span>
//                         <span className="font-medium text-gray-800">₹{((formData.registrationType === 'individual' ? 1 : formData.teamSize) * 500).toLocaleString()}</span>
//                     </div>
//                     {discount > 0 && (
//                         <div className="flex justify-between text-green-600">
//                             <span>Discount ({discount * 100}%):</span>
//                             <span className="font-medium">- ₹{(((formData.registrationType === 'individual' ? 1 : formData.teamSize) * 500) * discount).toLocaleString()}</span>
//                         </div>
//                     )}
//                 </div>

//                 <div className="mt-4 pt-4 border-t border-slate-200">
//                     <div className="flex justify-between items-center font-bold text-xl">
//                         <span className="text-gray-900">Total Payable:</span>
//                         <span className="text-blue-600">₹{calculateTotal().toLocaleString()}</span>
//                     </div>
//                 </div>
//             </div>

//             <div className="mt-6">
//                 <AnimatePresence>
//                     {showCoupon ? (
//                         <motion.div
//                             key="coupon-input"
//                             initial={{ opacity: 0, y: -10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             className="flex gap-2"
//                         >
//                             <Input id="couponCode" type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="Enter code" className="flex-grow"/>
//                             <Button onClick={handleApplyCoupon} variant="outline">Apply</Button>
//                         </motion.div>
//                     ) : (
//                         <Button variant="link" onClick={() => setShowCoupon(true)} className="text-blue-600 p-0 h-auto text-sm">
//                             <FaTicketAlt className="mr-2"/> Have a coupon code?
//                         </Button>
//                     )}
//                 </AnimatePresence>
//                 {couponMessage.text && <p className={`text-xs mt-2 ${couponMessage.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>{couponMessage.text}</p>}
//             </div>

//             <Button onClick={makePayment} disabled={loading} size="lg" className="w-full text-lg py-7 mt-8 bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-300 transform hover:-translate-y-0.5">
//                 {loading ? <><Loader2 className="inline-block animate-spin mr-2"/>Processing...</> : `Pay ₹${calculateTotal().toLocaleString()}`}
//             </Button>
//         </div>
//     );
// };

// // --- MAIN WRAPPER COMPONENT ---
// export default function RegistrationForm() {
//     const router = useRouter();
//     const [currentStep, setCurrentStep] = useState(1);
//     const [loading, setLoading] = useState(false);
//     const [formData, setFormData] = useState({
//         registrationType: "", teamSize: "", teamMembers: [],
//         fullName: "", email: "", phoneNumber: "", dob: "", collegeName: "",
//         course: "", academicYear: "", nationality: "India", dialCode: "+91",
//         howDidYouKnow: ""
//     });
//     const [errors, setErrors] = useState({});
    
//     const [couponCode, setCouponCode] = useState("");
//     const [discount, setDiscount] = useState(0);
//     const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });

//     const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
//     const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

//     const handleNationalityChange = useCallback((event, index = null) => {
//         const { value } = event.target;
//         const country = countries.find((c) => c.name === value);
//         if (country) {
//             const newValues = { nationality: country.name, dialCode: country.dial_code };
//             if (index !== null) {
//                 setFormData(prev => {
//                     const updatedMembers = [...prev.teamMembers];
//                     updatedMembers[index] = { ...updatedMembers[index], ...newValues };
//                     return { ...prev, teamMembers: updatedMembers };
//                 });
//             } else {
//                 setFormData(prev => ({ ...prev, ...newValues }));
//             }
//         }
//     }, []);
    
//     const handleRegistrationTypeChange = useCallback((value) => {
//         setFormData(prev => ({ 
//             ...prev, 
//             registrationType: value, 
//             teamSize: value === "team" ? prev.teamSize : "", 
//             teamMembers: value === "team" ? prev.teamMembers : [] 
//         }));
//         setErrors({});
//     }, []);

//     const handleTeamSizeChange = useCallback((e) => {
//         const teamSize = parseInt(e.target.value, 10) || 0;
//         setFormData(prev => ({
//             ...prev, teamSize,
//             teamMembers: Array.from({ length: teamSize }, (_, i) => prev.teamMembers[i] || {
//                 fullName: "", email: "", phoneNumber: "", academicYear: "", dob: "", collegeName: "",
//                 course: "", nationality: "India", dialCode: "+91",
//             })
//         }));
//         setErrors({});
//     }, []);
    
//     const handleTeamMemberChange = useCallback((index, event) => {
//         const { name, value } = event.target;
//         setFormData(prev => {
//             const updatedMembers = [...prev.teamMembers];
//             updatedMembers[index] = { ...updatedMembers[index], [name]: value };
//             return { ...prev, teamMembers: updatedMembers };
//         });
//     }, []);
    
//     const handleInputChange = useCallback((e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     }, []);

//     const validateEmail = (email) => String(email).toLowerCase().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
//     const validatePhone = (phone) => String(phone || "").match(/^\d{10}$/);

//     const validateField = (name, value) => {
//         switch (name) {
//             case 'fullName': return (!value?.trim() || value.trim().length < 3) ? "Full name is required" : '';
//             case 'email': return !validateEmail(value) ? "A valid email is required" : '';
//             case 'phoneNumber': return !validatePhone(value) ? "A 10-digit phone number is required" : '';
//             case 'dob': return !value ? "Date of Birth is required" : '';
//             case 'collegeName': return !value ? "College name is required" : '';
//             case 'course': return !value ? "Course selection is required" : '';
//             case 'academicYear': return !value ? "Academic year is required" : '';
//             default: return '';
//         }
//     };

//     const handleBlur = useCallback((e, index = null) => {
//         const { name, value } = e.target;
//         const error = validateField(name, value);
//         const prefix = index !== null ? `team${index}` : 'individual';
//         setErrors(prev => ({ ...prev, [`${prefix}${name}`]: error }));
//     }, []);

//     const validateStep1 = () => {
//         if (!formData.registrationType) {
//             toast.error('Please select a registration type.');
//             return false;
//         }
//         if (formData.registrationType === 'team' && !formData.teamSize) {
//             toast.error('Please select your team size.');
//             return false;
//         }
//         return true;
//     };

//     const validateStep2 = () => {
//         let isValid = true;
//         const newErrors = {};
//         const fieldsToValidate = ['fullName', 'email', 'phoneNumber', 'dob', 'collegeName', 'course', 'academicYear'];
        
//         const validateParticipant = (p, prefix) => {
//             fieldsToValidate.forEach(field => {
//                 const error = validateField(field, p[field]);
//                 if (error) {
//                     isValid = false;
//                     newErrors[`${prefix}${field}`] = error;
//                 }
//             });
//         };

//         if (formData.registrationType === 'individual') {
//             validateParticipant(formData, 'individual');
//         } else {
//             formData.teamMembers.forEach((member, i) => validateParticipant(member, `team${i}`));
//         }
        
//         setErrors(newErrors);
//         if (!isValid) toast.error("Please fill all required fields correctly.", { icon: '🙏' });
//         return isValid;
//     };

//     const handleNext = () => {
//         if (currentStep === 1 && validateStep1()) nextStep();
//         else if (currentStep === 2 && validateStep2()) nextStep();
//     };
    
//     const handleApplyCoupon = async () => {
//       if (!couponCode) return setCouponMessage({ type: 'error', text: 'Please enter a coupon code.' });
//       try {
//           const res = await fetch("/api/verify-registration-coupon", {
//               method: "POST", headers: { "Content-Type": "application/json" },
//               body: JSON.stringify({ code: couponCode }),
//           });
//           const data = await res.json();
//           if (!res.ok) throw new Error(data.error);
//           setDiscount(data.discount);
//           setCouponMessage({ type: 'success', text: `Success! You get a ${data.discount * 100}% discount.` });
//       } catch (err) {
//           setDiscount(0);
//           setCouponMessage({ type: 'error', text: err.message });
//       }
//     };
    
//     const calculateTotal = () => {
//       const basePrice = (formData.registrationType === 'individual' ? 1 : formData.teamSize || 0) * 500;
//       return basePrice * (1 - discount);
//     };
    
//     const makePayment = async (e) => {
//         e.preventDefault();
//         if (!validateStep2()) return;
//         const totalAmount = calculateTotal();
//         if (totalAmount === 0) return handleFreeRegistration();
        
//         setLoading(true);
//         try {
//             const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
//             const { data } = await axios.post("/api/razorpay", { totalAmount: Math.round(totalAmount * 100) });
//             if (!data || !data.order) throw new Error("Payment order creation failed.");

//             const options = {
//                 key, name: "DiscoverArch", currency: "INR", amount: data.order.amount,
//                 description: "Competition Registration Fees", order_id: data.order.id,
//                 handler: async (response) => {
//                     const paymentData = { razorpay_payment_id: response.razorpay_payment_id, razorpay_order_id: response.razorpay_order_id, razorpay_signature: response.razorpay_signature };
//                     const verifyRes = await fetch("/api/paymentverify", { method: "POST", body: JSON.stringify(paymentData), headers: { "Content-Type": "application/json" } });
//                     if ((await verifyRes.json()).message === "success") {
//                         await axios.post("/api/form", { formData, paymentData, couponCode });
//                         const emailPayload = { paymentId: paymentData.razorpay_payment_id };
//                         if (formData.registrationType === "team") emailPayload.teamMembers = formData.teamMembers.map(m => ({ name: m.fullName, email: m.email }));
//                         else emailPayload.individual = { name: formData.fullName, email: formData.email };
//                         await axios.post("/api/email", emailPayload);
//                         toast.success("Registration Complete!");
//                         router.push(`/paymentsuccess?paymentid=${paymentData.razorpay_payment_id}`);
//                     } else toast.error("Payment verification failed.");
//                 },
//                 prefill: { name: formData.fullName, email: formData.email },
//             };
//             const rzp = new window.Razorpay(options);
//             rzp.open();
//             rzp.on("payment.failed", () => toast.error("Payment failed. Please try again."));
//         } catch (err) {
//             toast.error(err.message || "An error occurred during payment.");
//         } finally {
//             setLoading(false);
//         }
//     };
    
//     const handleFreeRegistration = async () => {
//         setLoading(true);
//         try {
//             const paymentData = {
//                 razorpay_payment_id: `${new Date().getTime()}`,
//                 razorpay_order_id: 'N/A',
//                 razorpay_signature: 'N/A',
//             };
//             await axios.post("/api/form", { formData, paymentData, couponCode });
//             const emailPayload = { paymentId: paymentData.razorpay_payment_id };
//             if (formData.registrationType === "team") {
//                 emailPayload.teamMembers = formData.teamMembers.map(m => ({ name: m.fullName, email: m.email }));
//             } else {
//                 emailPayload.individual = { name: formData.fullName, email: formData.email };
//             }
//             await axios.post("/api/email", emailPayload);
//             toast.success("Registration Complete!");
//             router.push(`/paymentsuccess?paymentid=${paymentData.razorpay_payment_id}`);
//         } catch (err) {
//             toast.error(err.response?.data?.msg || "An error occurred during free registration.");
//         } finally {
//             setLoading(false);
//         }
//     };
    

//     return (
//       <section className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
//         {loading && <Loader />}
//         <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
//         <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
          
//           {/* Left Panel */}
//           <div className="lg:col-span-4 bg-slate-800 text-white rounded-2xl p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden" style={{backgroundImage: 'url(/assets/ui/squares.svg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
//               <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
//               <div className="relative z-10">
//                   <h2 className="text-3xl font-bold">Start Your Design Journey</h2>
//                   <p className="mt-4 text-slate-300/90">Join the competition and showcase your talent to a global audience. Let's build the future together.</p>
//                   <div className="mt-12">
//                      <StepIndicator currentStep={currentStep} />
//                   </div>
//               </div>
//               <div className="relative z-10 mt-10">
//                   <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg border border-white/20">
//                       <FaRegCreditCard className="text-2xl text-green-300"/>
//                       <div>
//                           <p className="font-semibold">Secure Payments</p>
//                           <p className="text-sm text-slate-300">Powered by Razorpay</p>
//                       </div>
//                   </div>
//               </div>
//           </div>

//           {/* Right Panel */}
//           <div className="lg:col-span-8 bg-white rounded-2xl shadow-xl p-8 md:p-12">
//               <AnimatePresence mode="wait">
//                   <motion.div
//                       key={currentStep}
//                       initial={{ opacity: 0, x: 30 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       exit={{ opacity: 0, x: -30 }}
//                       transition={{ duration: 0.4, ease: "easeInOut" }}
//                   >
//                       {currentStep === 1 && <Step1_RegistrationType formData={formData} handleRegistrationTypeChange={handleRegistrationTypeChange} handleTeamSizeChange={handleTeamSizeChange} />}
//                       {currentStep === 2 && <Step2_ParticipantDetails formData={formData} handleInputChange={handleInputChange} handleTeamMemberChange={handleTeamMemberChange} handleBlur={handleBlur} errors={errors} handleNationalityChange={handleNationalityChange} />}
//                       {currentStep === 3 && <Step3_Payment formData={formData} couponCode={couponCode} setCouponCode={setCouponCode} handleApplyCoupon={handleApplyCoupon} couponMessage={couponMessage} discount={discount} calculateTotal={calculateTotal} makePayment={makePayment} loading={loading} />}
//                   </motion.div>
//               </AnimatePresence>

//               <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
//                   <Button variant="outline" onClick={prevStep} disabled={currentStep === 1} className="flex items-center gap-2 px-6 py-2.5 font-semibold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm">
//                       <FaArrowLeft /> Back
//                   </Button>
//                   {currentStep < 3 ? (
//                       <Button onClick={handleNext} className="flex items-center gap-2 px-6 py-2.5 font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md hover:shadow-blue-300">
//                           Next <FaArrowRight />
//                       </Button>
//                   ) : <div className="w-[107px]"></div>}
//               </div>
//           </div>
//         </div>
        
//         <style jsx>{`
//             .input {
//                 @apply w-full h-11 px-4 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm transition-colors duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 focus:outline-none;
//             }
//             .input-prefix {
//                 @apply h-11 pl-3 pr-4 text-sm rounded-r-md !rounded-l-none border-l-0;
//             }
//             .prefix {
//                 @apply inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-sm text-gray-500;
//             }
//             .error-message { 
//                 @apply text-red-600 text-xs mt-1.5;
//             }
//         `}</style>
//       </section>
//     );
// };