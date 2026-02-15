"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Building, Layers, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";

// --- DATA & CONFIGURATION ---
const units = [
  { value: "sqm", label: "m²", factor: 1 },
  { value: "sqft", label: "ft²", factor: 0.092903 },
];
const unitMap = new Map(units.map((u) => [u.value, u.factor]));

// --- HELPER FUNCTIONS ---
const convertToSqM = (value, unit) =>
  (parseFloat(value) || 0) * (unitMap.get(unit) || 1);
const formatNumber = (num) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(num);
const sanitizeInput = (value) => value.replace(/[^0-9.]/g, "");

// --- MAIN CALCULATOR COMPONENT ---
const ProfessionalFARCalculator = () => {
  const [mode, setMode] = useState("calculateFAR");
  const [plotInput, setPlotInput] = useState({ area: "1000", unit: "sqm" });
  const [floors, setFloors] = useState([
    { id: Date.now(), area: "800", unit: "sqm" },
  ]);
  const [farInput, setFarInput] = useState("1.5");

  const { loading: authLoading } = useAuth();
  const { checkProfileAndRedirect } = useProfileCheck();

  useEffect(() => {
    if (!authLoading) {
      checkProfileAndRedirect("use this tool");
    }
  }, [authLoading]);

  const plotAreaSqM = useMemo(
    () => convertToSqM(plotInput.area, plotInput.unit),
    [plotInput]
  );

  const calculation = useMemo(() => {
    if (plotAreaSqM <= 0) return { error: "Plot Area must be positive." };

    if (mode === "calculateFAR") {
      const floorsSqM = floors.map((f) => ({
        ...f,
        area: convertToSqM(f.area, f.unit),
      }));
      const totalBuiltUpAreaSqM = floorsSqM.reduce((sum, f) => sum + f.area, 0);
      const far =
        totalBuiltUpAreaSqM > 0 ? totalBuiltUpAreaSqM / plotAreaSqM : 0;
      return { far, totalBuiltUpAreaSqM, floorsSqM };
    } else {
      const far = parseFloat(farInput) || 0;
      if (far <= 0) return { error: "FAR must be positive." };
      const permissibleBuiltUpAreaSqM = plotAreaSqM * far;
      const singleFloor = { id: 1, area: permissibleBuiltUpAreaSqM };
      return { permissibleBuiltUpAreaSqM, far, floorsSqM: [singleFloor] };
    }
  }, [mode, plotAreaSqM, floors, farInput]);

  const addFloor = () =>
    setFloors([...floors, { id: Date.now(), area: "", unit: "sqm" }]);
  const removeFloor = (id) => setFloors(floors.filter((f) => f.id !== id));

  const updateFloor = (id, newValues) => {
    const currentFloor = floors.find((f) => f.id === id);
    let newArea =
      newValues.area !== undefined ? newValues.area : currentFloor.area;
    let newUnit =
      newValues.unit !== undefined ? newValues.unit : currentFloor.unit;

    const newAreaSqM = convertToSqM(newArea, newUnit);

    if (newAreaSqM > plotAreaSqM && plotAreaSqM > 0) {
      toast.error(
        "A single floor's area cannot be larger than the total plot area."
      );
      return; // Don't update the state
    }

    setFloors(floors.map((f) => (f.id === id ? { ...f, ...newValues } : f)));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 pt-24 md:pt-32 pb-16">
      {/* --- Restored max-w-6xl for landscape layout --- */}
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-gray-800">
            Advanced FAR Calculator
          </h1>
          <p className="text-gray-500 mt-2">
            An interactive tool for Floor Area Ratio analysis.
          </p>
        </div>

        {/* --- Restored 2-column grid for landscape --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* --- Left Column: Inputs --- */}
          <div className="bg-white p-6 rounded-2xl shadow-md space-y-6">
            <div>
              <Label className="font-semibold text-gray-700">
                Calculation Mode
              </Label>
              <RadioGroup
                value={mode}
                onValueChange={setMode}
                className="grid grid-cols-2 gap-4 mt-2"
              >
                <div>
                  <RadioGroupItem
                    value="calculateFAR"
                    id="r1"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="r1"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-indigo-600 [&:has([data-state=checked])]:border-indigo-600"
                  >
                    <Layers className="mb-3 h-6 w-6" /> Calculate FAR
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="calculateBuiltUpArea"
                    id="r2"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="r2"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-indigo-600 [&:has([data-state=checked])]:border-indigo-600"
                  >
                    <Building className="mb-3 h-6 w-6" /> Find Built-up Area
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700 border-b pb-2">
                Inputs
              </h3>
              {/* Plot Area Input */}
              <div className="grid grid-cols-[1fr,auto] items-end gap-2">
                <div className="space-y-1">
                  <Label htmlFor="plotArea">Total Plot Area</Label>
                  <Input
                    id="plotArea"
                    type="text"
                    value={plotInput.area}
                    onChange={(e) => {
                      const newPlotArea = e.target.value;
                      const newPlotAreaSqM = convertToSqM(
                        newPlotArea,
                        plotInput.unit
                      );

                      const largestFloor = Math.max(
                        ...floors.map((f) => convertToSqM(f.area, f.unit))
                      );
                      if (newPlotAreaSqM > 0 && largestFloor > newPlotAreaSqM) {
                        toast.error(
                          "Plot area cannot be smaller than an existing floor's area."
                        );
                        return;
                      }

                      setPlotInput({
                        ...plotInput,
                        area: sanitizeInput(newPlotArea),
                      });
                    }}
                    placeholder="1000"
                  />
                </div>
                <Select
                  value={plotInput.unit}
                  onValueChange={(val) => {
                    const newPlotAreaSqM = convertToSqM(plotInput.area, val);
                    const largestFloor = Math.max(
                      ...floors.map((f) => convertToSqM(f.area, f.unit))
                    );
                    if (newPlotAreaSqM > 0 && largestFloor > newPlotAreaSqM) {
                      toast.error(
                        "Plot area cannot be smaller than an existing floor's area."
                      );
                      return;
                    }
                    setPlotInput({ ...plotInput, unit: val });
                  }}
                >
                  <SelectTrigger className="w-[80px]">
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

              <AnimatePresence mode="wait">
                {mode === "calculateFAR" ? (
                  <motion.div
                    key="modeFAR"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    {floors.map((floor, index) => (
                      <div
                        key={floor.id}
                        className="grid grid-cols-[auto,1fr,auto,auto] items-end gap-2"
                      >
                        <Label className="text-sm text-gray-500 pr-2">{`Floor ${
                          index + 1
                        }`}</Label>
                        <Input
                          type="text"
                          value={floor.area}
                          onChange={(e) =>
                            updateFloor(floor.id, {
                              area: sanitizeInput(e.target.value),
                            })
                          }
                          placeholder="500"
                        />
                        <Select
                          value={floor.unit}
                          onValueChange={(val) =>
                            updateFloor(floor.id, { unit: val })
                          }
                        >
                          <SelectTrigger className="w-[80px]">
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
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeFloor(floor.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X size={16} />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      onClick={addFloor}
                      className="w-full"
                    >
                      <Plus size={16} className="mr-2" /> Add Floor
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="modeBuiltUp"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-1"
                  >
                    <Label htmlFor="farInput">
                      Desired Floor Area Ratio (FAR)
                    </Label>
                    <Input
                      id="farInput"
                      type="text"
                      value={farInput}
                      onChange={(e) =>
                        setFarInput(sanitizeInput(e.target.value))
                      }
                      placeholder="1.5"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* --- Right Column: Results (Sticky) --- */}
          {/* --- FIX: Font sizes unified --- */}
          <div className="lg:sticky top-28">
            <div className="bg-indigo-50 p-6 rounded-lg space-y-4 shadow-md border border-indigo-100">
              <h3 className="text-xl font-semibold text-indigo-800">Results</h3>
              {calculation.error ? (
                <p className="text-red-600 text-sm">{calculation.error}</p>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between text-base">
                    <span className="text-gray-600">Plot Area</span>
                    <span className="font-medium text-gray-800">
                      {formatNumber(plotAreaSqM)} m²
                    </span>
                  </div>
                  {mode === "calculateFAR" ? (
                    <>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-600">
                          Total Built-up Area
                        </span>
                        <span className="font-medium text-gray-800">
                          {formatNumber(calculation.totalBuiltUpAreaSqM)} m²
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline font-bold text-3xl text-indigo-700 mt-4">
                        <span>FAR</span>
                        <span>{calculation.far.toFixed(3)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-600">Desired FAR</span>
                        <span className="font-medium text-gray-800">
                          {parseFloat(farInput) || 0}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline font-bold text-3xl text-indigo-700 mt-4">
                        <span>Max. Built-up Area</span>
                        <span>
                          {formatNumber(calculation.permissibleBuiltUpAreaSqM)}{" "}
                          m²
                        </span>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalFARCalculator;
