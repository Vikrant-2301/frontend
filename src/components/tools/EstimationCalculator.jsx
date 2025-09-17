"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Plus, Trash2, Download, FileSpreadsheet, HardHat } from "lucide-react";
import { calculateQuantities } from "@/lib/estimation-helpers";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

// --- SVG Preview Component ---
const PlanPreview = ({ data }) => {
  const { rooms, mainWallThickness, partitionWallThickness } = data;
  const totalLength =
    rooms.reduce((acc, room) => acc + room.length, 0) +
    partitionWallThickness * (rooms.length - 1);
  const maxWidth = Math.max(...rooms.map((r) => r.width));

  // Simple scaling factor for visualization
  const scale = 200 / (totalLength + mainWallThickness * 2);

  return (
    <div className="w-full h-full bg-slate-100 rounded-lg p-4 border border-slate-200 flex items-center justify-center">
      <svg
        viewBox={`-10 -10 ${
          totalLength * scale + 20 + mainWallThickness * scale * 2
        } ${maxWidth * scale + 20 + mainWallThickness * scale * 2}`}
        className="max-w-full max-h-full"
      >
        {/* Outer Walls */}
        <rect
          x="0"
          y="0"
          width={(totalLength + mainWallThickness * 2) * scale}
          height={(maxWidth + mainWallThickness * 2) * scale}
          fill="none"
          stroke="#64748b"
          strokeWidth="2"
        />

        {/* Rooms */}
        {(() => {
          let currentX = mainWallThickness * scale;
          return rooms.map((room, index) => {
            const roomRect = (
              <rect
                key={index}
                x={currentX}
                y={mainWallThickness * scale}
                width={room.length * scale}
                height={room.width * scale}
                fill="rgba(59, 130, 246, 0.1)"
                stroke="#3b82f6"
                strokeWidth="1"
              />
            );
            if (index < rooms.length - 1) {
              currentX += (room.length + partitionWallThickness) * scale;
            }
            return roomRect;
          });
        })()}
      </svg>
    </div>
  );
};

