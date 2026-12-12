"use client";
import React, { useState, useCallback, memo, useEffect, useMemo } from "react";
import { 
    FaUsers, 
    FaUser, 
    FaCheck, 
    FaShieldAlt, 
    FaTicketAlt, 
    FaArrowRight, 
    FaArrowLeft, 
    FaPaypal, 
    FaCreditCard 
} from "react-icons/fa";
import { 
    Loader2, 
    Check, 
    ShieldCheck, 
    Lock, 
    User, 
    Users, 
    Mail, 
    Phone, 
    Building2, 
    Calendar, 
    GraduationCap, 
    Sparkles, 
    Ticket, 
    CheckCircle2, 
    Info, 
    Trophy, 
    Tag,
    ChevronRight,
    ChevronDown,
    ArrowRight,
    ArrowLeft
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { countries } from "@/data/countries";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { fetchAllCompetitions } from "@/hooks/api";
import RegistrationCountdown, { getCompetitionStartTime } from "./RegistrationCountdown";

// --- Utilities ---

// Flag Image component for reliable country flags
const FlagImage = ({ countryCode, className = "w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-xs" }) => {
    if (!countryCode || typeof countryCode !== 'string') {
        return <span className="w-5 h-3.5 bg-neutral-200 rounded-sm flex-shrink-0" />;
    }
    return (
        <img
            src={`https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`}
            srcSet={`https://flagcdn.com/w80/${countryCode.toLowerCase()}.png 2x`}
            width="20"
            height="14"
            alt={countryCode}
            className={className}
            loading="lazy"
        />
    );
};

// --- Full Screen Loading Overlay ---

const Loader = ({ phase = 'creating_order' }) => {
    const messages = {
        creating_order: { title: "Initializing Gateway", subtitle: "Preparing your registration invoice..." },
        verifying: { title: "Verifying Transaction", subtitle: "Securely confirming payment status..." },
        saving: { title: "Finalizing Registration", subtitle: "Enrolling participant credentials..." },
        redirecting: { title: "Ready!", subtitle: "Transferring you to your confirmation page..." }
    };
    const currentMessage = messages[phase] || messages.creating_order;
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-neutral-900/60 backdrop-blur-md z-[9999]">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-white rounded-2xl shadow-2xl border border-neutral-100 flex flex-col justify-center items-center text-center max-w-sm mx-4"
            >
                <div className="w-16 h-16 rounded-full bg-neutral-900/5 flex items-center justify-center mb-5 relative">
                    <Loader2 className="w-8 h-8 text-neutral-900 animate-spin" />
                    <div className="absolute inset-0 rounded-full border-2 border-neutral-900/20 animate-ping opacity-25" />
                </div>
                <h2 className="text-xl font-bold text-neutral-900 tracking-tight">{currentMessage.title}</h2>
                <p className="text-sm text-neutral-500 mt-2 leading-relaxed">{currentMessage.subtitle}</p>
                <div className="flex items-center gap-2 mt-5 px-3 py-1.5 bg-neutral-50 rounded-full border border-neutral-200/60 text-xs text-neutral-500">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>256-bit Bank-Grade SSL</span>
                </div>
            </motion.div>
        </div>
    );
};

// --- Desktop Vertical Stepper ---

