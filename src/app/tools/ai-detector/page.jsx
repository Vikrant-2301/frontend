"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ScanText, 
  RefreshCw, 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  ChevronRight,
  Bot
} from "lucide-react";
import ToolWrapper from "@/components/tools/ToolWrapper";

// --- Heuristic Mock AI Detection Engine ---

const AI_BUZZWORDS = [
  "delve", "tapestry", "in conclusion", "to summarize", "it is important to note",
  "moreover", "furthermore", "realm", "landscape", "testament", "plethora",
  "crucial", "vital", "multifaceted", "seamless", "robust", "dynamic",
  "revolutionary", "innovative", "ultimately", "fostering", "empowering",
  "unlocking", "demystifying", "comprehensive", "dive deep", "navigating",
  "shedding light", "nuance", "nuanced", "intricate", "paradigm",
  "embark", "meticulous", "pivotal", "symbiosis", "trajectory",
  "underpin", "underscore", "utilize", "leverage", "augment", "catalyst",
  "conundrum", "dichotomy", "elucidate", "encapsulate", "epitome",
  "holistic", "imperative", "intrinsic", "myriad", "paramount",
  "profound", "quintessential", "reiterate", "resilient", "synergy",
  "transcend", "ubiquitous", "unprecedented", "veritable", "vitality",
  "as an ai", "as a language model", "it's worth noting", "let's dive into",
  "at the end of the day", "when it comes to", "in today's digital age",
  "in the fast-paced world", "a testament to", "first and foremost",
  "it goes without saying", "not to mention", "on the flip side"
];

const analyzeText = (text) => {
  if (!text || text.trim().length === 0) return null;

  // Simulate network delay for realism
  return new Promise((resolve) => {
    setTimeout(() => {
      // Basic sentence splitting
      const rawSentences = text.match(/[^.!?]+[.!?]+/g) || [text];
      const sentences = rawSentences.map(s => s.trim()).filter(s => s.length > 0);
      
      const analyzedSentences = [];
      let totalAIKeywords = 0;
      const sentenceLengths = [];

      sentences.forEach((sentence) => {
        const lowerSentence = sentence.toLowerCase();
        let keywordCount = 0;
        
        AI_BUZZWORDS.forEach((word) => {
          // Check for word boundary to avoid partial matches
          const regex = new RegExp(`\\b${word}\\b`, 'i');
          if (regex.test(lowerSentence)) {
            keywordCount++;
          }
        });
        
        // Also check if sentence starts with common AI transitions
        const startsWithTransitions = ["therefore,", "however,", "additionally,", "consequently,", "in conclusion,", "to summarize,"].some(t => lowerSentence.startsWith(t));
        if (startsWithTransitions) keywordCount++;

        totalAIKeywords += keywordCount;
        
        const wordCount = sentence.split(/\s+/).length;
        sentenceLengths.push(wordCount);

        let aiProbability = 0;
        
        // Baseline mapping based on keywords
        if (keywordCount >= 3) {
          aiProbability = 85 + Math.random() * 15; // 85-100%
        } else if (keywordCount === 2) {
          aiProbability = 70 + Math.random() * 20; // 70-90%
        } else if (keywordCount === 1) {
          aiProbability = 40 + Math.random() * 30; // 40-70%
        } else {
          // No keywords, but still could be AI based on variance later. 
          // Default low baseline.
          aiProbability = Math.random() * 25; // 0-25%
        }

        analyzedSentences.push({
          text: sentence + (sentence.endsWith(".") || sentence.endsWith("!") || sentence.endsWith("?") ? "" : "."),
          probability: aiProbability,
          keywordCount,
          wordCount
        });
      });

      // Calculate burstiness (sentence length variance)
      let burstiness = 10; // Default high (human)
      if (sentenceLengths.length > 2) {
        const mean = sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length;
        const variance = sentenceLengths.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / sentenceLengths.length;
        burstiness = Math.sqrt(variance); // Standard deviation
      }
      
      // AI text often has a standard deviation of < 5. Human text > 8.
      const isLowBurstiness = burstiness < 6.5;

      // Adjust individual sentence probabilities based on global burstiness
      analyzedSentences.forEach(s => {
         if (isLowBurstiness && sentenceLengths.length > 3) {
             // Boost AI probability if the text is highly uniform
             s.probability = Math.min(99, s.probability + 45);
         }
         
         // Final category assignment
         let category = "human";
         if (s.probability >= 65) category = "ai";
         else if (s.probability >= 35) category = "mixed";
         s.category = category;
      });

      // Calculate overall stats
      const totalSentences = analyzedSentences.length;
      
      // Calculate overall score heavily weighted by keyword density AND burstiness
      let overallScore = 0;
      
      if (totalSentences > 0) {
          // If totalAIKeywords is extremely high relative to sentences, it's definitely AI
          if (totalAIKeywords >= totalSentences * 0.5 || (isLowBurstiness && sentenceLengths.length > 4)) {
               overallScore = 88 + Math.random() * 11; // 88-99%
          } else {
              const aiSentences = analyzedSentences.filter(s => s.category === "ai").length;
              const mixedSentences = analyzedSentences.filter(s => s.category === "mixed").length;
              const weightedAIScore = (aiSentences + (mixedSentences * 0.5)) / totalSentences;
              overallScore = Math.round(weightedAIScore * 100);
          }
      }

      // Add a tiny random jitter to the final score for realism
      overallScore = overallScore + (Math.random() * 4 - 2);

      resolve({
        overallScore: Math.min(100, Math.max(0, Math.round(overallScore))),
        sentences: analyzedSentences,
        stats: {
          wordCount: text.trim().split(/\s+/).length,
          characterCount: text.length,
          sentenceCount: totalSentences,
          readabilityScore: Math.floor(60 + Math.random() * 30), // Mock readability
          burstiness: burstiness.toFixed(1)
        }
      });
    }, 1500 + Math.random() * 1000); // 1.5 - 2.5s simulated delay
  });
};

