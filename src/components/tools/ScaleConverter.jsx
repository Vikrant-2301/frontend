"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Scale, Ruler, FileText, ArrowRightLeft, Info } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";

// --- DATA & CONFIGURATION ---
const units = [
  { value: "mm", label: "Millimeters", factor: 1 },
  { value: "cm", label: "Centimeters", factor: 10 },
  { value: "m", label: "Meters", factor: 1000 },
  { value: "km", label: "Kilometers", factor: 1000000 },
  { value: "in", label: "Inches", factor: 25.4 },
  { value: "ft", label: "Feet", factor: 304.8 },
];
const unitMap = new Map(units.map((u) => [u.value, u.factor]));
const unitLabelMap = new Map(units.map((u) => [u.value, u.label]));
const commonScales = ["20", "50", "100", "200", "500", "1000"];

// --- HELPER FUNCTIONS ---
const convertToMm = (value, unit) =>
  (parseFloat(value) || 0) * (unitMap.get(unit) || 1);
const convertFromMm = (value, unit) => value / (unitMap.get(unit) || 1);
const formatNumber = (numStr) => {
  const num = parseFloat(numStr);
  if (isNaN(num)) return "0";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 5 }).format(
    num
  );
};
const sanitizeInput = (value) => value.replace(/[^0-9.]/g, "");

const getScaleSuggestion = (realLengthMm, currentRatio) => {
  const ratio = parseInt(currentRatio);
  if (isNaN(realLengthMm) || isNaN(ratio) || realLengthMm <= 0) {
    return { text: null, recommended: [] };
  }
  if (realLengthMm > 100000) {
    if (ratio < 200) {
      return {
        text: "A smaller scale (e.g., 1:200 or 1:500) is often better for large dimensions.",
        recommended: ["200", "500", "1000"],
      };
    }
  } else if (realLengthMm > 10000) {
    if (ratio < 50 || ratio > 500) {
      return {
        text: "Scales like 1:50, 1:100, or 1:200 are common for building plans.",
        recommended: ["50", "100", "200"],
      };
    }
  } else if (realLengthMm < 1000) {
    if (ratio > 50) {
      return {
        text: "A larger scale like 1:20 is suitable for detailed drawings.",
        recommended: ["20", "50"],
      };
    }
  }
  return { text: null, recommended: [] };
};

