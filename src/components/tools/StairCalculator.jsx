"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TrendingUp, RefreshCw, AlertTriangle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";

const units = [
  { value: "mm", label: "mm" },
  { value: "cm", label: "cm" },
  { value: "m", label: "m" },
  { value: "in", label: "in" },
  { value: "ft", label: "ft" },
];

const conversionToMm = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
};

const StairCalculator = () => {
  const [input, setInput] = useState({ totalRise: "2700", unit: "mm" });
  const [result, setResult] = useState(null);

  const { loading: authLoading } = useAuth();
  const { checkProfileAndRedirect } = useProfileCheck();

  useEffect(() => {
    if (!authLoading) {
      checkProfileAndRedirect("use this tool");
    }
  }, [authLoading]);

  const calculateStair = () => {
    const totalRise = parseFloat(input.totalRise);
    if (isNaN(totalRise) || totalRise <= 0) {
      setResult({ error: "Please enter a valid total rise." });
      return;
    }

    const totalRiseMm = totalRise * conversionToMm[input.unit];

    // Standard Riser Height (common residential range is 150-190mm)
    const MAX_RISER = 190;
    const MIN_RISER = 150;

    const numberOfRisers = Math.ceil(totalRiseMm / MAX_RISER);
    const actualRiserHeight = totalRiseMm / numberOfRisers;

    // Blondel's Law: 2R + T = 630mm (approx)
    const idealTread = 630 - 2 * actualRiserHeight;

    const numberOfTreads = numberOfRisers - 1;
    const totalRun = numberOfTreads * idealTread;
    const angle = Math.atan(totalRiseMm / totalRun) * (180 / Math.PI);

    let warning = null;
    if (actualRiserHeight > MAX_RISER || actualRiserHeight < MIN_RISER) {
      warning = `Riser height (${actualRiserHeight.toFixed(
        1
      )}mm) is outside the typical comfort range of ${MIN_RISER}-${MAX_RISER}mm.`;
    } else if (angle > 42 || angle < 30) {
      warning = `Stair angle (${angle.toFixed(
        1
      )}°) is outside the recommended 30°-42° range.`;
    }

    setResult({
      numberOfRisers,
      actualRiserHeight: actualRiserHeight.toFixed(1),
      treadDepth: idealTread.toFixed(1),
      totalRun: (totalRun / 1000).toFixed(2), // in meters
      angle: angle.toFixed(1),
      warning,
      error: null,
    });
  };

  const handleReset = () => {
    setInput({ totalRise: "2700", unit: "mm" });
    setResult(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-24 md:pt-32 pb-16 bg-slate-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg border border-gray-200"
      >
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-teal-100 rounded-xl mb-4">
            <TrendingUp className="h-8 w-8 text-teal-700" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">
            Staircase Calculator
          </h1>
          <p className="text-gray-500 mt-2">
            Calculate riser, tread, and run for your staircase.
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <Label>Total Rise (Floor to Floor Height)</Label>
            <div className="flex gap-2 mt-1">
              <Input
                type="number"
                value={input.totalRise}
                onChange={(e) =>
                  setInput({ ...input, totalRise: e.target.value })
                }
              />
              <Select
                value={input.unit}
                onValueChange={(val) => setInput({ ...input, unit: val })}
              >
                <SelectTrigger className="w-[100px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {units.map((u) => (
                    <SelectItem key={u.value} value={u.value}>
                      {u.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={calculateStair} className="w-full text-lg py-6">
            Calculate
          </Button>

          {result && !result.error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                <ResultBox
                  label="Number of Risers"
                  value={result.numberOfRisers}
                />
                <ResultBox
                  label="Riser Height"
                  value={`${result.actualRiserHeight} mm`}
                />
                <ResultBox
                  label="Tread Depth"
                  value={`${result.treadDepth} mm`}
                />
                <ResultBox label="Total Run" value={`${result.totalRun} m`} />
                <ResultBox label="Stair Angle" value={`${result.angle}°`} />
              </div>
              {result.warning && (
                <div className="flex items-start gap-3 bg-amber-50 text-amber-800 border border-amber-200 p-4 rounded-lg">
                  <AlertTriangle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{result.warning}</p>
                </div>
              )}
            </motion.div>
          )}

          {result && result.error && (
            <p className="text-red-600 text-center">{result.error}</p>
          )}

          <Button
            onClick={handleReset}
            variant="ghost"
            className="w-full text-gray-500 hover:text-gray-800"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

const ResultBox = ({ label, value }) => (
  <div className="bg-gray-50 p-3 rounded-lg border">
    <p className="text-xs text-gray-500">{label}</p>
    <p className="text-xl font-bold text-gray-800">{value}</p>
  </div>
);

export default StairCalculator;