const VerticalStepper = memo(({ currentStep }) => {
    const steps = [
        { id: 1, title: "Mode Selection", sub: "Individual or team participation" },
        { id: 2, title: "Participant Details", sub: "Academic & contact credentials" },
        { id: 3, title: "Review & Payment", sub: "Secure checkout & pass issuance" }
    ];

    return (
        <div className="relative pl-2">
            {/* Connecting line */}
            <div className="absolute left-[23px] top-6 bottom-8 w-0.5 bg-neutral-200 z-0">
                <motion.div 
                    className="w-full bg-neutral-900 origin-top"
                    initial={false}
                    animate={{ 
                        height: currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%" 
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                />
            </div>

            <div className="space-y-8 relative z-10">
                {steps.map((step) => {
                    const isActive = currentStep === step.id;
                    const isCompleted = currentStep > step.id;

                    return (
                        <div key={step.id} className="flex items-start gap-4 group">
                            <div className={`
                                w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 shrink-0
                                ${isCompleted 
                                    ? 'bg-neutral-900 border-neutral-900 text-white shadow-sm' 
                                    : isActive 
                                        ? 'bg-neutral-900 border-neutral-900 text-white ring-4 ring-neutral-900/10 shadow-md scale-105' 
                                        : 'bg-white border-neutral-200 text-neutral-400 group-hover:border-neutral-300'
                                }
                            `}>
                                {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : `0${step.id}`}
                            </div>
                            <div className="pt-0.5">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className={`text-[11px] font-semibold tracking-wider uppercase ${
                                        isActive ? 'text-neutral-900 font-bold' : isCompleted ? 'text-neutral-600' : 'text-neutral-400'
                                    }`}>
                                        Step 0{step.id}
                                    </span>
                                    {isActive && (
                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    )}
                                </div>
                                <p className={`font-bold text-base leading-snug tracking-tight transition-colors ${
                                    isActive ? 'text-neutral-900' : isCompleted ? 'text-neutral-700' : 'text-neutral-400'
                                }`}>
                                    {step.title}
                                </p>
                                <p className={`text-xs mt-0.5 transition-colors ${
                                    isActive ? 'text-neutral-500' : 'text-neutral-400'
                                }`}>
                                    {step.sub}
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

// --- Mobile Stepper & Progress Tracker ---

const MobileStepProgress = memo(({ currentStep }) => {
    const steps = [
        { id: 1, title: "Mode" },
        { id: 2, title: "Details" },
        { id: 3, title: "Payment" }
    ];

    const currentTitle = steps.find(s => s.id === currentStep)?.title || "Registration";

    return (
        <div className="block lg:hidden mb-6 bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-neutral-900 text-white">
                        Step {currentStep} of 3
                    </span>
                    <span className="text-sm font-bold text-neutral-900 tracking-tight">
                        {currentTitle}
                    </span>
                </div>
                <span className="text-xs font-semibold text-neutral-400">
                    {Math.round((currentStep / 3) * 100)}% Complete
                </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden mb-3">
                <motion.div 
                    className="h-full bg-neutral-900 rounded-full"
                    initial={false}
                    animate={{ width: `${(currentStep / 3) * 100}%` }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                />
            </div>

            {/* Step icons row */}
            <div className="grid grid-cols-3 gap-2">
                {steps.map((step) => {
                    const isActive = currentStep === step.id;
                    const isCompleted = currentStep > step.id;
                    return (
                        <div 
                            key={step.id} 
                            className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-medium transition-all ${
                                isActive 
                                    ? 'bg-neutral-900 text-white font-semibold' 
                                    : isCompleted 
                                        ? 'bg-neutral-100 text-neutral-800' 
                                        : 'bg-neutral-50 text-neutral-400'
                            }`}
                        >
                            {isCompleted ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                            ) : (
                                <span className="text-[11px]">{step.id}.</span>
                            )}
                            <span className="truncate">{step.title}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
});
MobileStepProgress.displayName = "MobileStepProgress";

// --- Country Select Component ---

const MemoizedCountrySelect = memo(({ value, onChange, placeholder = "Select Country" }) => {
    const countryItems = useMemo(() => countries.map(c => (
        <SelectItem key={c.code} value={c.name} className="py-2.5">
            <div className="flex items-center gap-2.5">
                <FlagImage countryCode={c.code} />
                <span className="truncate text-sm text-neutral-800">{c.name}</span>
            </div>
        </SelectItem>
    )), []);

    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="bg-white border-neutral-200/90 h-11 w-full rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900 transition-all text-sm font-medium shadow-2xs">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent className="max-h-[280px] rounded-xl border-neutral-200 shadow-xl">
                {countryItems}
            </SelectContent>
        </Select>
    );
});
MemoizedCountrySelect.displayName = "MemoizedCountrySelect";

// --- Phone Input Component ---

const MemoizedPhoneInput = memo(({ dialCode, countryCode, phoneNumber, onDialCodeChange, onPhoneChange, error }) => {
    const dialCodeItems = useMemo(() => countries.map(c => {
        const uniqueValue = `${c.dial_code}###${c.code}`;
        return (
            <SelectItem key={c.code} value={uniqueValue} className="py-2">
                <div className="flex items-center gap-2.5 w-full">
                    <FlagImage countryCode={c.code} />
                    <span className="font-semibold text-neutral-800 w-12 text-xs">{c.dial_code}</span>
                    <span className="text-xs text-neutral-500 truncate flex-1">{c.name}</span>
                </div>
            </SelectItem>
        );
    }), []);

    const currentSelectValue = useMemo(() => {
        if (!dialCode) return "+91###IN";
        if (countryCode) {
            const exactMatch = countries.find(c => c.dial_code === dialCode && c.code === countryCode);
            if (exactMatch) return `${exactMatch.dial_code}###${exactMatch.code}`;
        }
        const fuzzyMatch = countries.find(c => c.dial_code === dialCode);
        if (fuzzyMatch) return `${fuzzyMatch.dial_code}###${fuzzyMatch.code}`;
        return "+91###IN";
    }, [dialCode, countryCode]);

    const handleValueChange = useCallback((val) => {
        const [newDialCode] = val.split("###");
        if (newDialCode) onDialCodeChange(newDialCode);
    }, [onDialCodeChange]);

    return (
        <div className={`flex items-center w-full rounded-xl border bg-white shadow-2xs transition-all focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-neutral-900 ${
            error ? 'border-red-400 ring-1 ring-red-400/20' : 'border-neutral-200/90'
        }`}>
            <Select value={currentSelectValue} onValueChange={handleValueChange}>
                <SelectTrigger className="w-[105px] sm:w-[110px] border-0 focus:ring-0 shadow-none rounded-r-none bg-neutral-50 hover:bg-neutral-100 text-neutral-800 h-11 font-medium px-2.5 rounded-l-xl transition-colors">
                    <div className="flex items-center gap-2">
                        <FlagImage countryCode={currentSelectValue.split("###")[1]} />
                        <span className="text-xs font-bold text-neutral-800">{dialCode || "+91"}</span>
                    </div>
                </SelectTrigger>
                <SelectContent className="max-h-[280px] w-[310px] sm:w-[340px] rounded-xl border-neutral-200 shadow-xl">
                    {dialCodeItems}
                </SelectContent>
            </Select>
            <div className="h-6 w-px bg-neutral-200" />
            <Input
                type="tel"
                name="phoneNumber"
                value={phoneNumber}
                onChange={onPhoneChange}
                className="border-0 h-11 focus-visible:ring-0 shadow-none px-3.5 flex-1 bg-transparent text-sm font-medium placeholder:text-neutral-400"
                placeholder="9876543210"
            />
        </div>
    );
});
MemoizedPhoneInput.displayName = "MemoizedPhoneInput";

// --- Step 1: Mode Selection ---

const Step1_Mode = memo(({ formData, competitions, onSelectCompetition, handleRegistrationTypeChange, handleTeamSizeChange }) => {
    const selectedComp = competitions.find(c => c._id === formData.competitionId);

    return (
        <div className="animate-in fade-in slide-in-from-right-3 duration-400">
            {/* Heading */}
            <div className="mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200/60 mb-3">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                    <span>Competition Registry</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                    Select Competition & Mode
                </h3>
                <p className="text-sm sm:text-base text-neutral-500 mt-1.5 leading-relaxed">
                    Choose which competition you are entering and your preferred participation type.
                </p>
            </div>

            <div className="space-y-6">
                {/* Competition Selector */}
                <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-2">
                            <Trophy className="w-3.5 h-3.5 text-neutral-700" /> Active Competition
                        </Label>
                        {selectedComp && (
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                                Open for Entries
                            </span>
                        )}
                    </div>
                    <Select value={formData.competitionId} onValueChange={onSelectCompetition}>
                        <SelectTrigger className="w-full h-12 bg-neutral-50/70 border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 text-sm font-semibold shadow-2xs">
                            <SelectValue placeholder={competitions.length > 0 ? "Choose a competition to register" : "No active competitions available"} />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl shadow-xl border-neutral-200">
                            {competitions.length > 0 ? (
                                competitions.map((c) => (
                                    <SelectItem key={c._id} value={c._id} className="py-2.5 font-medium">
                                        <div className="flex items-center justify-between w-full">
                                            <span>{c.name}</span>
                                        </div>
                                    </SelectItem>
                                ))
                            ) : (
                                <div className="p-4 text-center text-sm text-neutral-500">No active competitions right now</div>
                            )}
                        </SelectContent>
                    </Select>
                </div>

                {/* Participation Mode Cards */}
                <div>
                    <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider block mb-3">
                        Participation Type
                    </Label>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Individual Card */}
                        <div
                            onClick={() => handleRegistrationTypeChange('individual')}
                            className={`relative p-5 sm:p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col justify-between group ${
                                formData.registrationType === 'individual'
                                    ? 'border-neutral-900 bg-white ring-2 ring-neutral-900/10 shadow-md scale-[1.01]'
                                    : 'border-neutral-200/90 bg-white/70 hover:border-neutral-300 hover:bg-white hover:shadow-sm'
                            }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg transition-colors ${
                                    formData.registrationType === 'individual' 
                                        ? 'bg-neutral-900 text-white shadow-sm' 
                                        : 'bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200/80'
                                }`}>
                                    <User className="w-5 h-5" />
                                </div>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                    formData.registrationType === 'individual' 
                                        ? 'border-neutral-900 bg-neutral-900' 
                                        : 'border-neutral-300 bg-white'
                                }`}>
                                    {formData.registrationType === 'individual' && (
                                        <Check className="w-3 h-3 text-white stroke-[3]" />
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-bold text-base sm:text-lg text-neutral-900">Individual Entry</h4>
                                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                                        Solo
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-neutral-500 mb-3">
                                    Participate independently as an individual candidate.
                                </p>
                                <ul className="text-xs text-neutral-600 space-y-1 pt-2 border-t border-neutral-100">
                                    <li className="flex items-center gap-1.5">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                        <span>Personal certificate of participation</span>
                                    </li>
                                    <li className="flex items-center gap-1.5">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                        <span>Full submission portal access</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Team Card */}
                        <div
                            onClick={() => handleRegistrationTypeChange('team')}
                            className={`relative p-5 sm:p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col justify-between group ${
                                formData.registrationType === 'team'
                                    ? 'border-neutral-900 bg-white ring-2 ring-neutral-900/10 shadow-md scale-[1.01]'
                                    : 'border-neutral-200/90 bg-white/70 hover:border-neutral-300 hover:bg-white hover:shadow-sm'
                            }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg transition-colors ${
                                    formData.registrationType === 'team' 
                                        ? 'bg-neutral-900 text-white shadow-sm' 
                                        : 'bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200/80'
                                }`}>
                                    <Users className="w-5 h-5" />
                                </div>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                    formData.registrationType === 'team' 
                                        ? 'border-neutral-900 bg-neutral-900' 
                                        : 'border-neutral-300 bg-white'
                                }`}>
                                    {formData.registrationType === 'team' && (
                                        <Check className="w-3 h-3 text-white stroke-[3]" />
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-bold text-base sm:text-lg text-neutral-900">Team Entry</h4>
                                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                                        2–4 Members
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-neutral-500 mb-3">
                                    Collaborate with fellow peers or classmates as a group.
                                </p>
                                <ul className="text-xs text-neutral-600 space-y-1 pt-2 border-t border-neutral-100">
                                    <li className="flex items-center gap-1.5">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                        <span>Certificates for all team members</span>
                                    </li>
                                    <li className="flex items-center gap-1.5">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                        <span>Designated team leader portal</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Team Size Selector */}
                    <AnimatePresence>
                        {formData.registrationType === 'team' && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-5 p-5 bg-white border border-neutral-200/80 rounded-2xl shadow-sm overflow-hidden"
                            >
                                <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-2.5 block">
                                    Select Team Size
                                </Label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[2, 3, 4].map(size => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => handleTeamSizeChange({ target: { value: size } })}
                                            className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-all flex flex-col items-center justify-center gap-1 ${
                                                formData.teamSize === size
                                                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-md ring-2 ring-neutral-900/10'
                                                    : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                                            }`}
                                        >
                                            <span className="text-sm sm:text-base font-extrabold">{size}</span>
                                            <span className="text-[11px] font-medium opacity-80">Members</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
});
Step1_Mode.displayName = "Step1_Mode";

// --- Participant Form Component ---

const ParticipantForm = memo(({ participant, index, onUpdate, onBlur, errors, isTeam }) => {
    const handleChange = useCallback((e) => {
        onUpdate(index, e);
    }, [index, onUpdate]);

    const handleDialCodeChange = useCallback((val) => {
        onUpdate(index, { target: { name: 'dialCode', value: val } });
    }, [index, onUpdate]);

    const handleCountryChange = useCallback((val) => {
        const country = countries.find(c => c.name === val);
        onUpdate(index, { target: { name: 'nationality', value: val } });
        if (country) {
            onUpdate(index, { target: { name: 'dialCode', value: country.dial_code } });
        }
    }, [index, onUpdate]);

    const prefix = isTeam ? `team${index}` : 'individual';
    const getError = (fieldName) => errors[`${prefix}${fieldName}`];
    const selectedCountry = countries.find(c => c.name === participant.nationality);

    return (
        <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-neutral-400" /> Full Name
                    </Label>
                    <Input 
                        name="fullName" 
                        value={participant.fullName} 
                        onChange={handleChange} 
                        onBlur={(e) => onBlur(e, index)}
                        className={`bg-white border-neutral-200/90 focus:bg-white h-11 rounded-xl text-sm font-medium transition-all shadow-2xs ${
                            getError('fullName') ? 'border-red-400 ring-1 ring-red-400/20' : 'focus:ring-2 focus:ring-neutral-900'
                        }`} 
                        placeholder="John Doe" 
                    />
                    {getError('fullName') && <p className="text-red-500 text-xs font-medium mt-1">{getError('fullName')}</p>}
                </div>

                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-neutral-400" /> Email Address
                    </Label>
                    <Input 
                        type="email" 
                        name="email" 
                        value={participant.email} 
                        onChange={handleChange} 
                        onBlur={(e) => onBlur(e, index)}
                        className={`bg-white border-neutral-200/90 focus:bg-white h-11 rounded-xl text-sm font-medium transition-all shadow-2xs ${
                            getError('email') ? 'border-red-400 ring-1 ring-red-400/20' : 'focus:ring-2 focus:ring-neutral-900'
                        }`} 
                        placeholder="john@example.com" 
                    />
                    {getError('email') && <p className="text-red-500 text-xs font-medium mt-1">{getError('email')}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                        <FlagImage countryCode={selectedCountry?.code} className="w-4 h-3 rounded-xs" /> Nationality
                    </Label>
                    <MemoizedCountrySelect
                        value={participant.nationality}
                        onChange={handleCountryChange}
                    />
                </div>

                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-neutral-400" /> Phone Number
                    </Label>
                    <MemoizedPhoneInput
                        dialCode={participant.dialCode}
                        countryCode={selectedCountry?.code}
                        phoneNumber={participant.phoneNumber}
                        onDialCodeChange={handleDialCodeChange}
                        onPhoneChange={handleChange}
                        error={getError('phoneNumber')}
                    />
                    {getError('phoneNumber') && <p className="text-red-500 text-xs font-medium mt-1">{getError('phoneNumber')}</p>}
                </div>
            </div>

            <div className="space-y-1.5">
                <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-neutral-400" /> University / College Name
                </Label>
                <div className="relative">
                    <Input 
                        name="collegeName" 
                        value={participant.collegeName || ''} 
                        onChange={handleChange} 
                        onBlur={(e) => onBlur(e, index)}
                        className={`bg-white border-neutral-200/90 focus:bg-white h-11 rounded-xl text-sm font-medium transition-all shadow-2xs ${
                            getError('collegeName') ? 'border-red-400 ring-1 ring-red-400/20' : 'focus:ring-2 focus:ring-neutral-900'
                        }`} 
                        placeholder="e.g. School of Planning and Architecture, Delhi" 
                    />
                </div>
                {getError('collegeName') && <p className="text-red-500 text-xs font-medium mt-1">{getError('collegeName')}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                    <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" /> Date of Birth
                    </Label>
                    <Input 
                        type="date" 
                        name="dob" 
                        value={participant.dob} 
                        onChange={handleChange} 
                        onBlur={(e) => onBlur(e, index)}
                        className={`bg-white border-neutral-200/90 focus:bg-white h-11 rounded-xl text-sm font-medium transition-all shadow-2xs ${
                            getError('dob') ? 'border-red-400 ring-1 ring-red-400/20' : 'focus:ring-2 focus:ring-neutral-900'
                        }`} 
                    />
                    {getError('dob') && <p className="text-red-500 text-xs font-medium mt-1">{getError('dob')}</p>}
                </div>

                <div className="space-y-1.5">
                    <span className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5 select-none pointer-events-none">
                        <GraduationCap className="w-3.5 h-3.5 text-neutral-400" /> Degree / Course
                    </span>
                    <Select value={participant.course} onValueChange={(value) => handleChange({ target: { name: 'course', value } })}>
                        <SelectTrigger className={`bg-white border-neutral-200/90 h-11 rounded-xl text-sm font-medium shadow-2xs ${
                            getError('course') ? 'border-red-400' : 'focus:ring-2 focus:ring-neutral-900'
                        }`}>
                            <SelectValue placeholder="Select course" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-neutral-200 shadow-xl">
                            {["Diploma", "B.Arch.", "M.Arch.", "B.Des.", "Other"].map(v => (
                                <SelectItem key={v} value={v} className="py-2 text-sm">{v}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {getError('course') && <p className="text-red-500 text-xs font-medium mt-1">{getError('course')}</p>}
                </div>

                <div className="space-y-1.5">
                    <span className="text-xs uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5 select-none pointer-events-none">
                        Academic Year
                    </span>
                    <Select value={participant.academicYear} onValueChange={(value) => handleChange({ target: { name: 'academicYear', value } })}>
                        <SelectTrigger className={`bg-white border-neutral-200/90 h-11 rounded-xl text-sm font-medium shadow-2xs ${
                            getError('academicYear') ? 'border-red-400' : 'focus:ring-2 focus:ring-neutral-900'
                        }`}>
                            <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-neutral-200 shadow-xl">
                            {[...Array(5)].map((_, i) => {
                                const yr = `${i + 1}${['st', 'nd', 'rd'][i] || 'th'} Year`;
                                return <SelectItem key={yr} value={yr} className="py-2 text-sm">{yr}</SelectItem>;
                            })}
                            <SelectItem value="2026 Passout" className="py-2 text-sm">2026 Passout</SelectItem>
                        </SelectContent>
                    </Select>
                    {getError('academicYear') && <p className="text-red-500 text-xs font-medium mt-1">{getError('academicYear')}</p>}
                </div>
            </div>

            {participant.course === 'Other' && (
                <div className="pt-1">
                    <Input 
                        name="otherCourse" 
                        value={participant.otherCourse || ''} 
                        onChange={handleChange} 
                        placeholder="Please specify your course (e.g. Urban Design, Landscape)" 
                        className="bg-white border-neutral-200/90 h-11 rounded-xl text-sm shadow-2xs focus:ring-2 focus:ring-neutral-900" 
                    />
                </div>
            )}
        </div>
    );
});
ParticipantForm.displayName = 'ParticipantForm';

// --- Step 2: Participant Details ---

const Step2_Details = memo(({ formData, onUpdateIndividual, onUpdateTeam, handleBlur, errors, handleMentorChange, toggleHasMentor, handleInputChange }) => {
    const mentorCountry = countries.find(c => c.name === formData.mentor.mentorNationality);

    return (
        <div className="animate-in fade-in slide-in-from-right-3 duration-400">
            {/* Heading */}
            <div className="mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200/60 mb-3">
                    <User className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Credentials & Academic Info</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                    Participant Details
                </h3>
                <p className="text-sm sm:text-base text-neutral-500 mt-1.5 leading-relaxed">
                    Provide accurate contact and academic info for certificate generation and competition verification.
                </p>
            </div>

            {/* Form Fields: Individual vs Team */}
            {formData.registrationType === 'individual' ? (
                <div className="bg-white border border-neutral-200/80 rounded-2xl p-5 sm:p-7 shadow-sm">
                    <ParticipantForm
                        participant={formData}
                        index={null}
                        onUpdate={onUpdateIndividual}
                        onBlur={handleBlur}
                        errors={errors}
                        isTeam={false}
                    />
                </div>
            ) : (
                <div className="space-y-6">
                    {formData.teamMembers.map((member, index) => {
                        const isLeader = index === 0;
                        return (
                            <div 
                                key={index} 
                                className={`border rounded-2xl p-5 sm:p-7 bg-white transition-shadow ${
                                    isLeader ? 'border-neutral-900/40 ring-1 ring-neutral-900/5 shadow-md' : 'border-neutral-200/80 shadow-sm'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-5 pb-3 border-b border-neutral-100">
                                    <div className="flex items-center gap-3">
                                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold ${
                                            isLeader ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700'
                                        }`}>
                                            {index + 1}
                                        </span>
                                        <div>
                                            <h4 className="font-bold text-base sm:text-lg text-neutral-900 flex items-center gap-2">
                                                {isLeader ? "Team Leader (Primary Contact)" : `Team Member ${index + 1}`}
                                                {isLeader && (
                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-800 uppercase tracking-wide">
                                                        Leader
                                                    </span>
                                                )}
                                            </h4>
                                            {isLeader && (
                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                    Will receive official credentials and portal access.
                                                </p>
                                            )}
                                        </div>
                                    </div>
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
                        );
                    })}
                </div>
            )}

            {/* Mentor Section */}
            <div className="mt-6 sm:mt-8 border border-neutral-200/80 rounded-2xl p-5 sm:p-6 bg-white shadow-sm transition-all">
                <div className="flex items-center justify-between cursor-pointer" onClick={toggleHasMentor}>
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-700 shrink-0">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-sm sm:text-base text-neutral-900 flex items-center gap-2">
                                Add Faculty Mentor
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                                    Optional
                                </span>
                            </h4>
                            <p className="text-xs text-neutral-500 mt-0.5">
                                Acknowledge a professor or thesis advisor on your certificate.
                            </p>
                        </div>
                    </div>
                    <Switch checked={formData.hasMentor} onCheckedChange={toggleHasMentor} />
                </div>

                <AnimatePresence>
                    {formData.hasMentor && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: 'auto' }} 
                            exit={{ opacity: 0, height: 0 }} 
                            className="overflow-hidden"
                        >
                            <div className="pt-5 mt-4 space-y-4 border-t border-neutral-100">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">Mentor Name</Label>
                                        <Input 
                                            name="mentorName" 
                                            value={formData.mentor.mentorName} 
                                            onChange={handleMentorChange} 
                                            onBlur={(e) => handleBlur(e, 'mentor')} 
                                            className="bg-white border-neutral-200/90 h-11 rounded-xl text-sm" 
                                            placeholder="Prof. Jane Smith" 
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">Mentor Email</Label>
                                        <Input 
                                            name="mentorEmail" 
                                            value={formData.mentor.mentorEmail} 
                                            onChange={handleMentorChange} 
                                            onBlur={(e) => handleBlur(e, 'mentor')} 
                                            className="bg-white border-neutral-200/90 h-11 rounded-xl text-sm" 
                                            placeholder="prof.jane@university.edu" 
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">Designation</Label>
                                        <Input
                                            name="mentorPosition"
                                            value={formData.mentor.mentorPosition}
                                            onChange={handleMentorChange}
                                            onBlur={(e) => handleBlur(e, 'mentor')}
                                            placeholder="e.g. Assistant Professor / Dean"
                                            className="bg-white border-neutral-200/90 h-11 rounded-xl text-sm"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">College / Institution</Label>
                                        <Input
                                            name="mentorCollege"
                                            value={formData.mentor.mentorCollege}
                                            onChange={handleMentorChange}
                                            onBlur={(e) => handleBlur(e, 'mentor')}
                                            placeholder="University name"
                                            className="bg-white border-neutral-200/90 h-11 rounded-xl text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">Country</Label>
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
                                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">Phone</Label>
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

            {/* Source Section */}
            <div className="mt-6 bg-white border border-neutral-200/80 rounded-2xl p-5 sm:p-6 shadow-sm">
                <label 
                    htmlFor="howDidYouKnow"
                    className="text-xs uppercase font-bold text-neutral-500 tracking-wider block mb-2 cursor-pointer"
                >
                    How did you hear about us?
                </label>
                <div className="relative">
                    <select
                        id="howDidYouKnow"
                        name="howDidYouKnow"
                        value={formData.howDidYouKnow || ""}
                        onChange={handleInputChange}
                        className="w-full h-11 bg-white border border-neutral-200/90 rounded-xl px-3.5 pr-10 text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 shadow-2xs appearance-none cursor-pointer"
                    >
                        <option value="" disabled className="text-neutral-400">Select an option</option>
                        {["Instagram", "LinkedIn", "Facebook", "Ads", "College Group", "Teachers", "Other"].map(s => (
                            <option key={s} value={s} className="py-2 text-sm text-neutral-900">
                                {s}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-neutral-400">
                        <ChevronDown className="h-4 w-4" />
                    </div>
                </div>
            </div>
        </div>
    );
});
Step2_Details.displayName = "Step2_Details";

// --- Step 3: Payment & Summary ---

const Step3_Payment = memo(({ basePrice, formData, couponCode, setCouponCode, handleApplyCoupon, couponMessage, discountInfo, calculateTotal, makePayment, loading, orderCurrency }) => {
    const currencySymbol = orderCurrency === 'USD' ? '$' : '₹';
    const isTeam = formData.registrationType === 'team';
    const primaryName = isTeam ? (formData.teamMembers[0]?.fullName || "Team Leader") : (formData.fullName || "Candidate");
    const primaryEmail = isTeam ? (formData.teamMembers[0]?.email || "") : (formData.email || "");

    return (
        <div className="animate-in fade-in slide-in-from-right-3 duration-400">
            {/* Heading */}
            <div className="mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200/60 mb-3">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Instant Pass Issuance</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                    Checkout & Payment
                </h3>
                <p className="text-sm sm:text-base text-neutral-500 mt-1.5 leading-relaxed">
                    Review your registration summary and finalize payment securely.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Invoice Ticket Section (Left) */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200/90 p-5 sm:p-7 shadow-sm relative overflow-hidden">
                    {/* Top Architectural Accent */}
                    <div className="flex items-center justify-between pb-5 mb-5 border-b border-neutral-100">
                        <div>
                            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-neutral-900 text-white mb-2">
                                OFFICIAL INVOICE
                            </span>
                            <h4 className="text-lg sm:text-xl font-black text-neutral-900 tracking-tight">
                                {formData.competitionName || "DiscoverArch Competition"}
                            </h4>
                            <p className="text-xs text-neutral-400 mt-0.5">
                                Official Participant Registration Pass
                            </p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-700">
                            <Ticket className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        {/* Bill To Block */}
                        <div className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200/60 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                                {primaryName.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-wide">
                                    Billed To ({isTeam ? `Team of ${formData.teamSize}` : "Individual"})
                                </p>
                                <p className="font-bold text-sm text-neutral-900 truncate">{primaryName}</p>
                                <p className="text-xs text-neutral-500 truncate">{primaryEmail}</p>
                            </div>
                        </div>

                        {/* Breakdown Rows */}
                        <div className="divide-y divide-neutral-100 text-sm">
                            <div className="flex justify-between items-center py-3">
                                <span className="text-neutral-500 font-medium">Participation Mode</span>
                                <span className="font-bold text-neutral-900 capitalize">
                                    {isTeam ? `Team Entry (${formData.teamSize} Members)` : "Individual Entry"}
                                </span>
                            </div>

                            <div className="flex justify-between items-center py-3">
                                <span className="text-neutral-500 font-medium">Currency</span>
                                <span className="font-bold text-neutral-900">{orderCurrency}</span>
                            </div>

                            <div className="flex justify-between items-center py-3">
                                <span className="text-neutral-500 font-medium">Registration Fee</span>
                                <span className="font-bold text-neutral-900">
                                    {currencySymbol}{basePrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                </span>
                            </div>

                            {discountInfo.value > 0 && (
                                <div className="flex justify-between items-center py-3 text-emerald-600">
                                    <span className="font-medium flex items-center gap-1.5">
                                        <Tag className="w-3.5 h-3.5" />
                                        Coupon Discount {discountInfo.type === 'percentage' && `(${discountInfo.value * 100}%)`}
                                    </span>
                                    <span className="font-bold">
                                        - {currencySymbol}{(basePrice - calculateTotal()).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            )}

                            {/* Total row */}
                            <div className="flex justify-between items-center pt-4">
                                <div>
                                    <span className="text-xs font-bold text-neutral-400 uppercase tracking-wide block">
                                        Total Amount Payable
                                    </span>
                                    <span className="text-[11px] text-neutral-400">Includes all portal taxes & fees</span>
                                </div>
                                <div className="text-right">
                                    <span className="font-black text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                                        {currencySymbol}{calculateTotal().toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Gateway Section (Right) */}
                <div className="lg:col-span-5 space-y-4">
                    {/* Gateway Card */}
                    <div className="bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6 shadow-sm">
                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider block mb-3">
                            Payment Gateway
                        </Label>
                        
                        <div className="border-2 border-neutral-900 rounded-xl p-4 flex items-center justify-between bg-neutral-50/50">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-lg bg-neutral-900 flex items-center justify-center text-white">
                                    <FaCreditCard className="text-sm" />
                                </div>
                                <div>
                                    <span className="font-bold text-sm text-neutral-900 block">Razorpay Secure</span>
                                    <span className="text-[11px] text-neutral-500">UPI, Cards, NetBanking, Wallets</span>
                                </div>
                            </div>
                            <div className="w-4 h-4 rounded-full border-4 border-neutral-900" />
                        </div>

                        {/* Supported Payment Badges */}
                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-neutral-100 text-[11px] text-neutral-400 flex-wrap">
                            <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 font-semibold">UPI</span>
                            <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 font-semibold">Google Pay</span>
                            <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 font-semibold">PhonePe</span>
                            <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 font-semibold">Visa / MC</span>
                        </div>
                    </div>

                    {/* International Participant Guide */}
                    <div className="bg-amber-50/80 border border-amber-200/70 rounded-2xl p-4 text-xs text-amber-800 space-y-2">
                        <h5 className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-amber-900">
                            <Info className="w-3.5 h-3.5" /> For International Participants
                        </h5>
                        <ul className="space-y-1.5 pl-4 list-disc text-[11px] text-amber-900/80 leading-relaxed">
                            <li>Please ensure <strong>International Usage</strong> is enabled on your card.</li>
                            <li>If direct card authorization fails, select the <span className="font-bold text-amber-950 inline-flex items-center gap-0.5"><FaPaypal className="inline text-xs" /> PayPal</span> or international wallet option inside Razorpay.</li>
                        </ul>
                    </div>

                    {/* Promo Code Box */}
                    <div className="bg-white border border-neutral-200/90 rounded-2xl p-4 sm:p-5 shadow-sm">
                        <Label className="text-xs uppercase font-bold text-neutral-500 tracking-wider block mb-2.5">
                            Promo / Referral Code
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                placeholder="Enter code"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                className="bg-neutral-50 uppercase font-mono tracking-wider h-11 rounded-xl text-sm border-neutral-200"
                            />
                            <Button 
                                type="button"
                                variant="outline" 
                                onClick={handleApplyCoupon} 
                                className="h-11 px-4 rounded-xl text-neutral-900 border-neutral-300 hover:bg-neutral-100 font-bold text-xs"
                            >
                                Apply
                            </Button>
                        </div>
                        {couponMessage.text && (
                            <p className={`text-xs mt-2 font-medium flex items-center gap-1 ${
                                couponMessage.type === 'success' ? 'text-emerald-600' : 'text-red-500'
                            }`}>
                                {couponMessage.type === 'success' ? <Check className="w-3.5 h-3.5" /> : <Info className="w-3.5 h-3.5" />}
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

// --- MAIN REGISTRATION COMPONENT ---

export default function RegistrationForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(null);
    const [formData, setFormData] = useState({
        registrationType: "individual", 
        teamSize: 2, 
        teamMembers: [],
        fullName: "", 
        email: "", 
        phoneNumber: "", 
        dob: "", 
        collegeName: "",
        course: "", 
        otherCourse: "", 
        academicYear: "", 
        nationality: "India", 
        dialCode: "+91",
        howDidYouKnow: "", 
        hasMentor: false,
        competitionId: "", 
        competitionName: "",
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
    const [competitions, setCompetitions] = useState([]);
    const [forceUnlocked, setForceUnlocked] = useState(false);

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
                    } else if (activeComps.length > 0) {
                        // Default to first active competition if not selected
                        setFormData(prev => ({
                            ...prev,
                            competitionId: prev.competitionId || activeComps[0]._id,
                            competitionName: prev.competitionName || activeComps[0].name
                        }));
                    }
                }
            } catch {
                if (active) setCompetitions([]);
            }
        };
        run();
        return () => { active = false; };
    }, [searchParams]);

    const selectedComp = useMemo(() => {
        return competitions.find(c => c._id === formData.competitionId) || (competitions.length > 0 ? competitions[0] : null);
    }, [competitions, formData.competitionId]);

    const isRegistrationOpen = useMemo(() => {
        if (forceUnlocked) return true;
        if (!selectedComp) return true;
        const startTime = getCompetitionStartTime(selectedComp);
        if (!startTime) return true;
        return Date.now() >= startTime.getTime();
    }, [selectedComp, forceUnlocked]);

    const nextStep = () => { 
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
        setCurrentStep(prev => Math.min(prev + 1, 3)); 
    };
    const prevStep = () => { 
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
        setCurrentStep(prev => Math.max(prev - 1, 1)); 
    };

    // --- Stable Handlers to prevent re-renders ---

    const handleRegistrationTypeChange = useCallback((value) => {
        setFormData(prev => {
            const teamSize = value === "team" ? (prev.teamSize || 2) : "";
            const teamMembers = value === "team" 
                ? (prev.teamMembers && prev.teamMembers.length >= 2 
                    ? prev.teamMembers 
                    : Array.from({ length: 2 }, (_, i) => prev.teamMembers[i] || {
                        fullName: i === 0 ? prev.fullName : "", 
                        email: i === 0 ? prev.email : "", 
                        phoneNumber: i === 0 ? prev.phoneNumber : "", 
                        academicYear: i === 0 ? prev.academicYear : "", 
                        dob: i === 0 ? prev.dob : "", 
                        collegeName: i === 0 ? prev.collegeName : "",
                        course: i === 0 ? prev.course : "", 
                        nationality: "India", 
                        dialCode: "+91",
                    }))
                : [];
            return {
                ...prev,
                registrationType: value,
                teamSize,
                teamMembers
            };
        });
        setErrors({});
    }, []);

    const handleTeamSizeChange = useCallback((e) => {
        const teamSize = parseInt(e.target.value, 10) || 2;
        setFormData(prev => ({
            ...prev, 
            teamSize,
            teamMembers: Array.from({ length: teamSize }, (_, i) => prev.teamMembers[i] || {
                fullName: "", email: "", phoneNumber: "", academicYear: "", dob: "", collegeName: "",
                course: "", nationality: "India", dialCode: "+91",
            })
        }));
    }, []);

    const onUpdateIndividual = useCallback((_, event) => {
        const { name, value } = event.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);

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
        if (name === 'fullName' || name === 'mentorName') return (!value?.trim() || value.length < 3) ? "Required (at least 3 characters)" : '';
        if (name.includes('Email') || name === 'email') return !validateEmail(value) ? "Valid email required" : '';
        if (name.includes('Phone') || name === 'phoneNumber') return (!value || value.length < 5) ? "Valid phone required" : '';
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
        if (currentStep === 1) {
            if (!formData.competitionId) {
                toast.error("Please select a competition to proceed.");
                return false;
            }
            if (!formData.registrationType) {
                toast.error("Please choose between Individual or Team Entry.");
                return false;
            }
            if (formData.registrationType === 'team' && (!formData.teamSize || formData.teamSize < 2)) {
                toast.error("Please select a valid team size (2-4 members).");
                return false;
            }
            return true;
        }

        if (currentStep === 2) {
            let isValid = true;
            let newErrors = {};

            if (!formData.howDidYouKnow) {
                toast.error("Please select how you heard about us.");
                isValid = false;
            }

            const checkParticipant = (p, prefix) => {
                if (!p.fullName?.trim() || p.fullName.length < 3) { 
                    newErrors[`${prefix}fullName`] = "Required (min 3 chars)"; 
                    isValid = false; 
                }
                if (!validateEmail(p.email)) { 
                    newErrors[`${prefix}email`] = "Valid email required"; 
                    isValid = false; 
                }
                if (!p.phoneNumber || p.phoneNumber.length < 5) { 
                    newErrors[`${prefix}phoneNumber`] = "Valid phone required"; 
                    isValid = false; 
                }
                if (!p.dob) { 
                    newErrors[`${prefix}dob`] = "Date of birth required"; 
                    isValid = false; 
                }
                if (!p.collegeName?.trim()) { 
                    newErrors[`${prefix}collegeName`] = "Institution required"; 
                    isValid = false; 
                }
                if (!p.course) { 
                    newErrors[`${prefix}course`] = "Course required"; 
                    isValid = false; 
                }
                if (!p.academicYear) { 
                    newErrors[`${prefix}academicYear`] = "Academic year required"; 
                    isValid = false; 
                }
                if (p.course === 'Other' && !p.otherCourse?.trim()) { 
                    newErrors[`${prefix}otherCourse`] = "Please specify course"; 
                    isValid = false; 
                }
            };

            if (formData.registrationType === 'individual') {
                checkParticipant(formData, 'individual');
            } else {
                formData.teamMembers.forEach((m, i) => checkParticipant(m, `team${i}`));
            }

            if (formData.hasMentor) {
                const m = formData.mentor;
                if (!m.mentorName?.trim() || m.mentorName.length < 3) { 
                    newErrors['mentormentorName'] = "Required"; 
                    isValid = false; 
                }
                if (!validateEmail(m.mentorEmail)) { 
                    newErrors['mentormentorEmail'] = "Valid email required"; 
                    isValid = false; 
                }
                if (!m.mentorCollege?.trim()) { 
                    newErrors['mentormentorCollege'] = "Required"; 
                    isValid = false; 
                }
                if (!m.mentorPosition?.trim()) { 
                    newErrors['mentormentorPosition'] = "Required"; 
                    isValid = false; 
                }
                if (!m.mentorPhoneNumber?.trim()) { 
                    newErrors['mentormentorPhoneNumber'] = "Required"; 
                    isValid = false; 
                }
            }

            if (Object.keys(newErrors).length > 0) {
                setErrors(prev => ({ ...prev, ...newErrors }));
            }
            return isValid;
        }
        return true;
    };

    const handleNext = () => { 
        if (!isRegistrationOpen) {
            toast.error("Registration has not opened yet. Please wait for the countdown.");
            return;
        }
        if (validateStep()) {
            nextStep();
        } else {
            toast.error("Please complete all required fields correctly.");
        }
    };

    const handleApplyCoupon = async () => {
        if (!couponCode) return setCouponMessage({ type: 'error', text: 'Enter coupon code.' });
        try {
            const res = await fetch("/api/verify-registration-coupon", {
                method: "POST", 
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: couponCode }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Invalid coupon code");
            setDiscountInfo({ type: data.discountType, value: data.discountValue });
            setCouponMessage({ type: 'success', text: 'Coupon applied successfully!' });
            toast.success("Coupon applied!");
        } catch (err) {
            setDiscountInfo({ type: null, value: 0 });
            setCouponMessage({ type: 'error', text: err.message });
            toast.error(err.message);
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

        if (!isRegistrationOpen) {
            toast.error("Registration has not officially started yet.");
            return;
        }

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
            const isTeam = formData.registrationType === 'team';
            const leader = isTeam && Array.isArray(formData.teamMembers) && formData.teamMembers[0] 
                ? formData.teamMembers[0] 
                : formData;

            const options = {
                key,
                amount: data.order.amount,
                currency: data.order.currency || "INR",
                name: "DiscoverArch",
                description: `${formData.competitionName || "Competition"} Registration`,
                order_id: data.order.id,
                prefill: {
                    name: leader.fullName || "",
                    email: leader.email || "",
                    contact: leader.phoneNumber || "",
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

                        const emailPayload = {
                            paymentId: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_signature: response.razorpay_signature,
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
        <section className="min-h-screen bg-[#FBFBFB] relative overflow-hidden font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white">
            {/* Ambient Background Gradient Spotlight */}
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-neutral-200/40 via-neutral-100/10 to-transparent blur-3xl opacity-60" />
            
            {loading && <Loader phase={loading} />}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32 pb-16 md:pb-24 relative z-10">

                {/* Mobile Stepper (Visible on screens < lg) */}
                {isRegistrationOpen && <MobileStepProgress currentStep={currentStep} />}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
                    
                    {/* Left Column: Desktop Stepper & Security Card */}
                    <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
                        <div className="sticky top-28 space-y-8">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-neutral-100 text-neutral-800 border border-neutral-200/80 mb-3">
                                    <Sparkles className="w-3 h-3 text-neutral-900" />
                                    <span>DiscoverArch Portal</span>
                                </div>
                                <h2 className="text-3xl xl:text-4xl font-black text-neutral-900 tracking-tight">
                                    Register
                                </h2>
                                <p className="text-sm text-neutral-500 mt-1 mb-8 leading-relaxed">
                                    {isRegistrationOpen 
                                        ? "Secure your official competition pass in 3 simple steps." 
                                        : "Registrations will open in 3 simple steps once the countdown concludes."}
                                </p>
                                
                                <VerticalStepper currentStep={isRegistrationOpen ? currentStep : 0} />
                            </div>

                            {/* Trust Badge Card */}
                            <div className="bg-white rounded-2xl p-4 xl:p-5 border border-neutral-200/80 shadow-sm space-y-3">
                                <div className="flex items-center gap-2.5 text-emerald-700 font-bold text-xs">
                                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                                    <span>Bank-Grade 256-bit Security</span>
                                </div>
                                <p className="text-xs text-neutral-500 leading-relaxed">
                                    Your data is encrypted. Payments processed directly via official Razorpay gateway with instant verification.
                                </p>
                                <div className="pt-2 border-t border-neutral-100 flex items-center gap-2 text-[11px] text-neutral-400 font-medium">
                                    <Lock className="w-3 h-3 text-neutral-400" />
                                    <span>Verified Competition Organizer</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right Column: Dynamic Form Steps OR Registration Countdown */}
                    <main className="lg:col-span-8 xl:col-span-9 bg-transparent">
                        {!isRegistrationOpen ? (
                            <RegistrationCountdown 
                                competition={selectedComp}
                                competitions={competitions}
                                onSelectCompetition={onSelectCompetition}
                                onTimeUp={() => setForceUnlocked(true)}
                            />
                        ) : (
                            <>
                                <div className="min-h-[460px]">
                                    {currentStep === 1 && (
                                        <Step1_Mode 
                                            formData={formData} 
                                            competitions={competitions} 
                                            onSelectCompetition={onSelectCompetition} 
                                            handleRegistrationTypeChange={handleRegistrationTypeChange} 
                                            handleTeamSizeChange={handleTeamSizeChange} 
                                        />
                                    )}
                                    {currentStep === 2 && (
                                        <Step2_Details 
                                            formData={formData} 
                                            onUpdateIndividual={onUpdateIndividual} 
                                            onUpdateTeam={onUpdateTeam} 
                                            handleInputChange={handleInputChange} 
                                            handleBlur={handleBlur} 
                                            errors={errors} 
                                            handleMentorChange={handleMentorChange} 
                                            toggleHasMentor={toggleHasMentor} 
                                        />
                                    )}
                                    {currentStep === 3 && (
                                        <Step3_Payment 
                                            basePrice={computeBasePrice()} 
                                            formData={formData} 
                                            couponCode={couponCode} 
                                            setCouponCode={setCouponCode} 
                                            handleApplyCoupon={handleApplyCoupon} 
                                            couponMessage={couponMessage} 
                                            discountInfo={discountInfo} 
                                            calculateTotal={calculateTotal} 
                                            makePayment={makePayment} 
                                            loading={loading} 
                                            orderCurrency={orderCurrency} 
                                        />
                                    )}
                                </div>

                                {/* Navigation Buttons */}
                                <div className="mt-8 sm:mt-12 pt-6 border-t border-neutral-200/80 flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4">
                                    {currentStep > 1 ? (
                                        <button 
                                            type="button"
                                            onClick={prevStep} 
                                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 font-bold text-sm transition-all shadow-2xs hover:shadow-xs"
                                        >
                                            <ArrowLeft className="w-4 h-4" /> Previous Step
                                        </button>
                                    ) : (
                                        <div className="hidden sm:block" />
                                    )}

                                    {currentStep < 3 ? (
                                        <Button 
                                            type="button"
                                            onClick={handleNext} 
                                            className="w-full sm:w-auto rounded-xl px-8 py-3.5 h-auto text-sm font-bold bg-neutral-900 hover:bg-black text-white shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                                        >
                                            <span>Continue to {currentStep === 1 ? "Details" : "Payment"}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    ) : (
                                        <Button 
                                            type="button"
                                            onClick={makePayment} 
                                            disabled={loading !== null} 
                                            className="w-full sm:w-auto rounded-xl px-8 py-3.5 h-auto text-sm font-bold bg-neutral-900 hover:bg-black text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <Lock className="w-4 h-4 text-emerald-400" />
                                            <span>Complete Payment ({orderCurrency === 'USD' ? '$' : '₹'}{calculateTotal()})</span>
                                            <ArrowRight className="w-4 h-4 ml-1" />
                                        </Button>
                                    )}
                                </div>
                            </>
                        )}
                    </main>

                </div>
            </div>
        </section>
    );
}