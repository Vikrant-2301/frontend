import React, { useState } from "react";
import { X, Search, Check } from "lucide-react";

export const SOFTWARE_LIBRARY = [
  {
    category: "Core Architecture & BIM",
    items: [
      { id: "revit", name: "Autodesk Revit", color: "bg-[#0696D7] text-white", iconText: "R" },
      { id: "archicad", name: "ArchiCAD", color: "bg-[#0F75BD] text-white", iconText: "A" },
      { id: "vectorworks", name: "Vectorworks", color: "bg-[#000000] text-white", iconText: "V" },
      { id: "microstation", name: "Bentley MicroStation", color: "bg-[#005B9F] text-white", iconText: "µ" },
      { id: "autocad", name: "Autodesk AutoCAD", color: "bg-[#E21F36] text-white", iconText: "A" },
      { id: "civil3d", name: "Autodesk Civil 3D", color: "bg-[#8A1657] text-white", iconText: "C" },
      { id: "bim360", name: "BIM 360", color: "bg-[#00A1E4] text-white", iconText: "B" },
      { id: "navisworks", name: "Navisworks", color: "bg-[#0F4B8E] text-white", iconText: "N" },
    ]
  },
  {
    category: "3D Modeling & Design",
    items: [
      { id: "sketchup", name: "SketchUp", color: "bg-[#E62429] text-white", iconText: "S" },
      { id: "rhino", name: "Rhino 3D", color: "bg-[#000000] text-white", iconText: "Rh" },
      { id: "blender", name: "Blender", color: "bg-[#EA7600] text-white", iconText: "B" },
      { id: "3dsmax", name: "3ds Max", color: "bg-[#18A2B8] text-white", iconText: "3" },
      { id: "maya", name: "Maya", color: "bg-[#258CA4] text-white", iconText: "M" },
      { id: "formz", name: "FormZ", color: "bg-[#E97E1C] text-white", iconText: "Z" },
    ]
  },
  {
    category: "Rendering & Visualization",
    items: [
      { id: "vray", name: "V-Ray", color: "bg-[#0B408B] text-white", iconText: "V" },
      { id: "lumion", name: "Lumion", color: "bg-[#20407A] text-white", iconText: "L" },
      { id: "enscape", name: "Enscape", color: "bg-[#EA5E20] text-white", iconText: "E" },
      { id: "twinmotion", name: "Twinmotion", color: "bg-[#000000] text-white", iconText: "T" },
      { id: "corona", name: "Corona Renderer", color: "bg-[#EB4A22] text-white", iconText: "C" },
      { id: "d5", name: "D5 Render", color: "bg-[#7934F3] text-white", iconText: "D" },
      { id: "unreal", name: "Unreal Engine", color: "bg-[#000000] text-white", iconText: "U" },
    ]
  },
  {
    category: "Parametric / Computational Design",
    items: [
      { id: "grasshopper", name: "Grasshopper", color: "bg-[#2F936E] text-white", iconText: "GH" },
      { id: "dynamo", name: "Dynamo", color: "bg-[#175CBA] text-white", iconText: "D" },
      { id: "houdini", name: "Houdini", color: "bg-[#F79320] text-white", iconText: "H" },
    ]
  },
  {
    category: "Graphics & Presentation",
    items: [
      { id: "photoshop", name: "Adobe Photoshop", color: "bg-[#001E36] text-[#31A8FF]", iconText: "Ps" },
      { id: "illustrator", name: "Adobe Illustrator", color: "bg-[#330000] text-[#FF9A00]", iconText: "Ai" },
      { id: "indesign", name: "Adobe InDesign", color: "bg-[#49021F] text-[#FF3366]", iconText: "Id" },
      { id: "canva", name: "Canva", color: "bg-[#00C4CC] text-white", iconText: "C" },
      { id: "figma", name: "Figma", color: "bg-[#000000] text-white", iconText: "F" },
    ]
  }
];

export default function SoftwarePicker({ onAdd, onClose, selectedSoftwareNames }) {
  const [search, setSearch] = useState("");

  const filteredLibrary = SOFTWARE_LIBRARY.map(cat => ({
    ...cat,
    items: cat.items.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Add Software</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              autoFocus
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for software..." 
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/10 transition-all text-sm"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {filteredLibrary.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500 mb-4">No software found matching "{search}"</p>
              <button 
                onClick={() => { onAdd(search); onClose(); }}
                className="px-5 py-2.5 bg-violet-50 text-violet-600 font-semibold rounded-xl hover:bg-violet-100 transition-colors"
              >
                Add "{search}" as custom software
              </button>
            </div>
          ) : (
            filteredLibrary.map((category, idx) => (
              <div key={idx}>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">{category.category}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {category.items.map(item => {
                    const isSelected = selectedSoftwareNames.includes(item.name);
                    return (
                      <button 
                        key={item.id}
                        disabled={isSelected}
                        onClick={() => { onAdd(item.name); onClose(); }}
                        className={`group relative flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${
                          isSelected 
                            ? "border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed" 
                            : "border-gray-100 bg-white hover:border-violet-300 hover:shadow-lg hover:-translate-y-1"
                        }`}
                      >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold mb-3 shadow-sm ${item.color}`}>
                          {item.iconText}
                        </div>
                        <span className="text-sm font-semibold text-gray-800 text-center leading-tight">
                          {item.name}
                        </span>
                        
                        {isSelected && (
                          <div className="absolute top-2 right-2 bg-emerald-500 text-white rounded-full p-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
