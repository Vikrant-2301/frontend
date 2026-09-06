//
"use client";
import React, { useState, useCallback, memo, useEffect, useMemo } from "react";
import { FaUsers, FaUser, FaCheck, FaShieldAlt, FaTicketAlt, FaArrowRight, FaArrowLeft, FaPaypal, FaCreditCard } from "react-icons/fa";
import { HiOutlineBuildingLibrary } from "react-icons/hi2";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { countries } from "@/data/countries";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { fetchAllCompetitions } from "@/hooks/api";

// --- Utilities ---

// Fixed: Use Image for flags instead of Emojis (Windows/Old OS fix)
const FlagImage = ({ countryCode, className = "w-5 h-4 object-cover rounded-sm flex-shrink-0" }) => {
    if (!countryCode || typeof countryCode !== 'string') return <span className="w-5 h-4 bg-gray-100 rounded-sm flex-shrink-0"></span>;
    return (
        <img
            src={`https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`}
            srcSet={`https://flagcdn.com/w80/${countryCode.toLowerCase()}.png 2x`}
            width="20"
            height="15"
            alt={countryCode}
            className={className}
            loading="lazy"
        />
    );
};

// --- Memoized UI Components to prevent Lag ---

const Loader = ({ phase = 'creating_order' }) => {
    const messages = {
        creating_order: { title: "Processing Securely", subtitle: "Preparing your registration..." },
        verifying: { title: "Verifying Payment", subtitle: "Please do not close this window." },
        saving: { title: "Saving Registration", subtitle: "Finalizing your registration securely..." },
        redirecting: { title: "Redirecting", subtitle: "Preparing your confirmation page..." }
    };
    const currentMessage = messages[phase] || messages.creating_order;
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-[9999]">
            <div className="p-8 flex flex-col justify-center items-center text-center">
                <Loader2 className="w-12 h-12 text-black animate-spin mb-5" />
                <h2 className="text-xl font-bold text-gray-900">{currentMessage.title}</h2>
                <p className="text-gray-500 mt-2">{currentMessage.subtitle}</p>
            </div>
        </div>
    );
};

