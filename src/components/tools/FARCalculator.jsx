"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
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

// --- DATA & CONFIGURATION ---
const units = [
  { value: "sqm", label: "m²", factor: 1 },
  { value: "sqft", label: "ft²", factor: 0.092903 },
];
const unitMap = new Map(units.map((u) => [u.value, u.factor]));
const floorColors = [
  "bg-sky-500",
  "bg-teal-500",
  "bg-emerald-500",
  "bg-lime-500",
  "bg-amber-500",
  "bg-orange-500",
  "bg-red-500",
  "bg-fuchsia-500",
];

// --- HELPER FUNCTIONS ---
const convertToSqM = (value, unit) =>
  (parseFloat(value) || 0) * (unitMap.get(unit) || 1);
const formatNumber = (num) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(num);
const sanitizeInput = (value) => value.replace(/[^0-9.]/g, "");

// --- NEW 3D VISUALIZATION COMPONENTS ---
const FloorBlock = ({ index, dimension, color }) => {
  const height = 20;
  const yOffset = -(index * (height + 4)); // Add a 4px gap between floors

  const faceStyle = `absolute border border-black/10 flex items-center justify-center ${color}`;

  return (
    <motion.div
      className="absolute w-full h-full"
      style={{ transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, z: -100, y: 50 }}
      animate={{ opacity: 1, z: 0, y: yOffset }}
      exit={{ opacity: 0, z: 100, y: -50 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      layout
    >
      {/* Top face */}
      <div
        className={faceStyle}
        style={{
          width: dimension,
          height: dimension,
          transform: `translate(-50%, -50%) rotateX(90deg) translateZ(${
            height / 2
          }px)`,
        }}
      />
      {/* Bottom face */}
      <div
        className={faceStyle}
        style={{
          width: dimension,
          height: dimension,
          transform: `translate(-50%, -50%) rotateX(-90deg) translateZ(${
            height / 2
          }px)`,
        }}
      />
      {/* Front */}
      <div
        className={faceStyle}
        style={{
          width: dimension,
          height,
          transform: `translate(-50%, -50%) translateZ(${dimension / 2}px)`,
        }}
      />
      {/* Back */}
      <div
        className={faceStyle}
        style={{
          width: dimension,
          height,
          transform: `translate(-50%, -50%) rotateY(180deg) translateZ(${
            dimension / 2
          }px)`,
        }}
      />
      {/* Right */}
      <div
        className={faceStyle}
        style={{
          width: dimension,
          height,
          transform: `translate(-50%, -50%) rotateY(90deg) translateZ(${
            dimension / 2
          }px)`,
        }}
      />
      {/* Left */}
      <div
        className={faceStyle}
        style={{
          width: dimension,
          height,
          transform: `translate(-50%, -50%) rotateY(-90deg) translateZ(${
            dimension / 2
          }px)`,
        }}
      />
    </motion.div>
  );
};

const BuildingVisualizer = ({ plotAreaSqM, floorsSqM }) => {
  const maxDimension = useMemo(() => {
    const plotDim = Math.sqrt(plotAreaSqM);
    const maxFloorDim = Math.max(...floorsSqM.map((f) => Math.sqrt(f.area)), 0);
    return Math.max(plotDim, maxFloorDim, 1);
  }, [plotAreaSqM, floorsSqM]);

  const scaleFactor = 150 / maxDimension;

  const plotDimension =
    plotAreaSqM > 0 ? Math.sqrt(plotAreaSqM) * scaleFactor : 0;

  const rotateX = useMotionValue(-25);
  const rotateY = useMotionValue(35);

  const [isDragging, setIsDragging] = useState(false);
  const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setLastPosition({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastPosition.x;
    const deltaY = e.clientY - lastPosition.y;

    rotateY.set(rotateY.get() + deltaX * 0.5);
    rotateX.set(rotateX.get() - deltaY * 0.5);

    setLastPosition({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);

  return (
    <div
      className="w-full h-80 lg:h-full flex items-center justify-center bg-slate-100 rounded-2xl p-4 perspective-[1200px] cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          width: plotDimension,
          height: plotDimension,
          rotateX: rotateX,
          rotateY: rotateY,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* Plot Base */}
        <div
          className="absolute bg-slate-300/70 border border-slate-400"
          style={{
            width: "100%",
            height: "100%",
            transform: `translate(-50%, -50%) rotateX(90deg) translateZ(-10px)`,
          }}
        />

        {/* Floors */}
        <div
          className="absolute w-full h-full top-1/2 left-1/2"
          style={{ transformStyle: "preserve-3d" }}
        >
          <AnimatePresence>
            {floorsSqM.map((floor, index) => (
              <FloorBlock
                key={floor.id}
                index={index}
                dimension={Math.sqrt(floor.area) * scaleFactor}
                color={floorColors[index % floorColors.length]}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// --- MAIN CALCULATOR COMPONENT ---
const ProfessionalFARCalculator = () => {
  const [mode, setMode] = useState("calculateFAR");
  const [plotInput, setPlotInput] = useState({ area: "1000", unit: "sqm" });
  const [floors, setFloors] = useState([
    { id: Date.now(), area: "800", unit: "sqm" },
  ]);
  const [farInput, setFarInput] = useState("1.5");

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
    setFloors(floors.map((f) => (f.id === id ? { ...f, ...newValues } : f)));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 pt-24 md:pt-32 pb-16">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-gray-800">
            Advanced FAR Calculator
          </h1>
          <p className="text-gray-500 mt-2">
            An interactive tool for Floor Area Ratio analysis and 3D
            visualization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left: Inputs & Results */}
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
                    onChange={(e) =>
                      setPlotInput({
                        ...plotInput,
                        area: sanitizeInput(e.target.value),
                      })
                    }
                    placeholder="1000"
                  />
                </div>
                <Select
                  value={plotInput.unit}
                  onValueChange={(val) =>
                    setPlotInput({ ...plotInput, unit: val })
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

            {/* Results Display */}
            <div className="bg-indigo-50 p-4 rounded-lg space-y-2">
              <h3 className="font-semibold text-indigo-800">Results</h3>
              {calculation.error ? (
                <p className="text-red-600 text-sm">{calculation.error}</p>
              ) : (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Plot Area</span>
                    <span>{formatNumber(plotAreaSqM)} m²</span>
                  </div>
                  {mode === "calculateFAR" ? (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          Total Built-up Area
                        </span>
                        <span>
                          {formatNumber(calculation.totalBuiltUpAreaSqM)} m²
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline font-bold text-lg text-indigo-700">
                        <span>FAR</span>
                        <span>{calculation.far.toFixed(3)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Desired FAR</span>
                        <span>{parseFloat(farInput) || 0}</span>
                      </div>
                      <div className="flex justify-between items-baseline font-bold text-lg text-indigo-700">
                        <span>Max. Built-up Area</span>
                        <span>
                          {formatNumber(calculation.permissibleBuiltUpAreaSqM)}{" "}
                          m²
                        </span>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Right: Visualization */}
          <div className="w-full lg:h-[600px] h-80 sticky top-24">
            <BuildingVisualizer
              plotAreaSqM={plotAreaSqM}
              floorsSqM={calculation.floorsSqM || []}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalFARCalculator;
