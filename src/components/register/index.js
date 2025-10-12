"use client";
import React, { useState, useRef, useCallback, memo, useEffect } from "react";
import { FaArrowRight, FaArrowLeft, FaUsers, FaUser, FaCheckCircle, FaRegCreditCard, FaTicketAlt } from "react-icons/fa";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { countries } from "@/data/countries";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { isValidPhoneNumber } from 'libphonenumber-js';

// --- UI & Utility Components ---

const CollegeInput = memo(({ value, onChange, onBlur, error, index = null, country, name = "collegeName" }) => {
    const [inputValue, setInputValue] = useState(value);
    const [suggestions, setSuggestions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const debounceTimeout = useRef(null);

    useEffect(() => {
        if (value !== inputValue) {
            setInputValue(value);
        }
    }, [value]);

    const fetchSuggestions = useCallback((query) => {
        if (query.length < 3) {
            setSuggestions([]);
            return;
        }
        setIsLoading(true);
        // FIX: Changed http:// to https:// to prevent mixed content errors on deployment.
        const searchURL = `https://universities.hipolabs.com/search?name=${encodeURIComponent(query)}${country ? `&country=${encodeURIComponent(country)}` : ''}`;
        
        fetch(searchURL)
            .then(res => res.json())
            .then(data => {
                const uniqueSuggestions = Array.from(
                    new Set(
                        data.map(item => {
                            const location = item['state-province'] || item.country;
                            return location ? `${item.name}, ${location}` : item.name;
                        })
                    )
                );
                setSuggestions(uniqueSuggestions.slice(0, 15));
            })
            .catch(err => console.error("Failed to fetch universities:", err))
            .finally(() => setIsLoading(false));
    }, [country]);

    const handleInputChange = useCallback((e) => {
        const newValue = e.target.value;
        setInputValue(newValue);

        if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
        debounceTimeout.current = setTimeout(() => {
            fetchSuggestions(newValue);
        }, 300);
    }, [fetchSuggestions]);

    const handleSelectSuggestion = (suggestionValue) => {
        setInputValue(suggestionValue);
        setSuggestions([]);
        const event = { target: { name, value: suggestionValue } };
        onChange(event);
        onBlur(event);
    };

    const handleBlur = (e) => {
        setTimeout(() => {
          setSuggestions([]);
        }, 150);
        
        const finalValue = e.target.value;
        if (finalValue !== value) {
            const event = { target: { name, value: finalValue } };
            onChange(event);
        }
        onBlur({ target: { name, value: finalValue } });
    };

    return (
        <div className="relative">
            <Input
                type="text"
                id={index !== null ? `${name}_${index}` : name}
                name={name}
                value={inputValue}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={error ? 'border-red-500' : ''}
                autoComplete="off"
                placeholder="Search for your college..."
            />
            {isLoading && <Loader2 className="absolute top-1/2 right-3 -translate-y-1/2 h-5 w-5 animate-spin text-gray-400" />}
            {suggestions.length > 0 && (
                <ul className="absolute z-[99] w-full bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
                    {suggestions.map((suggestion, i) => (
                        <li key={i} className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm" onMouseDown={() => handleSelectSuggestion(suggestion)}>
                            {suggestion}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
});
CollegeInput.displayName = 'CollegeInput';

const Loader = ({ phase = 'creating_order' }) => {
    const messages = {
        creating_order: {
            title: "Processing Securely",
            subtitle: "Preparing your registration..."
        },
        verifying: {
            title: "Verifying Payment",
            subtitle: "This is crucial. Please do not refresh or close this page, otherwise your payment will not be recorded."
        }
    };

    const currentMessage = messages[phase];

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm z-[9999]">
            <div className="p-8 flex flex-col justify-center items-center rounded-2xl bg-white shadow-2xl text-center max-w-sm mx-4">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-5" />
                <h2 className="text-xl font-bold text-gray-800">{currentMessage.title}</h2>
                <p className="text-gray-600 mt-2">{currentMessage.subtitle}</p>
            </div>
        </div>
    );
};

const StepIndicator = ({ currentStep }) => {
    const steps = ["Registration Type", "Participant Details", "Payment"];
    return (
        <div className="space-y-6">
            {steps.map((step, index) => (
                <div key={index} className="flex items-center gap-4">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${currentStep > index + 1 ? 'bg-green-500 border-green-500' : currentStep === index + 1 ? 'bg-blue-600 border-blue-600' : 'bg-transparent border-blue-200/50'}`}>
                        {currentStep > index + 1 ? <FaCheckCircle className="text-white"/> : <span className={`font-bold ${currentStep === index + 1 ? 'text-white' : 'text-blue-200/80'}`}>{index + 1}</span>}
                    </div>
                    <div>
                        <p className={`text-sm transition-colors ${currentStep === index + 1 ? 'text-white' : 'text-blue-200/60'}`}>Step {index + 1}</p>
                        <p className={`font-semibold transition-colors ${currentStep >= index + 1 ? 'text-white' : 'text-blue-200/80'}`}>{step}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

const PhoneInput = ({ dialCode, phoneNumber, onChange, onBlur, error, dialCodeName="dialCode", phoneNumberName="phoneNumber" }) => (
    <div className={`flex items-center w-full rounded-md border bg-background ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${error ? 'border-red-500 ring-red-500' : 'border-input'}`}>
        <Select value={dialCode} onValueChange={(val) => onChange({ target: { name: dialCodeName, value: val } })}>
            <SelectTrigger className="w-[120px] border-0 focus:ring-0 focus:ring-offset-0 shadow-none rounded-r-none pr-0">
                <SelectValue placeholder="Code" />
            </SelectTrigger>
            <SelectContent className="max-h-60">
                {countries.map(c => (
                    <SelectItem key={c.code} value={c.dial_code}>
                       <div className="flex items-center gap-2">
                            <img src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`} width="20" height="15" alt={`${c.name} flag`} />
                            <span>{c.dial_code}</span>
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
        <div className="w-px h-6 bg-border mx-1 self-center"></div>
        <Input
            type="tel"
            name={phoneNumberName}
            value={phoneNumber}
            onChange={onChange}
            onBlur={onBlur}
            className="border-0 h-9 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none px-2 flex-1"
            placeholder="9876543210"
        />
    </div>
);

const Step1_RegistrationType = ({ formData, handleRegistrationTypeChange, handleTeamSizeChange }) => (
    <div>
        <h3 className="text-2xl font-bold mb-2 text-left text-gray-800">Registration Type</h3>
        <p className="text-left text-gray-500 mb-8">Are you participating solo or with a team?</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button onClick={() => handleRegistrationTypeChange('individual')} className={`p-6 border-2 rounded-xl text-left flex items-center gap-4 transition-all duration-300 ${formData.registrationType === 'individual' ? 'border-blue-600 bg-blue-50 shadow-lg' : 'border-gray-300 hover:border-blue-400 hover:shadow-md'}`}>
                <FaUser className="text-4xl text-blue-600 flex-shrink-0"/>
                <div>
                    <span className="font-semibold text-lg text-gray-800">Individual</span>
                    <p className="text-sm text-gray-600">Register as a solo participant.</p>
                </div>
            </button>
            <button onClick={() => handleRegistrationTypeChange('team')} className={`p-6 border-2 rounded-xl text-left flex items-center gap-4 transition-all duration-300 ${formData.registrationType === 'team' ? 'border-blue-600 bg-blue-50 shadow-lg' : 'border-gray-300 hover:border-blue-400 hover:shadow-md'}`}>
                <FaUsers className="text-4xl text-blue-600 flex-shrink-0"/>
                <div>
                    <span className="font-semibold text-lg text-gray-800">Team</span>
                    <p className="text-sm text-gray-600">Register with 2 to 4 members.</p>
                </div>
            </button>
        </div>
        {formData.registrationType === 'team' && (
            <motion.div initial={{ opacity: 0, y:10 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
                <Label htmlFor="teamSize">Number of Team Members</Label>
                <Select onValueChange={(value) => handleTeamSizeChange({ target: { value } })}>
                    <SelectTrigger className="w-full mt-2"><SelectValue placeholder="Select team size" /></SelectTrigger>
                    <SelectContent>
                        {[2, 3, 4].map(size => <SelectItem key={size} value={size.toString()}>{size} Members</SelectItem>)}
                    </SelectContent>
                </Select>
            </motion.div>
        )}
    </div>
);

const ParticipantForm = memo(({ participant, onChange, onBlur, errors, isTeam = false, index = 0, handleNationalityChange }) => {
    const prefix = isTeam ? `team${index}` : 'individual';
    const getError = (fieldName) => errors[`${prefix}${fieldName}`];
    const selectedCountry = countries.find(c => c.name === participant.nationality);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><Label htmlFor={`fullName_${index}`}>Full Name</Label><Input id={`fullName_${index}`} name="fullName" value={participant.fullName} onChange={onChange} onBlur={onBlur} className={getError('fullName') ? 'border-red-500' : ''} />{getError('fullName') && <p className="error-message">{getError('fullName')}</p>}</div>
                <div><Label htmlFor={`email_${index}`}>Email</Label><Input id={`email_${index}`} type="email" name="email" value={participant.email} onChange={onChange} onBlur={onBlur} className={getError('email') ? 'border-red-500' : ''} />{getError('email') && <p className="error-message">{getError('email')}</p>}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><Label htmlFor={`nationality_${index}`}>Nationality</Label>
                    <Select value={participant.nationality} onValueChange={(value) => handleNationalityChange({ target: { value } }, isTeam ? index : null)}>
                         <SelectTrigger>
                            <div className="flex items-center gap-2 truncate">
                                {selectedCountry ? <img src={`https://flagcdn.com/w20/${selectedCountry.code.toLowerCase()}.png`} width="20" height="15" alt={`${selectedCountry.name} flag`} /> : null}
                                <span className="truncate">{selectedCountry ? selectedCountry.name : "Select Country"}</span>
                            </div>
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                            {countries.map(c => 
                                <SelectItem key={c.code} value={c.name}>
                                    <div className="flex items-center gap-2">
                                        <img src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`} width="20" height="15" alt={`${c.name} flag`} />
                                        <span>{c.name}</span>
                                    </div>
                                </SelectItem>
                            )}
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label htmlFor={`phoneNumber_${index}`}>Phone</Label>
                    <PhoneInput dialCode={participant.dialCode} phoneNumber={participant.phoneNumber} onChange={onChange} onBlur={onBlur} error={getError('phoneNumber')} />
                    {getError('phoneNumber') && <p className="error-message">{getError('phoneNumber')}</p>}
                </div>
            </div>
            <div><Label htmlFor={`collegeName_${index}`}>College Name</Label><CollegeInput value={participant.collegeName} onChange={onChange} onBlur={onBlur} error={getError('collegeName')} index={isTeam ? index : null} country={participant.nationality} />{getError('collegeName') && <p className="error-message">{getError('collegeName')}</p>}</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div><Label htmlFor={`dob_${index}`}>Date of Birth</Label><Input id={`dob_${index}`} type="date" name="dob" value={participant.dob} onChange={onChange} onBlur={onBlur} className={getError('dob') ? 'border-red-500' : ''} />{getError('dob') && <p className="error-message">{getError('dob')}</p>}</div>
                <div><Label htmlFor={`course_${index}`}>Course</Label>
                    <Select value={participant.course} onValueChange={(value) => onChange({ target: { name: 'course', value } })}>
                        <SelectTrigger className={getError('course') ? 'border-red-500' : ''}><SelectValue placeholder="Select"/></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Diploma">Diploma</SelectItem>
                            <SelectItem value="B.Arch.">B.Arch.</SelectItem>
                            <SelectItem value="M.Arch.">M.Arch.</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>{getError('course') && <p className="error-message">{getError('course')}</p>}
                </div>
                <div><Label htmlFor={`academicYear_${index}`}>Academic Year</Label>
                    <Select value={participant.academicYear} onValueChange={(value) => onChange({ target: { name: 'academicYear', value } })}>
                        <SelectTrigger className={getError('academicYear') ? 'border-red-500' : ''}><SelectValue placeholder="Select"/></SelectTrigger>
                        <SelectContent>{[...Array(5)].map((_,i)=><SelectItem key={i+1} value={`${i+1}${['st','nd','rd'][i]||'th'} Year`}>{`${i+1}${['st','nd','rd'][i]||'th'} Year`}</SelectItem>)}</SelectContent>
                    </Select>{getError('academicYear') && <p className="error-message">{getError('academicYear')}</p>}</div>
            </div>
            {participant.course === 'Other' && (
                <div className="pt-2">
                    <Label htmlFor={`otherCourse_${index}`}>Please Specify Other Course</Label>
                    <Input id={`otherCourse_${index}`} name="otherCourse" value={participant.otherCourse || ''} onChange={onChange} className="mt-2" />
                </div>
            )}
        </div>
    );
});
ParticipantForm.displayName = 'ParticipantForm';

const Step2_ParticipantDetails = ({ formData, handleInputChange, handleTeamMemberChange, handleBlur, errors, handleNationalityChange,  handleMentorChange, handleMentorNationalityChange, toggleHasMentor }) => {
    const selectedMentorCountry = countries.find(c => c.name === formData.mentor.mentorNationality);
    
    return (
    <div>
        <h3 className="text-2xl font-bold mb-2 text-left text-gray-800">Participant Details</h3>
        <p className="text-left text-gray-500 mb-8">
            {formData.registrationType === 'individual' ? "Please provide your information below." : "Please provide information for each team member."}
        </p>
        {formData.registrationType === 'individual' ? (
            <ParticipantForm participant={formData} onChange={handleInputChange} onBlur={(e) => handleBlur(e, null)} errors={errors} isTeam={false} handleNationalityChange={handleNationalityChange}/>
        ) : (
            <div className="space-y-12">
                {formData.teamMembers.map((member, index) => (
                    <div key={index} className="border-b border-gray-200 pb-10 last:border-b-0 last:pb-0">
                        <h4 className="font-bold text-xl mb-6 text-gray-800">Team Member {index + 1}</h4>
                        <ParticipantForm participant={member} onChange={(e) => handleTeamMemberChange(index, e)} onBlur={(e) => handleBlur(e, index)} errors={errors} isTeam={true} index={index} handleNationalityChange={handleNationalityChange} />
                    </div>
                ))}
            </div>
        )}

        <div className="mt-8 pt-8 border-t">
            <div className="flex items-center space-x-2 mb-4">
                <input type="checkbox" id="hasMentor" checked={formData.hasMentor} onChange={toggleHasMentor} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
                <Label htmlFor="hasMentor" className="font-medium text-gray-700">Add a Faculty Mentor (Optional)</Label>
            </div>

            <AnimatePresence>
                {formData.hasMentor && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-6" key="mentor-form">
                        <h4 className="font-bold text-xl text-gray-800">Faculty Mentor Details</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="min-w-0">
                                <Label htmlFor="mentorName">Mentor's Full Name</Label>
                                <Input id="mentorName" name="mentorName" value={formData.mentor.mentorName} onChange={handleMentorChange} onBlur={(e) => handleBlur(e, 'mentor')} className={errors.mentormentorName ? 'border-red-500' : ''}/>
                                {errors.mentormentorName && <p className="error-message">{errors.mentormentorName}</p>}
                            </div>
                            <div className="min-w-0">
                                <Label htmlFor="mentorEmail">Mentor's Email</Label>
                                <Input id="mentorEmail" name="mentorEmail" type="email" value={formData.mentor.mentorEmail} onChange={handleMentorChange} onBlur={(e) => handleBlur(e, 'mentor')} className={errors.mentormentorEmail ? 'border-red-500' : ''}/>
                                {errors.mentormentorEmail && <p className="error-message">{errors.mentormentorEmail}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="min-w-0"><Label htmlFor="mentorPosition">Position</Label><Input id="mentorPosition" name="mentorPosition" value={formData.mentor.mentorPosition} onChange={handleMentorChange} /></div>
                            <div className="min-w-0">
                                <Label>Mentor's Country</Label>
                                <Select value={formData.mentor.mentorNationality} onValueChange={(value) => handleMentorNationalityChange({ target: { value } })}>
                                    <SelectTrigger>
                                        <div className="flex items-center gap-2 truncate">
                                            {selectedMentorCountry ? <img src={`https://flagcdn.com/w20/${selectedMentorCountry.code.toLowerCase()}.png`} width="20" height="15" alt={`${selectedMentorCountry.name} flag`} /> : null}
                                            <span className="truncate">{selectedMentorCountry ? selectedMentorCountry.name : "Select Country"}</span>
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent className="max-h-60">
                                        {countries.map(c => 
                                            <SelectItem key={c.code} value={c.name}>
                                                <div className="flex items-center gap-2">
                                                    <img src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`} width="20" height="15" alt={`${c.name} flag`} />
                                                    <span>{c.name}</span>
                                                </div>
                                            </SelectItem>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="min-w-0">
                                <Label htmlFor="mentorPhoneNumber">Phone Number</Label>
                                <PhoneInput 
                                    dialCode={formData.mentor.mentorDialCode} 
                                    phoneNumber={formData.mentor.mentorPhoneNumber} 
                                    onChange={handleMentorChange} 
                                    onBlur={(e) => handleBlur(e, 'mentor')} 
                                    error={errors.mentormentorPhoneNumber}
                                    dialCodeName="mentorDialCode"
                                    phoneNumberName="mentorPhoneNumber"
                                />
                                {errors.mentormentorPhoneNumber && <p className="error-message">{errors.mentormentorPhoneNumber}</p>}
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="mentorCollege">College</Label>
                            <CollegeInput 
                                value={formData.mentor.mentorCollege} 
                                name="mentorCollege" 
                                onChange={handleMentorChange} 
                                onBlur={(e) => handleBlur(e, 'mentor')} 
                                country={formData.mentor.mentorNationality}
                                error={errors.mentormentorCollege} 
                            />
                            {errors.mentormentorCollege && <p className="error-message">{errors.mentormentorCollege}</p>}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <div className="mt-6">
            <Label htmlFor="howDidYouKnow">How did you hear about us?</Label>
            <Select onValueChange={(value) => handleInputChange({ target: { name: 'howDidYouKnow', value } })}>
                <SelectTrigger className="w-full mt-2"><SelectValue placeholder="Select an option" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Ads">Ads</SelectItem>
                    <SelectItem value="College Group">College Group</SelectItem>
                    <SelectItem value="Teachers">Teachers</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
    );
};

const Step3_Payment = ({ formData, couponCode, setCouponCode, handleApplyCoupon, couponMessage, discountInfo, calculateTotal, makePayment, loading }) => {
    const [showCoupon, setShowCoupon] = useState(false);
    const basePrice = (formData.registrationType === 'individual' ? 1 : formData.teamSize || 0) * 150;
    const discountAmount = discountInfo.type === 'percentage'
        ? basePrice * discountInfo.value
        : (discountInfo.type === 'fixed' ? discountInfo.value : 0);

    return (
        <div>
            <h3 className="text-2xl font-bold mb-2 text-left text-gray-800">Final Step: Payment</h3>
            <p className="text-left text-gray-500 mb-8">Review your order and complete the payment to finalize your registration.</p>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
                <h4 className="font-semibold text-lg text-gray-800">Order Summary</h4>
                
                <div className="space-y-3 text-sm border-t border-slate-200 pt-4">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Base Price:</span>
                        <span className="font-medium text-gray-800">₹{basePrice.toLocaleString()}</span>
                    </div>
                    {discountInfo.value > 0 && (
                        <div className="flex justify-between text-green-600">
                            <span>
                                Discount 
                                {discountInfo.type === 'percentage' && ` (${discountInfo.value * 100}%)`}
                                :
                            </span>
                            <span className="font-medium">- ₹{discountAmount.toLocaleString()}</span>
                        </div>
                    )}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200">
                    <div className="flex justify-between items-center font-bold text-xl">
                        <span className="text-gray-900">Total Payable:</span>
                        <span className="text-blue-600">₹{calculateTotal().toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <div className="mt-6">
                <AnimatePresence>
                    {showCoupon ? (
                        <motion.div
                            key="coupon-input"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex gap-2"
                        >
                            <Input id="couponCode" type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="Enter code" className="flex-grow"/>
                            <Button onClick={handleApplyCoupon} variant="outline">Apply</Button>
                        </motion.div>
                    ) : (
                        <Button variant="link" onClick={() => setShowCoupon(true)} className="text-blue-600 p-0 h-auto text-sm">
                            <FaTicketAlt className="mr-2"/> Have a coupon code?
                        </Button>
                    )}
                </AnimatePresence>
                {couponMessage.text && <p className={`text-xs mt-2 ${couponMessage.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>{couponMessage.text}</p>}
            </div>

            <Button onClick={makePayment} disabled={loading} size="lg" className="w-full text-lg py-7 mt-8 bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-300 transform hover:-translate-y-0.5">
                {loading ? <><Loader2 className="inline-block animate-spin mr-2"/>Processing...</> : `Pay ₹${calculateTotal().toLocaleString()}`}
            </Button>
        </div>
    );
};

// --- MAIN WRAPPER COMPONENT ---
export default function RegistrationForm() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(null); 
    const [formData, setFormData] = useState({
        registrationType: "", teamSize: "", teamMembers: [],
        fullName: "", email: "", phoneNumber: "", dob: "", collegeName: "",
        course: "", otherCourse: "", academicYear: "", nationality: "India", dialCode: "+91",
        howDidYouKnow: "", hasMentor: false,
        mentor: {
            mentorName: "",
            mentorEmail: "",
            mentorCollege: "",
            mentorPosition: "",
            mentorPhoneNumber: "",
            mentorNationality: "India",
            mentorDialCode: "+91",
        }
    });
    const [errors, setErrors] = useState({});
    
    const [couponCode, setCouponCode] = useState("");
    const [discountInfo, setDiscountInfo] = useState({ type: null, value: 0 });
    const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });

    const nextStep = () => {
      window.scrollTo(0, 0);
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
    const prevStep = () => {
        window.scrollTo(0, 0);
        setCurrentStep(prev => Math.max(prev - 1, 1));
    }

    const handleNationalityChange = useCallback((event, index = null) => {
        const { value } = event.target;
        const country = countries.find((c) => c.name === value);
        if (country) {
            const newValues = { nationality: country.name, dialCode: country.dial_code, phoneNumber: '' };
            if (index !== null) {
                setFormData(prev => {
                    const updatedMembers = [...prev.teamMembers];
                    updatedMembers[index] = { ...updatedMembers[index], ...newValues, collegeName: '' };
                    return { ...prev, teamMembers: updatedMembers };
                });
            } else {
                setFormData(prev => ({ ...prev, ...newValues, collegeName: '' }));
            }
        }
    }, []);

    const handleMentorNationalityChange = useCallback((event) => {
        const { value } = event.target;
        const country = countries.find((c) => c.name === value);
        if (country) {
            setFormData(prev => ({
                ...prev,
                mentor: {
                    ...prev.mentor,
                    mentorNationality: country.name,
                    mentorDialCode: country.dial_code,
                    mentorPhoneNumber: '',
                    mentorCollege: ''
                }
            }));
        }
    }, []);
    
    const handleRegistrationTypeChange = useCallback((value) => {
        setFormData(prev => ({ 
            ...prev, 
            registrationType: value, 
            teamSize: value === "team" ? prev.teamSize : "", 
            teamMembers: value === "team" ? prev.teamMembers : [] 
        }));
        setErrors({});
    }, []);

    const handleTeamSizeChange = useCallback((e) => {
        const teamSize = parseInt(e.target.value, 10) || 0;
        setFormData(prev => ({
            ...prev, teamSize,
            teamMembers: Array.from({ length: teamSize }, (_, i) => prev.teamMembers[i] || {
                fullName: "", email: "", phoneNumber: "", academicYear: "", dob: "", collegeName: "",
                course: "", otherCourse: "", nationality: "India", dialCode: "+91",
            })
        }));
        setErrors({});
    }, []);
    
    const handleTeamMemberChange = useCallback((index, event) => {
        const { name, value } = event.target;
        setFormData(prev => {
            const updatedMembers = [...prev.teamMembers];
            updatedMembers[index] = { ...updatedMembers[index], [name]: value };
            return { ...prev, teamMembers: updatedMembers };
        });
    }, []);

    const handleMentorChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            mentor: {
                ...prev.mentor,
                [name]: value
            }
        }));
    }, []);

    const toggleHasMentor = useCallback(() => {
        setFormData(prev => ({ ...prev, hasMentor: !prev.hasMentor }));
    }, []);
    
    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);

    const validateEmail = (email) => String(email).toLowerCase().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    
    const validateField = (name, value, context = {}) => {
        switch (name) {
            case 'fullName': return (!value?.trim() || value.trim().length < 3) ? "Full name is required" : '';
            case 'email': return !validateEmail(value) ? "A valid email is required" : '';
            case 'mentorEmail': return !validateEmail(value) ? "A valid mentor email is required" : '';
            case 'phoneNumber':
            case 'mentorPhoneNumber': {
                if (!value?.trim()) return "A phone number is required";
                const dialCode = name === 'mentorPhoneNumber' ? context.mentorDialCode : context.dialCode;
                const country = countries.find(c => c.dial_code === dialCode);
                if (!country) return "Invalid country code selected.";
                
                return isValidPhoneNumber(`${dialCode}${value}`, country.code) 
                    ? '' 
                    : `Please enter a valid phone number for ${country.name}.`;
            }
            case 'dob': return !value ? "Date of Birth is required" : '';
            case 'collegeName': return !value?.trim() ? "College name is required" : '';
            case 'course': return !value ? "Course selection is required" : '';
            case 'academicYear': return !value ? "Academic year is required" : '';
            case 'mentorName': return (!value?.trim() || value.trim().length < 3) ? "Mentor's name is required" : '';
            case 'mentorCollege': return !value?.trim() ? "Mentor's college is required" : '';
            default: return '';
        }
    };

    const handleBlur = useCallback((e, scope = null) => {
        const { name, value } = e.target;
        
        let context = formData;
        if (scope === 'mentor') {
            context = formData.mentor;
        } else if (typeof scope === 'number') {
            context = formData.teamMembers[scope];
        }

        const error = validateField(name, value, context);
        
        const prefix = scope === 'mentor' ? 'mentor' : (typeof scope === 'number' ? `team${scope}` : 'individual');
        
        const errorKey = (name === 'dialCode' || name === 'mentorDialCode') ? 'phoneNumber' : name;
        const errorKeyName = name.startsWith('mentor') ? `mentor${errorKey.charAt(0).toUpperCase() + errorKey.slice(1)}` : `${prefix}${errorKey}`;
        
        setErrors(prev => ({ ...prev, [errorKeyName]: error }));
    }, [formData]);

    const validateStep1 = () => {
        if (!formData.registrationType) {
            toast.error('Please select a registration type.');
            return false;
        }
        if (formData.registrationType === 'team' && (!formData.teamSize || formData.teamSize < 2)) {
            toast.error('Please select your team size.');
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        let isValid = true;
        const newErrors = {};
        const fieldsToValidate = ['fullName', 'email', 'phoneNumber', 'dob', 'collegeName', 'course', 'academicYear'];
        
        const validateParticipant = (p, prefix) => {
            fieldsToValidate.forEach(field => {
                const error = validateField(field, p[field], p);
                if (error) {
                    isValid = false;
                    newErrors[`${prefix}${field}`] = error;
                }
            });
        };

        if (formData.registrationType === 'individual') {
            validateParticipant(formData, 'individual');
        } else {
            formData.teamMembers.forEach((member, i) => validateParticipant(member, `team${i}`));
        }

        if (formData.hasMentor) {
            const mentorFields = ['mentorName', 'mentorEmail', 'mentorPhoneNumber', 'mentorCollege'];
            mentorFields.forEach(field => {
                const error = validateField(field, formData.mentor[field], formData.mentor);
                if(error) {
                    isValid = false;
                    newErrors[`mentor${field}`] = error;
                }
            });
        }
        
        setErrors(newErrors);
        if (!isValid) toast.error("Please fill all required fields correctly.", { icon: '🙏' });
        return isValid;
    };

    const handleNext = () => {
        if (currentStep === 1 && validateStep1()) nextStep();
        else if (currentStep === 2 && validateStep2()) nextStep();
    };
    
    const handleApplyCoupon = async () => {
      if (!couponCode) return setCouponMessage({ type: 'error', text: 'Please enter a coupon code.' });
      try {
          const res = await fetch("/api/verify-registration-coupon", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ code: couponCode }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error);
          setDiscountInfo({ type: data.discountType, value: data.discountValue });
          if (data.discountType === 'percentage') {
            setCouponMessage({ type: 'success', text: `Success! You get a ${data.discountValue * 100}% discount.` });
          } else {
            setCouponMessage({ type: 'success', text: `Success! You get a ₹${data.discountValue} discount.` });
          }
      } catch (err) {
          setDiscountInfo({ type: null, value: 0 });
          setCouponMessage({ type: 'error', text: err.message });
      }
    };
    
    const calculateTotal = useCallback(() => {
        const basePrice = (formData.registrationType === 'individual' ? 1 : formData.teamSize || 0) * 150;
        if (discountInfo.type === 'percentage') {
            return Math.round(basePrice * (1 - discountInfo.value));
        } else if (discountInfo.type === 'fixed') {
            return Math.max(0, basePrice - discountInfo.value);
        }
        return basePrice;
    }, [formData.registrationType, formData.teamSize, discountInfo]);
    
    const processBackendTasks = async (paymentData) => {
        // This function now runs in the background and does not block the UI.
        try {
            // The verification is now part of this background process.
            const verifyRes = await fetch("/api/paymentverify", {
                method: "POST",
                body: JSON.stringify(paymentData),
                headers: { "Content-Type": "application/json" },
            });
    
            if ((await verifyRes.json()).message !== "success") {
                // If verification fails, we should log this and perhaps alert an admin.
                // The user is already on the success page, so we can't show a toast.
                console.error("CRITICAL: Payment verification failed for payment ID:", paymentData.razorpay_payment_id);
                // Optionally, save failed verifications to a database for manual review.
                return; 
            }
    
            // If verification is successful, proceed to save form data and send emails.
            await axios.post("/api/form", { formData, paymentData, couponCode });
    
            const emailPayload = { paymentId: paymentData.razorpay_payment_id };
            if (formData.registrationType === "team") {
                emailPayload.teamMembers = formData.teamMembers.map((m) => ({
                    name: m.fullName,
                    email: m.email,
                }));
            } else {
                emailPayload.individual = {
                    name: formData.fullName,
                    email: formData.email,
                };
            }
            await axios.post("/api/email", emailPayload);
    
            console.log("Backend tasks for payment ID", paymentData.razorpay_payment_id, "completed successfully.");
    
        } catch (err) {
            console.error("Error during background processing:", err);
            // Log the error for debugging.
        }
    };
    
    const makePayment = async (e) => {
        e.preventDefault();
        if (!validateStep2()) return;
        const totalAmount = calculateTotal();
        if (totalAmount === 0) return handleFreeRegistration();
        
        setLoading('creating_order');
        try {
            const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
            const { data } = await axios.post("/api/razorpay", { totalAmount: totalAmount * 100 });
            if (!data || !data.order) throw new Error("Payment order creation failed.");

            const options = {
                key, name: "DiscoverArch", currency: "INR", amount: data.order.amount,
                description: "Competition Registration Fees", order_id: data.order.id,
                handler: (response) => {
                    // **IMMEDIATELY REDIRECT TO A PENDING/SUCCESS PAGE**
                    // The backend tasks will run after the redirect.
                    const paymentData = { 
                        razorpay_payment_id: response.razorpay_payment_id, 
                        razorpay_order_id: response.razorpay_order_id, 
                        razorpay_signature: response.razorpay_signature 
                    };
                    
                    // Show success page immediately.
                    router.push(`/paymentsuccess?paymentid=${paymentData.razorpay_payment_id}`);
                    
                    // Run verification and other tasks in the background.
                    processBackendTasks(paymentData); 
                },
                prefill: { name: formData.fullName, email: formData.email },
            };
            const rzp = new window.Razorpay(options);
            rzp.open();
            rzp.on("payment.failed", () => {
                toast.error("Payment cancelled. Please try again.");
                setLoading(null);
            });
        } catch (err) {
            toast.error(err.message || "An error occurred during payment.");
            setLoading(null);
        }
    };
    
    const handleFreeRegistration = async () => {
        setLoading('verifying');
        try {
            const paymentData = {
                razorpay_payment_id: `${new Date().getTime()}`,
                razorpay_order_id: 'N/A',
                razorpay_signature: 'N/A',
            };
            await axios.post("/api/form", { formData, paymentData, couponCode });
            const emailPayload = { paymentId: paymentData.razorpay_payment_id };
            if (formData.registrationType === "team") {
                emailPayload.teamMembers = formData.teamMembers.map(m => ({ name: m.fullName, email: m.email }));
            } else {
                emailPayload.individual = { name: formData.fullName, email: formData.email };
            }
            await axios.post("/api/email", emailPayload);
            toast.success("Registration Complete!");
            router.push(`/paymentsuccess?paymentid=${paymentData.razorpay_payment_id}`);
        } catch (err) {
            toast.error(err.response?.data?.msg || "An error occurred during free registration.");
        } finally {
            setLoading(null);
        }
    };
    
    return (
      <section className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
        {loading && <Loader phase={loading} />}
        <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
        
        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-4 bg-slate-800 text-white rounded-2xl p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden" style={{backgroundImage: 'url(/assets/ui/squares.svg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
              <div className="relative z-10">
                  <h2 className="text-3xl font-bold">Start Your Design Journey</h2>
                  <p className="mt-4 text-slate-300/90">Join the competition and showcase your talent to a global audience. Let's build the future together.</p>
                  <div className="mt-12">
                     <StepIndicator currentStep={currentStep} />
                  </div>
              </div>
              <div className="relative z-10 mt-10">
                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg border border-white/20">
                      <FaRegCreditCard className="text-2xl text-green-300"/>
                      <div>
                          <p className="font-semibold">Secure Payments</p>
                          <p className="text-sm text-slate-300">Powered by Razorpay</p>
                      </div>
                  </div>
              </div>
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <AnimatePresence mode="wait">
                  <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                      {currentStep === 1 && <Step1_RegistrationType formData={formData} handleRegistrationTypeChange={handleRegistrationTypeChange} handleTeamSizeChange={handleTeamSizeChange} />}
                      {currentStep === 2 && <Step2_ParticipantDetails formData={formData} handleInputChange={handleInputChange} handleTeamMemberChange={handleTeamMemberChange} handleBlur={handleBlur} errors={errors} handleNationalityChange={handleNationalityChange} handleMentorChange={handleMentorChange} handleMentorNationalityChange={handleMentorNationalityChange} toggleHasMentor={toggleHasMentor} />}
                      {currentStep === 3 && <Step3_Payment formData={formData} couponCode={couponCode} setCouponCode={setCouponCode} handleApplyCoupon={handleApplyCoupon} couponMessage={couponMessage} discountInfo={discountInfo} calculateTotal={calculateTotal} makePayment={makePayment} loading={loading} />}
                  </motion.div>
              </AnimatePresence>

              <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
                  <Button variant="outline" onClick={prevStep} disabled={currentStep === 1} className="flex items-center gap-2 px-6 py-2.5 font-semibold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm">
                      <FaArrowLeft /> Back
                  </Button>
                  {currentStep < 3 ? (
                      <Button onClick={handleNext} className="flex items-center gap-2 px-6 py-2.5 font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md hover:shadow-blue-300">
                          Next <FaArrowRight />
                      </Button>
                  ) : <div className="w-[107px]"></div>}
              </div>
          </div>
        </div>
        
        <style jsx>{`
            .error-message { 
                @apply text-red-600 text-xs mt-1.5;
            }
        `}</style>
      </section>
    );
};