// --- SVG VISUALIZATION COMPONENT ---
const BlueprintVisualizer = ({ scaledLengthMm, scaledUnit, scaleRatio }) => {
  const MIN_WIDTH = 40;
  const MAX_WIDTH = 280;
  const hasValidLength = scaledLengthMm > 0 && !isNaN(scaledLengthMm);

  const size = useMemo(() => {
    if (!hasValidLength) return MIN_WIDTH;
    const logScale = Math.log10(scaledLengthMm + 1);
    const normalized = MIN_WIDTH + logScale * 25;
    return Math.min(Math.max(normalized, MIN_WIDTH), MAX_WIDTH);
  }, [scaledLengthMm, hasValidLength]);

  const formattedDimension = useMemo(() => {
    const valueInUnit = convertFromMm(scaledLengthMm, scaledUnit);
    return `${formatNumber(valueInUnit.toString())} ${scaledUnit}`;
  }, [scaledLengthMm, scaledUnit]);

  return (
    <div className="relative w-full h-96 lg:h-full bg-[#1e293b] rounded-2xl p-4 overflow-hidden border-4 border-slate-700/50 shadow-inner font-mono">
      <svg width="100%" height="100%" viewBox="0 0 300 220">
        <defs>
          <pattern
            id="grid"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="rgba(56, 189, 248, 0.1)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="300" height="220" fill="url(#grid)" />

        <AnimatePresence>
          {hasValidLength ? (
            <motion.g key="drawing">
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.2 } }}
                exit={{ opacity: 0 }}
                transform-origin="150 100"
              >
                <motion.path
                  d="M 50 50 H 250 V 150 H 150 V 100 H 50 Z"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  fill="rgba(56, 189, 248, 0.1)"
                  animate={{ scale: size / 200 }}
                  transition={{ type: "spring", stiffness: 180, damping: 20 }}
                />
              </motion.g>

              <g className="text-emerald-400">
                <motion.path
                  d={`M ${150 - size / 2} 165 L ${150 - size / 2 - 5} 160 M ${
                    150 - size / 2
                  } 165 L ${150 - size / 2 - 5} 170`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <motion.path
                  d={`M ${150 + size / 2} 165 L ${150 + size / 2 + 5} 160 M ${
                    150 + size / 2
                  } 165 L ${150 + size / 2 + 5} 170`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <motion.path
                  d={`M ${150 - size / 2} 165 L ${150 + size / 2} 165`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <motion.text
                  key={formattedDimension}
                  x="150"
                  y="158"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="10"
                  fontWeight="600"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {formattedDimension}
                </motion.text>
              </g>
            </motion.g>
          ) : (
            <motion.text
              key="prompt"
              x="150"
              y="100"
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.3)"
              fontSize="12"
              fontWeight="600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Enter a length to visualize
            </motion.text>
          )}
        </AnimatePresence>

        <g transform={`translate(${300 - 115 - 5}, ${220 - 35 - 5})`}>
          <rect
            width="115"
            height="35"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
            fill="none"
          />
          <line
            x1="0"
            y1="15"
            x2="115"
            y2="15"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />
          <line
            x1="70"
            y1="15"
            x2="70"
            y2="35"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />
          <text x="5" y="10" fontSize="8" fill="rgba(255,255,255,0.8)">
            PROJECT: SCALE VISUALIZER
          </text>
          <text x="5" y="28" fontSize="8" fill="rgba(255,255,255,0.5)">
            SCALE
          </text>
          <AnimatePresence mode="wait">
            <motion.text
              key={scaleRatio}
              x="110"
              y="28"
              fontSize="10"
              textAnchor="end"
              fill="#38bdf8"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              1:{scaleRatio}
            </motion.text>
          </AnimatePresence>
        </g>
      </svg>
    </div>
  );
};

