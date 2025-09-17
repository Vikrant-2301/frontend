"use client";

import { useState } from "react";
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
import { Slider } from "@/components/ui/slider";
import {
  Share2,
  RotateCw,
  Copy,
  Wallet,
  Sparkles,
  Coffee,
  Frown,
} from "lucide-react";
import html2canvas from "html2canvas";
import { funnySalaryOutcomes } from "@/data/fortunes"; // <-- IMPORT THE NEW DATA FILE

// Funny messages for the loading state
const calculatingMessages = [
  "Consulting the architectural spirits...",
  "Analyzing coffee-to-CAD-file ratio...",
  "Calculating existential dread factor...",
  "Measuring blueprints with a piece of string...",
  "Asking the Magic 8-Ball...",
];

// The main component
const SalaryCalculator = () => {
  const [step, setStep] = useState("welcome"); // welcome, form, calculating, result
  const [form, setForm] = useState({
    location: "",
    experience: "0",
    degree: "",
    firmType: "",
    allNighters: [5],
  });
  const [result, setResult] = useState(null);
  const [calculatingText, setCalculatingText] = useState(
    calculatingMessages[0]
  );

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setStep("calculating");

    // Simulate a funny calculation process
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < calculatingMessages.length) {
        setCalculatingText(calculatingMessages[i]);
      } else {
        clearInterval(interval);
        const randomIndex = Math.floor(
          Math.random() * funnySalaryOutcomes.length
        );
        setResult({
          inputs: { ...form },
          outcome: funnySalaryOutcomes[randomIndex],
        });
        setStep("result");
      }
    }, 800);
  };

  const handleTryAgain = () => {
    const randomIndex = Math.floor(Math.random() * funnySalaryOutcomes.length);
    setResult((prev) => ({
      ...prev,
      outcome: funnySalaryOutcomes[randomIndex],
    }));
  };

  const handleShare = () => {
    const resultCard = document.getElementById("result-card");
    if (resultCard) {
      html2canvas(resultCard, { backgroundColor: null, scale: 2 }).then(
        (canvas) => {
          canvas.toBlob((blob) => {
            if (
              navigator.canShare &&
              navigator.canShare({
                files: [new File([blob], "salary.png", { type: "image/png" })],
              })
            ) {
              navigator.share({
                files: [new File([blob], "salary.png", { type: "image/png" })],
                title: "My Funny Architect Salary Prediction!",
                text: "Check out my hilarious (and totally not real) salary prediction from DiscoverArch! 😂",
              });
            } else {
              const url = canvas.toDataURL("image/png");
              const a = document.createElement("a");
              a.href = url;
              a.download = "my-architect-salary.png";
              a.click();
            }
          });
        }
      );
    }
  };

  const handleCopyToClipboard = () => {
    const resultCard = document.getElementById("result-card");
    if (resultCard) {
      html2canvas(resultCard, { backgroundColor: "#ffffff", scale: 2 }).then(
        (canvas) => {
          canvas.toBlob((blob) => {
            navigator.clipboard
              .write([new ClipboardItem({ "image/png": blob })])
              .then(() => alert("Result card copied to clipboard!"))
              .catch((err) =>
                alert(
                  "Failed to copy. Your browser may not support this feature."
                )
              );
          });
        }
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-24 md:pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 h-full w-full bg-slate-50 bg-[radial-gradient(#e2e8f0,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
      <div className="w-full max-w-lg mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center"
            >
              <Wallet className="mx-auto h-16 w-16 text-indigo-500 mb-4" />
              <h1 className="text-4xl font-bold text-gray-800">
                The Architect's Fortune Teller
              </h1>
              <p className="text-gray-600 mt-4 mb-8">
                Ready to uncover your financial destiny? (Disclaimer: We are not
                liable for any resulting existential crises.)
              </p>
              <Button
                onClick={() => setStep("form")}
                size="lg"
                className="text-lg py-7 px-8"
              >
                Let's Begin <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          )}

          {step === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200"
            >
              <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                Tell Us About Yourself
              </h1>
              <form onSubmit={handleCalculate} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={form.location}
                      onChange={(e) => handleChange("location", e.target.value)}
                      placeholder="e.g., Mumbai, India"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      min="0"
                      max="50"
                      value={form.experience}
                      onChange={(e) =>
                        handleChange("experience", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label>Highest Degree</Label>
                    <Select
                      onValueChange={(value) => handleChange("degree", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select degree" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Diploma">Diploma</SelectItem>
                        <SelectItem value="B.Arch">B.Arch</SelectItem>
                        <SelectItem value="M.Arch">M.Arch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Type of Firm</Label>
                    <Select
                      onValueChange={(value) => handleChange("firmType", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select firm type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Small Startup">
                          Small Startup
                        </SelectItem>
                        <SelectItem value="Big Corporate">
                          Big Corporate
                        </SelectItem>
                        <SelectItem value="Government">Government</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>All-Nighters Last Month: {form.allNighters[0]}</Label>
                  <Slider
                    value={form.allNighters}
                    onValueChange={(value) =>
                      handleChange("allNighters", value)
                    }
                    max={30}
                    step={1}
                  />
                </div>
                <Button type="submit" className="w-full text-lg py-6">
                  Reveal My Fate
                </Button>
              </form>
            </motion.div>
          )}

          {step === "calculating" && (
            <motion.div
              key="calculating"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center text-gray-700"
            >
              <div className="flex justify-center items-center h-16 w-16 mx-auto mb-4 relative">
                <Coffee className="h-8 w-8 text-indigo-500 animate-pulse" />
                <Frown className="h-8 w-8 text-gray-400 absolute animate-ping opacity-50" />
              </div>
              <p className="font-semibold text-lg">{calculatingText}</p>
            </motion.div>
          )}

          {step === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div
                id="result-card"
                className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 w-full max-w-md text-center"
              >
                <p className="text-xs text-gray-500">
                  {result.inputs.location} | {result.inputs.experience} yrs |{" "}
                  {result.inputs.firmType}
                </p>
                <h2 className="text-xl font-bold text-gray-800 mt-4 mb-2">
                  Your Financial Forecast
                </h2>
                <div className="text-lg text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg p-4 font-medium min-h-[100px] flex items-center justify-center">
                  <p>"{result.outcome}"</p>
                </div>
                <p className="text-xs text-gray-400 mt-4">
                  *This is a joke. Your future is bright (probably).
                </p>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Button onClick={() => setStep("form")} variant="outline">
                  <RotateCw className="mr-2 h-4 w-4" />
                  Calculate Again
                </Button>
                <Button onClick={handleShare}>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Result
                </Button>
                <Button onClick={handleCopyToClipboard} variant="secondary">
                  <Copy className="mr-2 h-4 w-4" />
                  Copy
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SalaryCalculator;