// --- Main Component ---
const ProfessionalEstimationCalculator = () => {
  const [data, setData] = useState({
    rooms: [
      { length: 4, width: 6 },
      { length: 6, width: 6 },
    ],
    mainWallThickness: 0.3,
    partitionWallThickness: 0.3,
    excavationWidth: 1.1,
    depthBelowGL: 1.0,
    plinthHeight: 0.8,
    footings: [
      { width: 0.8, height: 0.2 },
      { width: 0.7, height: 0.1 },
      { width: 0.6, height: 0.1 },
      { width: 0.5, height: 0.1 },
    ],
    superstructureHeight: 4.2,
    openings: [
      { type: "Doors", width: 1.2, height: 2.1, count: 2 },
      { type: "Windows", width: 1.0, height: 1.5, count: 4 },
    ],
  });
  const [results, setResults] = useState(null);

  const handleInputChange = (category, index, field, value) => {
    const newData = { ...data };
    newData[category][index][field] = value;
    setData(newData);
  };

  const handleSingleValueChange = (field, value) => {
    setData({ ...data, [field]: parseFloat(value) || 0 });
  };

  const handleCalculate = () => {
    const calculated = calculateQuantities(data);
    setResults(calculated);
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Building Estimation Quantities", 14, 16);
    doc.autoTable({
      head: [["Item No.", "Particulars", "Quantity", "Unit"]],
      body: results.map((row) => [
        row["Item No."],
        row.Particulars,
        row.Quantity,
        row.Unit,
      ]),
      startY: 25,
      headStyles: { fillColor: [22, 163, 74] },
    });
    doc.save("estimation_summary.pdf");
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(results);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Estimations");
    XLSX.writeFile(workbook, "EstimationSummary.xlsx");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 pt-24 md:pt-32 pb-16">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-green-100 rounded-2xl mb-4">
            <HardHat className="h-10 w-10 text-green-700" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            Building Estimation Calculator
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            A professional tool for calculating project quantities using the
            Long Wall-Short Wall method. All inputs update the live preview and
            results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Left: Inputs */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-1"
              className="w-full"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger>General Dimensions</AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div>
                    <Label>Main Wall Thickness (m)</Label>
                    <Input
                      type="number"
                      value={data.mainWallThickness}
                      onChange={(e) =>
                        handleSingleValueChange(
                          "mainWallThickness",
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label>Partition Wall Thickness (m)</Label>
                    <Input
                      type="number"
                      value={data.partitionWallThickness}
                      onChange={(e) =>
                        handleSingleValueChange(
                          "partitionWallThickness",
                          e.target.value
                        )
                      }
                    />
                  </div>
                  {data.rooms.map((room, index) => (
                    <div
                      key={index}
                      className="border p-3 rounded-lg space-y-2"
                    >
                      <Label>Room {index + 1} (L x W in meters)</Label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Length"
                          value={room.length}
                          onChange={(e) =>
                            handleInputChange(
                              "rooms",
                              index,
                              "length",
                              parseFloat(e.target.value) || 0
                            )
                          }
                        />
                        <Input
                          type="number"
                          placeholder="Width"
                          value={room.width}
                          onChange={(e) =>
                            handleInputChange(
                              "rooms",
                              index,
                              "width",
                              parseFloat(e.target.value) || 0
                            )
                          }
                        />
                      </div>
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Foundation & Plinth</AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <Label>Excavation Width (m)</Label>
                  <Input
                    type="number"
                    value={data.excavationWidth}
                    onChange={(e) =>
                      handleSingleValueChange("excavationWidth", e.target.value)
                    }
                  />
                  <Label>Depth Below Ground (m)</Label>
                  <Input
                    type="number"
                    value={data.depthBelowGL}
                    onChange={(e) =>
                      handleSingleValueChange("depthBelowGL", e.target.value)
                    }
                  />
                  <Label>Plinth Height Above Ground (m)</Label>
                  <Input
                    type="number"
                    value={data.plinthHeight}
                    onChange={(e) =>
                      handleSingleValueChange("plinthHeight", e.target.value)
                    }
                  />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Superstructure & Openings</AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <Label>Superstructure Height (m)</Label>
                  <Input
                    type="number"
                    value={data.superstructureHeight}
                    onChange={(e) =>
                      handleSingleValueChange(
                        "superstructureHeight",
                        e.target.value
                      )
                    }
                  />
                  <h3 className="font-semibold pt-2">Openings</h3>
                  {data.openings.map((op, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-4 gap-2 items-center"
                    >
                      <Input
                        placeholder="Type"
                        value={op.type}
                        onChange={(e) =>
                          handleInputChange(
                            "openings",
                            index,
                            "type",
                            e.target.value
                          )
                        }
                      />
                      <Input
                        type="number"
                        placeholder="W"
                        value={op.width}
                        onChange={(e) =>
                          handleInputChange(
                            "openings",
                            index,
                            "width",
                            parseFloat(e.target.value) || 0
                          )
                        }
                      />
                      <Input
                        type="number"
                        placeholder="H"
                        value={op.height}
                        onChange={(e) =>
                          handleInputChange(
                            "openings",
                            index,
                            "height",
                            parseFloat(e.target.value) || 0
                          )
                        }
                      />
                      <Input
                        type="number"
                        placeholder="Count"
                        value={op.count}
                        onChange={(e) =>
                          handleInputChange(
                            "openings",
                            index,
                            "count",
                            parseInt(e.target.value) || 0
                          )
                        }
                      />
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <Button
              onClick={handleCalculate}
              className="w-full mt-6 text-lg py-6"
            >
              Calculate
            </Button>
          </div>

          {/* Right: Preview & Results */}
          <div className="lg:col-span-3 space-y-8 sticky top-28">
            <div className="h-64 bg-white p-4 rounded-2xl shadow-lg border border-gray-200">
              <PlanPreview data={data} />
            </div>
            {results && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
              >
                <h2 className="text-xl font-bold mb-4">Results</h2>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-100 sticky top-0">
                      <tr>
                        {Object.keys(results[0]).map((key) => (
                          <th key={key} className="p-2 font-semibold">
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((row, i) => (
                        <tr key={i} className="border-b">
                          {Object.values(row).map((val, j) => (
                            <td key={j} className="p-2 whitespace-nowrap">
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex gap-4 mt-6">
                  <Button onClick={exportToPDF}>
                    <Download className="mr-2 h-4 w-4" /> PDF
                  </Button>
                  <Button onClick={exportToExcel} variant="outline">
                    <FileSpreadsheet className="mr-2 h-4 w-4" /> Excel
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalEstimationCalculator;