// --- CUSTOM INPUT COMPONENT ---
const InteractiveInput = ({
  label,
  icon,
  value,
  unit,
  onValueChange,
  onUnitChange,
  isDriving,
}) => (
  <div
    className={`p-4 rounded-xl transition-colors ${
      isDriving ? "bg-indigo-50/50" : "bg-slate-50"
    }`}
  >
    <div className="flex items-center gap-2 text-sm text-slate-600 mb-2 font-medium">
      {icon} <span>{label}</span>
    </div>
    <div className="relative flex items-center gap-2">
      <Input
        type="text"
        value={value}
        onChange={(e) => onValueChange(sanitizeInput(e.target.value))}
        className="text-3xl font-bold h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 tracking-tight"
        placeholder="0"
      />
      <Select value={unit} onValueChange={onUnitChange}>
        <SelectTrigger className="w-[80px] bg-white shadow-sm border-slate-200">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {units.map((u) => (
            <SelectItem key={u.value} value={u.value}>
              {u.value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
    <div className="text-xs text-slate-500 mt-1 h-4">{`${formatNumber(value)} ${
      unitLabelMap.get(unit) || ""
    }`}</div>
  </div>
);

// --- MAIN COMPONENT ---
const ScaleConverter = () => {
  const [real, setReal] = useState({ value: "500", unit: "mm" });
  const [scaled, setScaled] = useState({ value: "2.5", unit: "cm" });
  const [ratio, setRatio] = useState("20");
  const [drivingInput, setDrivingInput] = useState("real");
  const [scaleHint, setScaleHint] = useState({ text: null, recommended: [] });

  const { loading: authLoading } = useAuth();
  const { checkProfileAndRedirect } = useProfileCheck();

  useEffect(() => {
    if (!authLoading) {
      checkProfileAndRedirect("use this tool");
    }
  }, [authLoading]);

  const handleRealChange = (newValue) => {
    setDrivingInput("real");
    setReal((p) => ({ ...p, value: newValue }));
  };

  const handleScaledChange = (newValue) => {
    setDrivingInput("scaled");
    setScaled((p) => ({ ...p, value: newValue }));
  };

  const handleUnitChange = (setter, value, currentUnit, newUnit) => {
    const valueInMm = convertToMm(value, currentUnit);
    const newValueInNewUnit = convertFromMm(valueInMm, newUnit);
    setter({ value: String(newValueInNewUnit), unit: newUnit });
  };

  const handleSwap = () => {
    setReal(scaled);
    setScaled(real);
    setDrivingInput((prev) => (prev === "real" ? "scaled" : "real"));
  };

  const calculate = useCallback(() => {
    const ratioValue = parseFloat(ratio) || 0;
    if (ratioValue <= 0) return;

    if (drivingInput === "real") {
      const realMm = convertToMm(real.value, real.unit);
      const newScaledMm = realMm / ratioValue;
      const newScaledValue = convertFromMm(newScaledMm, scaled.unit);
      setScaled((p) => ({ ...p, value: String(newScaledValue) }));
    } else {
      const scaledMm = convertToMm(scaled.value, scaled.unit);
      const newRealMm = scaledMm * ratioValue;
      const newRealValue = convertFromMm(newRealMm, real.unit);
      setReal((p) => ({ ...p, value: String(newRealValue) }));
    }
  }, [real.value, real.unit, scaled.value, scaled.unit, ratio, drivingInput]);

  useEffect(() => {
    const timer = setTimeout(calculate, 150);
    return () => clearTimeout(timer);
  }, [calculate]);

  useEffect(() => {
    const realMm = convertToMm(real.value, real.unit);
    const suggestion = getScaleSuggestion(realMm, ratio);
    setScaleHint(suggestion);
  }, [real.value, real.unit, ratio]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 pt-24 md:pt-26 pb-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl mx-auto"
      >
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h2 className="text-xs font-semibold text-indigo-700 tracking-wider uppercase mb-3">
                Step 1: Set Your Scale
              </h2>

              {/* FIX: Replaced Flexbox with CSS Grid for robust alignment */}
              <div className="grid grid-cols-[auto,1fr] items-center gap-2 text-3xl font-bold">
                <span className="text-slate-400">1 :</span>
                <Input
                  type="text"
                  value={ratio}
                  onChange={(e) => setRatio(sanitizeInput(e.target.value))}
                  className="w-full min-w-0 text-3xl font-bold h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="20"
                />
              </div>

              <AnimatePresence>
                {scaleHint.text && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 flex items-start gap-2 text-xs text-amber-700 bg-amber-50 p-2 rounded-md"
                  >
                    <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <p>{scaleHint.text}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2 pt-4">
                {commonScales.map((s) => {
                  const isRecommended = scaleHint.recommended.includes(s);
                  const isSelected = ratio === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setRatio(s)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ring-offset-2 ${
                        isSelected
                          ? "bg-indigo-600 text-white shadow"
                          : `bg-slate-200 hover:bg-slate-300 text-slate-700 ${
                              isRecommended ? "ring-2 ring-indigo-400" : ""
                            }`
                      }`}
                    >
                      1:{s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-indigo-700 tracking-wider uppercase mb-3 px-4">
                Step 2: Enter a Length
              </h2>
              <InteractiveInput
                label="Real World Length"
                icon={<Ruler className="h-4 w-4 text-slate-500" />}
                value={real.value}
                unit={real.unit}
                onValueChange={handleRealChange}
                onUnitChange={(unit) =>
                  handleUnitChange(setReal, real.value, real.unit, unit)
                }
                isDriving={drivingInput === "real"}
              />
              <div className="flex justify-center my-1">
                <button
                  onClick={handleSwap}
                  className="p-2 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                  aria-label="Swap values"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                </button>
              </div>
              <InteractiveInput
                label="Scaled Drawing Length"
                icon={<FileText className="h-4 w-4 text-slate-500" />}
                value={scaled.value}
                unit={scaled.unit}
                onValueChange={handleScaledChange}
                onUnitChange={(unit) =>
                  handleUnitChange(setScaled, scaled.value, scaled.unit, unit)
                }
                isDriving={drivingInput === "scaled"}
              />
            </div>
          </div>

          <BlueprintVisualizer
            scaledLengthMm={convertToMm(scaled.value, scaled.unit)}
            scaledUnit={scaled.unit}
            scaleRatio={ratio}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ScaleConverter;