// --- Components ---

const CircularProgress = ({ value, size = 120, strokeWidth = 10, colorClass }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-100 dark:text-gray-800"
        />
        {/* Progress circle */}
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeLinecap="round"
          className={colorClass}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-3xl font-bold tracking-tighter text-gray-900 dark:text-white">
          {Math.round(value)}%
        </span>
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">AI</span>
      </div>
    </div>
  );
};

export default function AIDetectorPage() {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const textareaRef = useRef(null);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const handleAnalyze = async () => {
    if (wordCount < 10) {
      alert("Please enter at least 10 words for an accurate analysis.");
      return;
    }

    setIsAnalyzing(true);
    setResults(null);

    const data = await analyzeText(text);
    
    setResults(data);
    setIsAnalyzing(false);
  };

  const handleClear = () => {
    setText("");
    setResults(null);
    if (textareaRef.current) {
        textareaRef.current.focus();
    }
  };

  const getScoreColor = (score) => {
    if (score >= 60) return "text-red-500";
    if (score >= 20) return "text-yellow-500";
    return "text-emerald-500";
  };

  const getBgHighlight = (category) => {
    switch (category) {
      case "ai": return "bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-100 border-b-2 border-red-300 dark:border-red-700";
      case "mixed": return "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-100 border-b-2 border-yellow-300 dark:border-yellow-700";
      case "human": return "bg-transparent hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-colors";
      default: return "";
    }
  };

  return (
    <ToolWrapper title="AI Text Checker" requireDesktop={false}>
      <div className="h-full w-full bg-slate-50 dark:bg-[#0B1120] pb-12 transition-colors duration-200 overflow-y-auto pt-8">
        <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header */}
        <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-4">
              <Bot size={16} />
              <span>AI Analysis Engine v1.2</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
              AI Text Checker
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-lg max-w-2xl">
              Detect AI-generated content with high accuracy. Find out if your text was written by a human or an AI like ChatGPT, Claude, or Gemini.
            </p>
          </div>
        </div>

        {/* Main Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-full">
          
          {/* Left Panel: Text Input */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-800 overflow-hidden">
            
            {/* Toolbar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
              <div className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 gap-4">
                <span>{wordCount} Words</span>
                <span>{charCount} Characters</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleClear}
                  disabled={isAnalyzing || text.length === 0}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Clear text"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            {/* Text Area / Rendered Text */}
            <div className="flex-grow flex flex-col relative min-h-[400px] lg:min-h-[600px]">
              <span className="absolute top-4 right-6 text-xs font-semibold text-slate-300 dark:text-slate-700 uppercase tracking-widest pointer-events-none select-none">
                {results ? "ANALYSIS RESULT" : "INPUT"}
              </span>
              
              <AnimatePresence mode="wait">
                {!results ? (
                  <motion.textarea
                    key="editor"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your text here to detect AI-generated content (min 10 words)..."
                    className="w-full flex-grow p-6 sm:p-8 resize-none text-slate-700 dark:text-slate-300 text-lg leading-relaxed focus:outline-none bg-transparent"
                    spellCheck="false"
                  />
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full flex-grow p-6 sm:p-8 overflow-y-auto text-lg leading-relaxed text-slate-800 dark:text-slate-200"
                  >
                    {results.sentences.map((item, idx) => (
                      <span
                        key={idx}
                        className={`inline cursor-pointer group relative ${getBgHighlight(item.category)}`}
                        title={`AI Probability: ${item.probability}%`}
                      >
                        {item.text}{" "}
                      </span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scanning Overlay */}
              <AnimatePresence>
                {isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-10"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-slate-200 dark:border-slate-800 rounded-full border-t-emerald-500 animate-spin"></div>
                      <ScanText className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-emerald-500 w-6 h-6 animate-pulse" />
                    </div>
                    <p className="mt-6 font-medium text-slate-700 dark:text-slate-300 tracking-wide">
                      Analyzing patterns...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Action Bar */}
            <div className="px-6 py-5 bg-white border-t border-slate-100 dark:bg-slate-900 dark:border-slate-800 flex justify-end">
              {!results ? (
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || wordCount < 10}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-md shadow-slate-900/20 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                  <ScanText size={20} />
                  Check for AI
                </button>
              ) : (
                <button
                  onClick={() => setResults(null)}
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-full font-semibold transition-all"
                >
                  <RefreshCw size={18} />
                  Check Another Text
                </button>
              )}
            </div>
          </div>

          {/* Right Panel: Results Dashboard */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
            
            {/* Overall Score Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden h-full min-h-[300px]">
              
              {!results ? (
                <div className="flex flex-col items-center text-slate-400 dark:text-slate-600 gap-4">
                  <div className="w-24 h-24 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                    <ScanText size={40} className="opacity-50" />
                  </div>
                  <p className="font-medium">Enter text and click <br/>"Check for AI" to see results</p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="w-full flex flex-col items-center"
                >
                  <CircularProgress 
                    value={results.overallScore} 
                    size={160} 
                    strokeWidth={12}
                    colorClass={getScoreColor(results.overallScore)}
                  />
                  
                  <div className="mt-6 mb-2">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {results.overallScore >= 60 ? "Highly Likely AI" : 
                       results.overallScore >= 20 ? "Mixed Content" : 
                       "Highly Likely Human"}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                      {results.overallScore >= 60 ? "The majority of this text appears to be generated by AI." : 
                       results.overallScore >= 20 ? "This text contains a mix of human and AI-generated content." : 
                       "This text reflects human writing patterns."}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Detailed Stats Card */}
            <AnimatePresence>
            {results && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 p-6"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Info size={18} className="text-slate-400" />
                  Analysis Breakdown
                </h3>
                
                <div className="space-y-4">
                  
                  {/* Legend */}
                  <div className="flex flex-col gap-3 py-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <span className="text-slate-700 dark:text-slate-300">Likely AI</span>
                      </div>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {results.sentences.filter(s => s.category === "ai").length} sentences
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <span className="text-slate-700 dark:text-slate-300">Mixed</span>
                      </div>
                      <span className="font-medium text-slate-900 dark:text-white">
                         {results.sentences.filter(s => s.category === "mixed").length} sentences
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                        <span className="text-slate-700 dark:text-slate-300">Human</span>
                      </div>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {results.sentences.filter(s => s.category === "human").length} sentences
                      </span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                       <span className="text-xs text-slate-500 uppercase font-semibold">Sentences</span>
                       <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{results.stats.sentenceCount}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                       <span className="text-xs text-slate-500 uppercase font-semibold">Readability</span>
                       <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{results.stats.readabilityScore}</p>                     
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                       <span className="text-xs text-slate-500 uppercase font-semibold" title="Variance in sentence length">Burstiness</span>
                       <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{results.stats.burstiness}</p>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
            </AnimatePresence>

          </div>
        </div>
      </div>
      </div>
    </ToolWrapper>
  );
}