const VerticalStepper = memo(({ currentStep }) => {
    const steps = [
        { id: 1, label: "Mode", sub: "Select type" },
        { id: 2, label: "Details", sub: "Participant info" },
        { id: 3, label: "Payment", sub: "Checkout" }
    ];

    return (
        <div className="relative">
            <div className="absolute left-[19px] top-4 bottom-10 w-0.5 bg-gray-200 z-0"></div>
            <div className="space-y-10 relative z-10">
                {steps.map((step) => {
                    const isActive = currentStep === step.id;
                    const isCompleted = currentStep > step.id;
                    return (
                        <div key={step.id} className="flex items-start gap-4">
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                                ${isActive || isCompleted ? 'bg-black border-black text-white' : 'bg-white border-gray-200 text-gray-400'}
                            `}>
                                {isCompleted ? <FaCheck className="text-xs" /> : step.id}
                            </div>
                            <div className="pt-1">
                                <p className={`text-xs font-bold tracking-wider uppercase mb-0.5 ${isActive ? 'text-black' : 'text-gray-400'}`}>
                                    Step 0{step.id}
                                </p>
                                <p className={`font-bold text-lg leading-none ${isActive ? 'text-black' : 'text-gray-300'}`}>
                                    {step.label}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
});
VerticalStepper.displayName = "VerticalStepper";

// Optimized Country Select
const MemoizedCountrySelect = memo(({ value, onChange, placeholder = "Select Country" }) => {
    const countryItems = useMemo(() => countries.map(c => (
        <SelectItem key={c.code} value={c.name}>
            <div className="flex items-center gap-2">
                <FlagImage countryCode={c.code} />
                <span className="truncate">{c.name}</span>
            </div>
        </SelectItem>
    )), []);

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="bg-gray-50 border-gray-200 h-11 w-full">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
                {countryItems}
            </SelectContent>
        </Select>
    );
});
MemoizedCountrySelect.displayName = "MemoizedCountrySelect";

// Optimized Phone Input (Fixed Input Issue & Double Flag)
const MemoizedPhoneInput = memo(({ dialCode, countryCode, phoneNumber, onDialCodeChange, onPhoneChange, error }) => {

    // 1. Create unique values for items: "dial_code###country_code"
    const dialCodeItems = useMemo(() => countries.map(c => {
        const uniqueValue = `${c.dial_code}###${c.code}`;
        return (
            <SelectItem key={c.code} value={uniqueValue} className="pl-2">
                <div className="flex items-center gap-2 w-full">
                    <FlagImage countryCode={c.code} />
                    <span className="font-medium text-gray-700 w-12">{c.dial_code}</span>
                    <span className="text-xs text-gray-400 truncate flex-1">{c.name}</span>
                </div>
            </SelectItem>
        );
    }), []);

    // 2. Determine current controlled value based on props
    // We try to match both dialCode and countryCode first, then just dialCode
    const currentSelectValue = useMemo(() => {
        if (!dialCode) return "+91###IN"; // Default

        // Try exact match with countryCode if available
        if (countryCode) {
            const exactMatch = countries.find(c => c.dial_code === dialCode && c.code === countryCode);
            if (exactMatch) return `${exactMatch.dial_code}###${exactMatch.code}`;
        }

        // Fallback: find first country with this dial code
        const fuzzyMatch = countries.find(c => c.dial_code === dialCode);
        if (fuzzyMatch) return `${fuzzyMatch.dial_code}###${fuzzyMatch.code}`;

        return "+91###IN"; // Ultimate fallback
    }, [dialCode, countryCode]);

    // 3. Handle change: extract dial code from unique value
    const handleValueChange = useCallback((val) => {
        const [newDialCode] = val.split("###");
        if (newDialCode) onDialCodeChange(newDialCode);
    }, [onDialCodeChange]);

    return (
        <div className={`flex items-center w-full rounded-md border bg-white ring-offset-background focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-1 ${error ? 'border-red-500' : 'border-gray-200'}`}>
            <Select value={currentSelectValue} onValueChange={handleValueChange}>
                <SelectTrigger className="w-[100px] border-0 focus:ring-0 shadow-none rounded-r-none bg-gray-50 text-gray-700 h-10 font-medium px-2">
                    <div className="flex items-center gap-2">
                        {/* We use current value to verify what to show, but simpler to just show props */}
                        <FlagImage countryCode={currentSelectValue.split("###")[1]} />
                        <span className="text-sm">{dialCode || "+91"}</span>
                    </div>
                </SelectTrigger>
                <SelectContent className="max-h-[300px] w-[340px]">
                    {dialCodeItems}
                </SelectContent>
            </Select>
            <div className="h-6 w-px bg-gray-200"></div>
            <Input
                type="tel"
                name="phoneNumber"
                value={phoneNumber}
                onChange={onPhoneChange}
                className="border-0 h-10 focus-visible:ring-0 shadow-none px-3 flex-1 bg-transparent"
                placeholder="9876543210"
            />
        </div>
    );
});
MemoizedPhoneInput.displayName = "MemoizedPhoneInput";

// --- Form Steps ---

const Step1_Mode = memo(({ formData, competitions, onSelectCompetition, handleRegistrationTypeChange, handleTeamSizeChange }) => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
        <h3 className="text-3xl font-bold text-gray-900 mb-2">Select Competition & Mode</h3>
        <p className="text-gray-500 mb-8">Choose the competition and how you would like to enter.</p>

        <div className="space-y-6">
            <div className="space-y-2">
                <Label className="font-semibold text-gray-700">Select Competition</Label>
                <Select value={formData.competitionId} onValueChange={onSelectCompetition}>
                    <SelectTrigger className="w-full h-12 bg-white border-gray-200">
                        <SelectValue placeholder={competitions.length > 0 ? "Select a competition" : "No active competitions"} />
                    </SelectTrigger>
                    <SelectContent>
                        {competitions.length > 0 ? (
                            competitions.map((c) => (
                                <SelectItem key={c._id} value={c._id}>{c.name}</SelectItem>
                            ))
                        ) : (
                            <div className="p-3 text-center text-sm text-gray-500">No active competitions available</div>
                        )}
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-4 pt-2">
                {/* Individual Card */}
                <div
                    onClick={() => handleRegistrationTypeChange('individual')}
                    className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-5 group
                        ${formData.registrationType === 'individual'
                            ? 'border-black bg-gray-50 ring-1 ring-black/5'
                            : 'border-gray-100 hover:border-gray-300 bg-white shadow-sm hover:shadow-md'
                        }`}
                >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-colors
                        ${formData.registrationType === 'individual' ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>
                        <FaUser />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-900">Individual Entry</h4>
                        <p className="text-sm text-gray-500">Participate as a solo candidate.</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                         ${formData.registrationType === 'individual' ? 'border-black' : 'border-gray-300'}`}>
                        {formData.registrationType === 'individual' && <div className="w-3 h-3 rounded-full bg-black" />}
                    </div>
                </div>

                {/* Team Card */}
                <div
                    onClick={() => handleRegistrationTypeChange('team')}
                    className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-5 group
                        ${formData.registrationType === 'team'
                            ? 'border-black bg-gray-50 ring-1 ring-black/5'
                            : 'border-gray-100 hover:border-gray-300 bg-white shadow-sm hover:shadow-md'
                        }`}
                >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-colors
                        ${formData.registrationType === 'team' ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>
                        <FaUsers />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-900">Team Entry</h4>
                        <p className="text-sm text-gray-500">Participate as a group (2-4 members).</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                         ${formData.registrationType === 'team' ? 'border-black' : 'border-gray-300'}`}>
                        {formData.registrationType === 'team' && <div className="w-3 h-3 rounded-full bg-black" />}
                    </div>
                </div>

                <AnimatePresence>
                    {formData.registrationType === 'team' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pt-2 pl-2 overflow-hidden"
                        >
                            <Label className="text-sm font-semibold text-gray-600 mb-2 block">How many members?</Label>
                            <div className="flex gap-3">
                                {[2, 3, 4].map(size => (
                                    <button
                                        key={size}
                                        onClick={() => handleTeamSizeChange({ target: { value: size } })}
                                        className={`px-6 py-2 rounded-lg border text-sm font-medium transition-colors
                                            ${formData.teamSize === size
                                                ? 'bg-black text-white border-black'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                            }`}
                                    >
                                        {size} Members
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    </div>
));
Step1_Mode.displayName = "Step1_Mode";

// Highly Optimized Participant Form
const ParticipantForm = memo(({ participant, index, onUpdate, onBlur, errors, isTeam }) => {
    const handleChange = useCallback((e) => {
        onUpdate(index, e);
    }, [index, onUpdate]);

    const handleDialCodeChange = useCallback((val) => {
        onUpdate(index, { target: { name: 'dialCode', value: val } });
    }, [index, onUpdate]);

    const handleCountryChange = useCallback((val) => {
        // Find country to update dial code automatically
        const country = countries.find(c => c.name === val);
        // Dispatch both updates
        onUpdate(index, { target: { name: 'nationality', value: val } });
        if (country) {
            onUpdate(index, { target: { name: 'dialCode', value: country.dial_code } });
        }
    }, [index, onUpdate]);

    const prefix = isTeam ? `team${index}` : 'individual';
    const getError = (fieldName) => errors[`${prefix}${fieldName}`];

    // Find country object for flag display
    const selectedCountry = countries.find(c => c.name === participant.nationality);

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Full Name</Label>
                    <Input name="fullName" value={participant.fullName} onChange={handleChange} onBlur={(e) => onBlur(e, index)}
                        className={`bg-gray-50 border-gray-200 focus:bg-white h-11 ${getError('fullName') ? 'border-red-500' : ''}`} placeholder="John Doe" />
                    {getError('fullName') && <p className="text-red-500 text-xs">{getError('fullName')}</p>}
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Email</Label>
                    <Input type="email" name="email" value={participant.email} onChange={handleChange} onBlur={(e) => onBlur(e, index)}
                        className={`bg-gray-50 border-gray-200 focus:bg-white h-11 ${getError('email') ? 'border-red-500' : ''}`} placeholder="john@example.com" />
                    {getError('email') && <p className="text-red-500 text-xs">{getError('email')}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Nationality</Label>
                    <MemoizedCountrySelect
                        value={participant.nationality}
                        onChange={handleCountryChange}
                    />
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Phone</Label>
                    <MemoizedPhoneInput
                        dialCode={participant.dialCode}
                        countryCode={selectedCountry?.code}
                        phoneNumber={participant.phoneNumber}
                        onDialCodeChange={handleDialCodeChange}
                        onPhoneChange={handleChange}
                        error={getError('phoneNumber')}
                    />
                    {getError('phoneNumber') && <p className="text-red-500 text-xs">{getError('phoneNumber')}</p>}
                </div>
            </div>

            <div className="space-y-1.5">
                <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">College Name</Label>
                <div className="relative">
                    <HiOutlineBuildingLibrary className="absolute left-3 top-3.5 text-gray-400 text-lg" />
                    <Input name="collegeName" value={participant.collegeName || ''} onChange={handleChange} onBlur={(e) => onBlur(e, index)}
                        className={`pl-10 bg-gray-50 border-gray-200 focus:bg-white h-11 ${getError('collegeName') ? 'border-red-500' : ''}`} placeholder="University of Architecture" />
                </div>
                {getError('collegeName') && <p className="text-red-500 text-xs">{getError('collegeName')}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">DOB</Label>
                    <Input type="date" name="dob" value={participant.dob} onChange={handleChange} onBlur={(e) => onBlur(e, index)}
                        className={`bg-gray-50 border-gray-200 focus:bg-white h-11 ${getError('dob') ? 'border-red-500' : ''}`} />
                    {getError('dob') && <p className="text-red-500 text-xs">{getError('dob')}</p>}
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Course</Label>
                    <Select value={participant.course} onValueChange={(value) => handleChange({ target: { name: 'course', value } })}>
                        <SelectTrigger className={`bg-gray-50 border-gray-200 h-11 ${getError('course') ? 'border-red-500' : ''}`}><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                            {["Diploma", "B.Arch.", "M.Arch.", "Other"].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Year</Label>
                    <Select value={participant.academicYear} onValueChange={(value) => handleChange({ target: { name: 'academicYear', value } })}>
                        <SelectTrigger className={`bg-gray-50 border-gray-200 h-11 ${getError('academicYear') ? 'border-red-500' : ''}`}><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>{[...Array(5)].map((_, i) => <SelectItem key={i + 1} value={`${i + 1}${['st', 'nd', 'rd'][i] || 'th'} Year`}>{`${i + 1}${['st', 'nd', 'rd'][i] || 'th'} Year`}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
            </div>
            {participant.course === 'Other' && (
                <Input name="otherCourse" value={participant.otherCourse || ''} onChange={handleChange} placeholder="Please specify course" className="bg-gray-50 h-11 mt-2" />
            )}
        </div>
    );
});
ParticipantForm.displayName = 'ParticipantForm';

const Step2_Details = memo(({ formData, onUpdateIndividual, onUpdateTeam, handleBlur, errors, handleMentorChange, toggleHasMentor, handleInputChange }) => {
    // Find mentor country object
    const mentorCountry = countries.find(c => c.name === formData.mentor.mentorNationality);

    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Participant Details</h3>

            {formData.registrationType === 'individual' ? (
                <ParticipantForm
                    participant={formData}
                    index={null}
                    onUpdate={onUpdateIndividual}
                    onBlur={handleBlur}
                    errors={errors}
                    isTeam={false}
                />
            ) : (
                <div className="space-y-10">
                    {formData.teamMembers.map((member, index) => (
                        <div key={index} className="border border-gray-100 rounded-xl p-6 shadow-sm bg-white">
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">{index + 1}</span>
                                <h4 className="font-bold text-lg text-gray-800">Team Member {index + 1}</h4>
                            </div>
                            <ParticipantForm
                                participant={member}
                                index={index}
                                onUpdate={onUpdateTeam}
                                onBlur={handleBlur}
                                errors={errors}
                                isTeam={true}
                            />
                        </div>
                    ))}
                </div>
            )}

            {/* Mentor Section */}
            <div className="mt-8 border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors bg-white shadow-sm">
                <div className="flex items-center justify-between cursor-pointer" onClick={toggleHasMentor}>
                    <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded border border-gray-300 flex items-center justify-center transition-colors ${formData.hasMentor ? 'bg-black border-black' : 'bg-white'}`}>
                            {formData.hasMentor && <FaCheck className="text-white text-xs" />}
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900">Add Faculty Mentor</h4>
                            <p className="text-sm text-gray-500">Optional: Include a professor/guide.</p>
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {formData.hasMentor && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                            <div className="pt-6 space-y-5 border-t mt-4 border-gray-100">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1.5"><Label className="text-xs uppercase font-bold text-gray-500">Name</Label><Input name="mentorName" value={formData.mentor.mentorName} onChange={handleMentorChange} onBlur={(e) => handleBlur(e, 'mentor')} className="bg-gray-50 border-gray-200 h-11" /></div>
                                    <div className="space-y-1.5"><Label className="text-xs uppercase font-bold text-gray-500">Email</Label><Input name="mentorEmail" value={formData.mentor.mentorEmail} onChange={handleMentorChange} onBlur={(e) => handleBlur(e, 'mentor')} className="bg-gray-50 border-gray-200 h-11" /></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-gray-500">Position</Label>
                                        <Input
                                            name="mentorPosition"
                                            value={formData.mentor.mentorPosition}
                                            onChange={handleMentorChange}
                                            onBlur={(e) => handleBlur(e, 'mentor')}
                                            placeholder="e.g. Assistant Professor"
                                            className="bg-gray-50 border-gray-200 h-11"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-gray-500">College</Label>
                                        <Input
                                            name="mentorCollege"
                                            value={formData.mentor.mentorCollege}
                                            onChange={handleMentorChange}
                                            onBlur={(e) => handleBlur(e, 'mentor')}
                                            className="bg-gray-50 border-gray-200 h-11"
                                        />
                                    </div>
                                </div>

                                {/* Updated Grid: Country & Phone */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-gray-500">Country</Label>
                                        <MemoizedCountrySelect
                                            value={formData.mentor.mentorNationality}
                                            onChange={(val) => {
                                                const country = countries.find(c => c.name === val);
                                                handleMentorChange({ target: { name: 'mentorNationality', value: val } });
                                                if (country) handleMentorChange({ target: { name: 'mentorDialCode', value: country.dial_code } });
                                            }}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-gray-500">Phone</Label>
                                        <MemoizedPhoneInput
                                            dialCode={formData.mentor.mentorDialCode}
                                            countryCode={mentorCountry?.code}
                                            phoneNumber={formData.mentor.mentorPhoneNumber}
                                            onDialCodeChange={(val) => handleMentorChange({ target: { name: 'mentorDialCode', value: val } })}
                                            onPhoneChange={(e) => handleMentorChange({ target: { name: 'mentorPhoneNumber', value: e.target.value } })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-8 space-y-2">
                <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Source</Label>
                <Select onValueChange={(value) => handleInputChange({ target: { name: 'howDidYouKnow', value } })}>
                    <SelectTrigger className="w-full h-12 bg-white border-gray-200"><SelectValue placeholder="How did you hear about us?" /></SelectTrigger>
                    <SelectContent>
                        {["Instagram", "LinkedIn", "Facebook", "Ads", "College Group", "Teachers", "Other"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
});
Step2_Details.displayName = "Step2_Details";

const Step3_Payment = memo(({ basePrice, formData, couponCode, setCouponCode, handleApplyCoupon, couponMessage, discountInfo, calculateTotal, makePayment, loading, orderCurrency }) => {
    const currencySymbol = orderCurrency === 'USD' ? '$' : '₹';
    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Checkout & Payment</h3>
            <p className="text-gray-500 mb-8">Review your details and finalize your registration.</p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

                {/* Invoice Section (Left) */}
                <div className="md:col-span-7 bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">INVOICE</span>
                            <h4 className="text-xl font-bold text-gray-900">
                                {formData.competitionName ? `Competition — ${formData.competitionName}` : "Competition"}
                            </h4>
                            <p className="text-sm text-gray-400">
                                {formData.competitionName ? `${formData.competitionName} Registration` : "Registration"}
                            </p>
                        </div>
                        <div className="p-2 bg-gray-50 rounded text-gray-400">
                            <FaTicketAlt />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Bill To</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold">
                                    {formData.registrationType === 'individual' ? formData.fullName?.charAt(0) : 'T'}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">
                                        {formData.registrationType === 'individual' ? formData.fullName : `Team of ${formData.teamSize}`}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {formData.registrationType === 'individual' ? formData.email : formData.teamMembers[0]?.email}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center py-4 border-t border-gray-100">
                            <span className="text-gray-600">Participation Type</span>
                            <span className="font-bold text-gray-900 capitalize">{formData.registrationType} Entry</span>
                        </div>

                        <div className="flex justify-between items-center py-4 border-t border-gray-100">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-bold text-gray-900">{currencySymbol}{basePrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                        </div>

                        {discountInfo.value > 0 && (
                            <div className="flex justify-between items-center py-4 border-t border-gray-100 text-blue-600">
                                <span>Discount {discountInfo.type === 'percentage' && `(${discountInfo.value * 100}%)`}</span>
                                <span className="font-bold">- {currencySymbol}{(basePrice - calculateTotal()).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            </div>
                        )}

                        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                            <span className="text-gray-400 text-sm">Total Amount Payable</span>
                            <span className="font-bold text-2xl text-gray-900">{currencySymbol}{calculateTotal().toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Method Section (Right) */}
                <div className="md:col-span-5 space-y-6">
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Payment Method</p>
                        <div className="border border-gray-200 rounded-xl p-4 flex items-center justify-between bg-white hover:border-black transition-colors cursor-pointer ring-1 ring-black/5">
                            <div className="flex items-center gap-3">
                                <div className="bg-[#0c2340] p-2 rounded text-white">
                                    <FaCreditCard className="text-sm" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-semibold text-sm">Razorpay Secure</span>
                                    <span className="text-xs text-gray-400">Cards, UPI, NetBanking</span>
                                </div>
                            </div>
                            <div className="w-4 h-4 rounded-full border-4 border-black"></div>
                        </div>
                    </div>

                    {/* Important Note for International Users */}
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                        <h5 className="text-amber-800 font-bold text-xs uppercase mb-2 flex items-center gap-1">
                            Important for International Users
                        </h5>
                        <ul className="text-xs text-amber-700 space-y-2 list-disc pl-4">
                            <li>Ensure <strong>International Transactions</strong> are enabled on your card.</li>
                            <li>If direct card payment fails, please try using a <span className="inline-flex items-center gap-1 font-bold"><FaPaypal /> PayPal</span> wallet or supported international UPI options.</li>
                        </ul>
                    </div>

                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Promo Code</p>
                        </div>
                        <div className="flex gap-2">
                            <Input
                                placeholder="Enter code"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                className="bg-white"
                            />
                            <Button variant="outline" onClick={handleApplyCoupon} className="text-blue-600 border-blue-200 hover:bg-blue-50">Apply</Button>
                        </div>
                        {couponMessage.text && (
                            <p className={`text-xs mt-2 ${couponMessage.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                                {couponMessage.text}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
});
Step3_Payment.displayName = "Step3_Payment";

// --- MAIN WRAPPER COMPONENT ---

export default function RegistrationForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(null);
    const [formData, setFormData] = useState({
        registrationType: "", teamSize: "", teamMembers: [],
        fullName: "", email: "", phoneNumber: "", dob: "", collegeName: "",
        course: "", otherCourse: "", academicYear: "", nationality: "India", dialCode: "+91",
        howDidYouKnow: "", hasMentor: false,
        competitionId: "", competitionName: "",
        mentor: {
            mentorName: "", mentorEmail: "", mentorCollege: "", mentorPosition: "",
            mentorPhoneNumber: "", mentorNationality: "India", mentorDialCode: "+91",
        }
    });
    const [errors, setErrors] = useState({});
    const [competitions, setCompetitions] = useState([]);

    // Coupon state
    const [couponCode, setCouponCode] = useState("");
    const [discountInfo, setDiscountInfo] = useState({ type: null, value: 0 });
    const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        let active = true;
        const isCompetitionEnded = (comp) => {
            if (!comp) return false;
            if (comp.status?.toLowerCase() === "ended") return true;
            if (!comp.endDate) return false;
            const end = new Date(comp.endDate);
            if (isNaN(end.getTime())) return false;
            if (typeof comp.endDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(comp.endDate.trim())) {
                end.setHours(23, 59, 59, 999);
            }
            return end.getTime() < Date.now();
        };

        const run = async () => {
            try {
                const data = await fetchAllCompetitions();
                const comps = Array.isArray(data) ? data : [];
                const activeComps = comps.filter(c => !isCompetitionEnded(c));
                if (active) {
                    setCompetitions(activeComps);
                    const compParam = searchParams?.get("competition") || searchParams?.get("competitionId");
                    if (compParam) {
                        const target = activeComps.find(c => 
                            c._id === compParam || 
                            c.slug === compParam || 
                            c.name?.toLowerCase() === compParam.toLowerCase() ||
                            (compParam.toLowerCase().includes("social") && c.name?.toLowerCase().includes("social")) ||
                            (compParam.toLowerCase().includes("architopia") && c.name?.toLowerCase().includes("architopia"))
                        );
                        if (target) {
                            setFormData(prev => ({
                                ...prev,
                                competitionId: target._id,
                                competitionName: target.name
                            }));
                        }
                    }
                }
            } catch {
                if (active) setCompetitions([]);
            }
        };
        run();
        return () => { active = false; };
    }, [searchParams]);

    const nextStep = () => { window.scrollTo(0, 0); setCurrentStep(prev => Math.min(prev + 1, 3)); }
    const prevStep = () => { window.scrollTo(0, 0); setCurrentStep(prev => Math.max(prev - 1, 1)); }

    // --- Stable Handlers to prevent re-renders ---

    const handleRegistrationTypeChange = useCallback((value) => {
        setFormData(prev => ({ ...prev, registrationType: value, teamSize: value === "team" ? prev.teamSize : "", teamMembers: value === "team" ? prev.teamMembers : [] }));
        setErrors({});
    }, []);

    const handleTeamSizeChange = useCallback((e) => {
        const teamSize = parseInt(e.target.value, 10) || 0;
        setFormData(prev => ({
            ...prev, teamSize,
            teamMembers: Array.from({ length: teamSize }, (_, i) => prev.teamMembers[i] || {
                fullName: "", email: "", phoneNumber: "", academicYear: "", dob: "", collegeName: "",
                course: "", nationality: "India", dialCode: "+91",
            })
        }));
    }, []);

    // Stable handler for Individual (index = null)
    const onUpdateIndividual = useCallback((_, event) => {
        const { name, value } = event.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);

    // Stable handler for Team Members (index = number)
    const onUpdateTeam = useCallback((index, event) => {
        const { name, value } = event.target;
        setFormData(prev => {
            const updated = [...prev.teamMembers];
            updated[index] = { ...updated[index], [name]: value };
            return { ...prev, teamMembers: updated };
        });
    }, []);

    const handleMentorChange = useCallback((e) => {
        setFormData(prev => ({ ...prev, mentor: { ...prev.mentor, [e.target.name]: e.target.value } }));
    }, []);

    const toggleHasMentor = useCallback(() => setFormData(prev => ({ ...prev, hasMentor: !prev.hasMentor })), []);
    const handleInputChange = useCallback((e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value })), []);

    // Validation
    const validateEmail = (email) => String(email).toLowerCase().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    const validateField = (name, value, context = {}) => {
        if (name === 'fullName' || name === 'mentorName') return (!value?.trim() || value.length < 3) ? "Required" : '';
        if (name.includes('Email')) return !validateEmail(value) ? "Invalid email" : '';
        if (name.includes('Phone')) return !value ? "Required" : '';
        if (['dob', 'collegeName', 'course', 'academicYear', 'mentorCollege', 'mentorPosition'].includes(name)) return !value ? "Required" : '';
        return '';
    };

    const handleBlur = useCallback((e, scope = null) => {
        const { name, value } = e.target;
        let context = formData;
        if (scope === 'mentor') context = formData.mentor;
        else if (typeof scope === 'number') context = formData.teamMembers[scope];

        const error = validateField(name, value, context);
        const prefix = scope === 'mentor' ? 'mentor' : (typeof scope === 'number' ? `team${scope}` : 'individual');
        setErrors(prev => ({ ...prev, [name.startsWith('mentor') ? `mentor${name}` : `${prefix}${name}`]: error }));
    }, [formData]);

    const validateStep = () => {
        if (currentStep === 1) return formData.competitionId && formData.registrationType && (formData.registrationType !== 'team' || formData.teamSize >= 2);
        if (currentStep === 2) {
            let isValid = true;
            let newErrors = {};

            if (!formData.howDidYouKnow) isValid = false;

            const checkParticipant = (p, prefix) => {
                if (!p.fullName?.trim() || p.fullName.length < 3) { newErrors[`${prefix}fullName`] = "Required"; isValid = false; }
                if (!validateEmail(p.email)) { newErrors[`${prefix}email`] = "Invalid email"; isValid = false; }
                if (!p.phoneNumber) { newErrors[`${prefix}phoneNumber`] = "Required"; isValid = false; }
                if (!p.dob) { newErrors[`${prefix}dob`] = "Required"; isValid = false; }
                if (!p.collegeName?.trim()) { newErrors[`${prefix}collegeName`] = "Required"; isValid = false; }
                if (!p.course) { newErrors[`${prefix}course`] = "Required"; isValid = false; }
                if (!p.academicYear) { newErrors[`${prefix}academicYear`] = "Required"; isValid = false; }
                if (p.course === 'Other' && !p.otherCourse?.trim()) { newErrors[`${prefix}otherCourse`] = "Required"; isValid = false; }
            };

            if (formData.registrationType === 'individual') {
                checkParticipant(formData, 'individual');
            } else {
                formData.teamMembers.forEach((m, i) => checkParticipant(m, `team${i}`));
            }

            if (formData.hasMentor) {
                const m = formData.mentor;
                if (!m.mentorName?.trim() || m.mentorName.length < 3) { newErrors['mentormentorName'] = "Required"; isValid = false; }
                if (!validateEmail(m.mentorEmail)) { newErrors['mentormentorEmail'] = "Invalid email"; isValid = false; }
                if (!m.mentorCollege?.trim()) { newErrors['mentormentorCollege'] = "Required"; isValid = false; }
                if (!m.mentorPosition?.trim()) { newErrors['mentormentorPosition'] = "Required"; isValid = false; }
                if (!m.mentorPhoneNumber?.trim()) { newErrors['mentormentorPhoneNumber'] = "Required"; isValid = false; }
            }

            if (Object.keys(newErrors).length > 0) {
                setErrors(prev => ({ ...prev, ...newErrors }));
            }
            return isValid;
        }
        return true;
    };

    const handleNext = () => { if (validateStep()) nextStep(); else toast.error("Please complete all required fields correctly"); };

    const handleApplyCoupon = async () => {
        if (!couponCode) return setCouponMessage({ type: 'error', text: 'Enter code.' });
        try {
            const res = await fetch("/api/verify-registration-coupon", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: couponCode }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setDiscountInfo({ type: data.discountType, value: data.discountValue });
            setCouponMessage({ type: 'success', text: 'Coupon applied!' });
        } catch (err) {
            setDiscountInfo({ type: null, value: 0 });
            setCouponMessage({ type: 'error', text: err.message });
        }
    };

    const onSelectCompetition = useCallback((id) => {
        setFormData(prev => {
            const comp = competitions.find(c => c._id === id);
            return { ...prev, competitionId: id, competitionName: comp ? comp.name : "" };
        });
    }, [competitions]);

    const orderCurrency = useMemo(() => {
        if (formData.registrationType === 'individual') {
            return (formData.nationality && formData.nationality.toLowerCase() === 'india') ? 'INR' : 'USD';
        }
        if (formData.teamMembers && formData.teamMembers.length > 0) {
            const hasInternational = formData.teamMembers.some(m => m.nationality && m.nationality.toLowerCase() !== 'india');
            return hasInternational ? 'USD' : 'INR';
        }
        return 'INR';
    }, [formData.registrationType, formData.nationality, formData.teamMembers]);

    const computeBasePrice = useCallback(() => {
        const comp = competitions.find(c => c._id === formData.competitionId);
        if (!comp) return 0;

        if (formData.registrationType === 'individual') {
            const unit = orderCurrency === 'INR' ? comp.priceNational : comp.priceInternational;
            return Number(unit) || 0;
        }
        if (Array.isArray(formData.teamMembers) && formData.teamMembers.length > 0) {
            return formData.teamMembers.reduce((sum, m) => {
                const isNat = m.nationality && m.nationality.toLowerCase() === 'india';
                let price = isNat ? Number(comp.priceNational) : Number(comp.priceInternational);

                if (orderCurrency === 'USD' && isNat) {
                    price = price / 85;
                } else if (orderCurrency === 'INR' && !isNat) {
                    price = price * 85;
                }

                return sum + (price || 0);
            }, 0);
        }
        return 0;
    }, [competitions, formData.competitionId, formData.registrationType, formData.teamMembers, orderCurrency]);

    const calculateTotal = useCallback(() => {
        const basePrice = computeBasePrice();
        if (discountInfo.type === 'percentage') return Math.round(basePrice * (1 - discountInfo.value));
        if (discountInfo.type === 'fixed') return Math.max(0, basePrice - discountInfo.value);
        return basePrice;
    }, [computeBasePrice, discountInfo]);

    const makePayment = async (e) => {
        e.preventDefault();
        const total = calculateTotal();
        if (!formData.competitionId) {
            toast.error("Please select a competition in Step 1.");
            return;
        }
        const loadScript = (src) =>
            new Promise((resolve) => {
                const script = document.createElement("script");
                script.src = src;
                script.onload = () => resolve(true);
                script.onerror = () => resolve(false);
                document.body.appendChild(script);
            });

        setLoading('creating_order');
        const ok = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
        if (!ok || !window.Razorpay) {
            setLoading(null);
            toast.error("Unable to load payment gateway. Check your network.");
            return;
        }

        try {
            const res = await fetch("/api/razorpay", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    totalAmount: Math.max(100, Math.round(total * 100)),
                    currency: orderCurrency
                }),
            });
            const data = await res.json();
            if (!res.ok || !data?.order?.id) {
                setLoading(null);
                toast.error(data?.error || "Could not initialize payment.");
                return;
            }

            let key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
            if (!key) {
                const keyRes = await fetch("/api/razorpay/key");
                const keyJson = await keyRes.json();
                key = keyJson?.key;
            }
            const options = {
                key,
                amount: data.order.amount,
                currency: data.order.currency || "INR",
                name: "DiscoverArch",
                description: `${formData.competitionName || "Competition"} Registration`,
                order_id: data.order.id,
                prefill: {
                    name: formData.fullName || "",
                    email: formData.email || "",
                    contact: formData.phoneNumber || "",
                },
                handler: async function (response) {
                    try {
                        setLoading('verifying');
                        const payload = {
                            formData: {
                                ...formData,
                                competitionName: formData.competitionName || "",
                            },
                            paymentData: response,
                            couponCode
                        };

                        const verifyRes = await fetch("/api/form", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(payload),
                        });

                        const isTeam = formData.registrationType === 'team';
                        const emailPayload = {
                            paymentId: response.razorpay_payment_id,
                            amount: data.order.amount,
                            currency: orderCurrency,
                            competitionName: formData.competitionName,
                            date: new Date().toLocaleDateString("en-IN"),
                            individual: !isTeam ? { name: formData.fullName, email: formData.email } : null,
                            teamMembers: isTeam ? formData.teamMembers.map(m => ({ name: m.fullName, email: m.email })) : [],
                        };

                        await fetch("/api/email", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(emailPayload)
                        }).catch(err => console.error("Email sending failed", err));

                        const verifyData = await verifyRes.json();
                        if (!verifyRes.ok) {
                            toast.error(verifyData?.error || "Payment verification failed.");
                        } else {
                            try {
                                setLoading('saving');
                                const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
                                const leader = isTeam && Array.isArray(formData.teamMembers) && formData.teamMembers[0] ? formData.teamMembers[0] : formData;
                                const dbPayload = {
                                    fullName: leader.fullName || "",
                                    email: leader.email || "",
                                    phoneNumber: leader.phoneNumber || "",
                                    dob: leader.dob || "",
                                    course: leader.course || "",
                                    academicYear: leader.academicYear || "",
                                    collegeName: leader.collegeName || "",
                                    teamName: formData.teamName || "",
                                    registrationType: formData.registrationType,
                                    teamSize: isTeam ? Number(formData.teamSize || (formData.teamMembers?.length || 0)) : undefined,
                                    teamMembers: isTeam ? formData.teamMembers.map(m => ({
                                        fullName: m.fullName,
                                        email: m.email,
                                        phoneNumber: m.phoneNumber,
                                        dob: m.dob,
                                        course: m.course,
                                        academicYear: m.academicYear,
                                        collegeName: m.collegeName
                                    })) : undefined
                                };
                                await fetch(`${base}/register/create-team`, {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify(dbPayload),
                                });
                            } catch (e) {
                                console.warn("DB save failed:", e?.message || e);
                            }

                            setLoading('redirecting');
                            const params = new URLSearchParams();
                            params.set("paymentid", response.razorpay_payment_id);
                            params.set("projecttitle", formData.competitionName || "Registration");

                            const membersList = isTeam
                                ? formData.teamMembers.map(m => ({ name: m.fullName, email: m.email }))
                                : [{ name: formData.fullName, email: formData.email }];
                            params.set("members", JSON.stringify(membersList));

                            router.push(`/register/success?${params.toString()}`);
                        }
                    } catch (err) {
                        toast.error("An error occurred after payment.");
                    }
                },
                theme: { color: "#000000" },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            setLoading(null);
            toast.error("Payment initialization error.");
        }
    };

    return (
        <section className="min-h-screen bg-white font-sans text-gray-900 selection:bg-black selection:text-white">
            {loading && <Loader phase={loading} />}

            <div className="max-w-7xl mx-auto px-6 pt-32 pb-12">


                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="hidden lg:block lg:col-span-3">
                        <div className="sticky top-32 flex flex-col gap-10">
                            <div>
                                <h2 className="text-4xl font-extrabold mb-2 tracking-tight">Register</h2>
                                <p className="text-gray-500 mb-12">Join the future of architecture.</p>
                                <VerticalStepper currentStep={currentStep} />
                            </div>
                            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                                <div className="flex items-center gap-2 mb-2 text-green-700 font-bold">
                                    <FaShieldAlt /> Secure Registration
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    Your data is encrypted 256-bit. Payments processed via Razorpay.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-9 bg-white">
                        <div className="min-h-[500px]">
                            {currentStep === 1 && <Step1_Mode formData={formData} competitions={competitions} onSelectCompetition={onSelectCompetition} handleRegistrationTypeChange={handleRegistrationTypeChange} handleTeamSizeChange={handleTeamSizeChange} />}
                            {currentStep === 2 && <Step2_Details formData={formData} onUpdateIndividual={onUpdateIndividual} onUpdateTeam={onUpdateTeam} handleInputChange={handleInputChange} handleBlur={handleBlur} errors={errors} handleMentorChange={handleMentorChange} toggleHasMentor={toggleHasMentor} />}
                            {currentStep === 3 && <Step3_Payment basePrice={computeBasePrice()} formData={formData} couponCode={couponCode} setCouponCode={setCouponCode} handleApplyCoupon={handleApplyCoupon} couponMessage={couponMessage} discountInfo={discountInfo} calculateTotal={calculateTotal} makePayment={makePayment} loading={loading} orderCurrency={orderCurrency} />}
                        </div>

                        <div className="flex justify-between items-center mt-16 pt-8 border-t border-gray-100">
                            {currentStep > 1 ? (
                                <button onClick={prevStep} className="flex items-center gap-2 text-gray-500 hover:text-black font-semibold transition-colors">
                                    <FaArrowLeft className="text-sm" /> Back
                                </button>
                            ) : <div></div>}

                            {currentStep < 3 ? (
                                <Button onClick={handleNext} className="rounded-full px-8 py-6 text-base bg-black hover:bg-gray-800 text-white shadow-lg hover:shadow-xl transition-all">
                                    Next Step <FaArrowRight className="ml-2" />
                                </Button>
                            ) : (
                                <Button onClick={makePayment} disabled={loading} className="rounded-full px-8 py-6 text-base bg-blue-900 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all">
                                    Complete Payment <FaArrowRight className="ml-2" />
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}