"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Plus,
  Trash2,
  Download,
  Maximize,
  LayoutGrid,
  FileText,
  ZoomIn,
  ZoomOut,
  Move,
  Palette,
  MousePointer2,
  ArrowUpFromLine,
  ArrowRightFromLine,
  Minimize,
  Grid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// --- CONSTANTS ---
const VIEWS = {
  PLAN: "plan",
  FRONT: "front",
  BACK: "back",
  LEFT: "left",
  RIGHT: "right",
};

const SpacePlannerTool = () => {
  const [unit, setUnit] = useState("ft");
  const [scale, setScale] = useState(10);
  const [viewMode, setViewMode] = useState(VIEWS.PLAN);
  
  // Transform: k = scale, x/y = offset
  const [transform, setTransform] = useState({ x: 0, y: 0, k: 1 });
  const [canvasMode, setCanvasMode] = useState("select");

  // 3D DATA MODEL
  // x,y: Plan position (Top-Left origin)
  // z: Elevation (0 = Ground, Positive = Up)
  // height: Z-dimension (Ceiling Height)
  const [spaces, setSpaces] = useState([
    { id: "1", name: "Living Room", area: 250, width: 160, depth: 156.25, height: 100, x: 100, y: 100, z: 0, color: "#a5b4fc" },
    { id: "2", name: "Kitchen", area: 150, width: 120, depth: 125, height: 100, x: 300, y: 100, z: 0, color: "#fda4af" },
    { id: "3", name: "Bedroom", area: 180, width: 130, depth: 138.4, height: 100, x: 500, y: 100, z: 50, color: "#86efac" }, 
  ]);

  const [selectedSpace, setSelectedSpace] = useState(null);
  const [showGrid, setShowGrid] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const canvasRef = useRef(null);
  const contentRef = useRef(null);

  // --- LEGEND ---
  const legendItems = useMemo(() => {
       const map = new Map();
       spaces.forEach(s => {
           if (!map.has(s.color)) map.set(s.color, { color: s.color });
       });
       return Array.from(map.values());
  }, [spaces]);

  // --- ACTIONS ---

  const addSpace = () => {
    const newId = Date.now().toString();
    const defaultArea = unit === "ft" ? 100 : 10; 
    const defaultDim = Math.sqrt(defaultArea) * scale;
    
    // Center logic could be improved to find gap, but center screen is fine
    // We used fixed large canvas, so center of VIEWPORT.
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    // Logic: -transform.x puts us at 0 of canvas relative to viewport left
    // + width/2 puts us at center.
    const centerX = canvasRect ? (-transform.x + canvasRect.width/2)/transform.k : 50;
    const centerY = canvasRect ? (-transform.y + canvasRect.height/2)/transform.k : 50;

    const newSpace = {
      id: newId,
      name: "New Space",
      area: defaultArea,
      width: defaultDim,
      depth: defaultDim,
      height: unit === "ft" ? 100 : 30, 
      x: centerX,
      y: centerY,
      z: 0, 
      color: "#e2e8f0",
    };
    setSpaces([...spaces, newSpace]);
    setSelectedSpace(newSpace);
  };

  const updateSpace = (id, key, value) => {
    setSpaces((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        let updated = { ...s, [key]: value };
        
        if (["width", "depth"].includes(key)) {
            const area = (updated.width * updated.depth) / (scale * scale);
            updated.area = parseFloat(area.toFixed(2));
        }
        if (key === "area") {
            updated.depth = (Number(value) * scale * scale) / updated.width;
        }
        return updated;
      })
    );
    if(selectedSpace?.id === id) setSelectedSpace(prev => ({...prev, [key]: value})); 
  };

  const handleUpdateLayout = (id, changes) => {
      setSpaces(prev => prev.map(s => {
          if (s.id !== id) return s;
          const updated = { ...s, ...changes };
          const area = (updated.width * updated.depth) / (scale * scale);
          updated.area = parseFloat(area.toFixed(2));
          return updated;
      }));
  };
  
  // Selection Sync
  useEffect(() => {
      if(selectedSpace) {
          const fresh = spaces.find(s => s.id === selectedSpace.id);
          if (fresh && (fresh.x !== selectedSpace.x || fresh.y !== selectedSpace.y || fresh.z !== selectedSpace.z || fresh.width !== selectedSpace.width || fresh.depth !== selectedSpace.depth || fresh.height !== selectedSpace.height)) {
              setSelectedSpace(fresh);
          }
      }
  }, [spaces]);

    const handleExport = async (type = 'png') => {
        if (!contentRef.current) return;
        try {
            const toastId = toast.loading("Exporting...");
            const canvas = await html2canvas(contentRef.current, { 
                backgroundColor: "#ffffff",
                scale: 3, 
                useCORS: true,
                logging: false,
            });
            if (type === 'pdf') {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('l', 'mm', 'a4'); 
                const imgProps = pdf.getImageProperties(imgData);
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save(`space-plan-${viewMode}-${Date.now()}.pdf`);
            } else {
                const link = document.createElement('a');
                link.download = `space-plan-${viewMode}-${Date.now()}.png`;
                link.href = canvas.toDataURL();
                link.click();
            }
            toast.dismiss(toastId);
            toast.success("Export successful!");
        } catch (err) {
            console.error(err);
            toast.error("Export failed");
        }
    };

    const handleWheel = (e) => {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const delta = -e.deltaY * 0.001;
            const newScale = Math.min(Math.max(0.1, transform.k + delta), 5);
            setTransform(p => ({ ...p, k: newScale }));
        }
    };
    
    // Helper: Calculate bounding box of all spaces in a specific view
    const getBoundingBox = (mode) => {
        if (spaces.length === 0) return { cx: 0, cy: 0 };
        
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        
        spaces.forEach(s => {
            let x, y, w, h;
            switch(mode) {
                case VIEWS.PLAN:
                    x = s.x; y = s.y; w = s.width; h = s.depth;
                    break;
                case VIEWS.FRONT:
                case VIEWS.BACK: 
                    x = s.x; y = -(s.z + s.height); w = s.width; h = s.height;
                    break;
                case VIEWS.LEFT:
                case VIEWS.RIGHT:
                    x = s.y; y = -(s.z + s.height); w = s.depth; h = s.height;
                    break;
                default:
                    x = s.x; y = s.y; w = s.width; h = s.depth;
            }
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x + w);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y + h);
        });
        
        return { 
            cx: (minX + maxX) / 2, 
            cy: (minY + maxY) / 2 
        };
    };

    // Handle View Change - Auto Center
    const changeView = (mode) => {
        setViewMode(mode);
        // Defer to next tick to ensure state update if needed, mostly calc based on current spaces
        setTimeout(() => {
             const bounds = getBoundingBox(mode);
             const canvasRect = canvasRef.current?.getBoundingClientRect();
             if (canvasRect) {
                 const k = transform.k;
                 // Center the bounding box center (cx, cy) on the screen
                 // Screen Center = transform.x + (WorldPos * k)
                 // transform.x = ScreenCenter - (WorldPos * k)
                 setTransform({ 
                     x: (canvasRect.width / 2) - (bounds.cx * k), 
                     y: (canvasRect.height / 2) - (bounds.cy * k), 
                     k 
                 });
             }
        }, 0);
    };
    
    const resetView = () => {
         // Auto center current view
         changeView(viewMode);
    }

  return (
    <div className="flex h-full w-full gap-4 relative">
       {/* SIDEBAR PROPERTIES */}
       <div className="w-80 bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col h-full z-20">
          <div className="mb-6">
               <h2 className="font-bold text-xl flex items-center gap-2">
                   <LayoutGrid className="w-5 h-5 text-indigo-600"/> Space Planner
               </h2>
               <p className="text-xs text-slate-500">3D Space Analysis Tool</p>
          </div>
          
           <div className="flex-1 overflow-y-auto no-scrollbar space-y-6">
               {/* VIEW MODE TOGGLE */}
               <div className="space-y-2">
                   <Label className="text-xs font-semibold text-slate-500 uppercase">View Mode</Label>
                   <div className="grid grid-cols-3 gap-1">
                       <ViewBtn mode={VIEWS.PLAN} icon={Grid} label="Plan" active={viewMode} set={changeView}/>
                       <ViewBtn mode={VIEWS.FRONT} icon={ArrowUpFromLine} label="Front" active={viewMode} set={changeView}/>
                       <ViewBtn mode={VIEWS.BACK} icon={ArrowUpFromLine} label="Back" active={viewMode} set={changeView} rotate/>
                       <ViewBtn mode={VIEWS.LEFT} icon={ArrowRightFromLine} label="Left" active={viewMode} set={changeView} rotate/>
                       <ViewBtn mode={VIEWS.RIGHT} icon={ArrowRightFromLine} label="Right" active={viewMode} set={changeView}/>
                   </div>
               </div>

                {/* GLOBAL SETTINGS */}
               <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                   <div className="flex items-center justify-between">
                       <Label className="text-xs">Units</Label>
                       <div className="flex bg-slate-200 rounded p-0.5">
                           <button onClick={() => setUnit("ft")} className={`px-2 py-0.5 text-[10px] rounded transition-all ${unit === "ft" ? "bg-white shadow font-bold" : "text-slate-500"}`}>ft</button>
                           <button onClick={() => setUnit("m")} className={`px-2 py-0.5 text-[10px] rounded transition-all ${unit === "m" ? "bg-white shadow font-bold" : "text-slate-500"}`}>m</button>
                       </div>
                   </div>
                   <div className="flex items-center justify-between">
                       <Label className="text-xs">Grid Snap</Label>
                       <Switch checked={snapToGrid} onCheckedChange={setSnapToGrid} className="scale-75" />
                   </div>
                   <Button variant="outline" size="sm" className="w-full text-xs h-7" onClick={resetView}>
                       <Minimize className="w-3 h-3 mr-2"/> Reset View
                   </Button>
               </div>

               {/* SELECTED SPACE PROP */}
               {selectedSpace ? (
                   <div className="space-y-4 animate-in fade-in slide-in-from-left-4 border-t pt-4">
                       <div className="flex items-center justify-between">
                           <div className="flex items-center gap-2">
                               <div className="w-3 h-3 rounded-full" style={{backgroundColor: selectedSpace.color}}/>
                               <h3 className="font-semibold text-sm text-indigo-600">Selected Space</h3>
                           </div>
                           <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500" onClick={() => {
                               setSpaces(s => s.filter(i => i.id !== selectedSpace.id));
                               setSelectedSpace(null);
                           }}>
                               <Trash2 className="w-3 h-3"/>
                           </Button>
                       </div>
                       
                       <div className="space-y-2">
                           <Label className="text-xs">Name</Label>
                           <Input className="h-8" value={selectedSpace.name} onChange={(e) => updateSpace(selectedSpace.id, "name", e.target.value)} />
                       </div>
                       
                       <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2 rounded">
                           <div>
                               <Label className="text-[10px] text-slate-500">Length ({unit})</Label>
                               <Input className="h-6 text-xs" type="number" 
                                    value={(selectedSpace.width / scale).toFixed(1)} 
                                    onChange={(e) => updateSpace(selectedSpace.id, "width", parseFloat(e.target.value) * scale)} 
                               />
                           </div>
                           <div>
                               <Label className="text-[10px] text-slate-500">Depth ({unit})</Label>
                               <Input className="h-6 text-xs" type="number" 
                                    value={(selectedSpace.depth / scale).toFixed(1)} 
                                    onChange={(e) => updateSpace(selectedSpace.id, "depth", parseFloat(e.target.value) * scale)} 
                               />
                           </div>
                           <div>
                               <Label className="text-[10px] text-slate-500">Height ({unit})</Label>
                               <Input className="h-6 text-xs" type="number" 
                                    value={(selectedSpace.height / scale).toFixed(1)} 
                                    onChange={(e) => updateSpace(selectedSpace.id, "height", parseFloat(e.target.value) * scale)} 
                               />
                           </div>
                       </div>
                       
                       <div className="space-y-1">
                           <Label className="text-[10px] text-slate-500">Elevation (Z) ({unit})</Label>
                            <Input className="h-8" type="number" 
                                value={(selectedSpace.z / scale).toFixed(1)} 
                                onChange={(e) => updateSpace(selectedSpace.id, "z", parseFloat(e.target.value) * scale)} 
                            />
                       </div>

                       <div className="space-y-2">
                           <Label className="text-xs">Color</Label>
                           <div className="flex gap-2 items-center">
                                <Input 
                                    type="color" 
                                    value={selectedSpace.color}
                                    onChange={(e) => updateSpace(selectedSpace.id, "color", e.target.value)}
                                    className="w-10 h-8 p-1 rounded cursor-pointer"
                                />
                           </div>
                       </div>
                   </div>
               ) : (
                   <div className="py-8 text-center text-slate-400 text-xs italic border-t">Select a space to edit</div>
               )}
               
               {/* LEGEND */}
               <div className="border-t pt-4 border-slate-100">
                    <div className="flex flex-wrap gap-2">
                        {legendItems.map((item, i) => (
                            <div key={i} className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}/>
                            </div>
                        ))}
                    </div>
               </div>
           </div>
           
           <div className="pt-4 border-t border-slate-100 space-y-2">
                <Button className="w-full h-9 bg-indigo-600 hover:bg-indigo-700 text-xs" onClick={addSpace}>
                    <Plus className="w-3 h-3 mr-2"/> Add Space
                </Button>
                <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => handleExport('png')}>
                        <Download className="w-3 h-3 mr-2"/> PNG
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-xs text-red-600" onClick={() => handleExport('pdf')}>
                       <FileText className="w-3 h-3 mr-2"/> PDF
                    </Button>
                </div>
           </div>
       </div>

       {/* CANVAS AREA */}
       <div className="flex-1 flex flex-col h-full bg-slate-50 rounded-xl border border-slate-200 overflow-hidden relative shadow-inner">
            
            {/* TOOLBAR */}
            <div className="absolute top-4 left-4 z-30 flex gap-1 bg-white p-1 rounded-lg shadow border border-slate-100">
                <ToolbarBtn active={canvasMode === "select"} onClick={() => setCanvasMode("select")} icon={MousePointer2} />
                <ToolbarBtn active={canvasMode === "pan"} onClick={() => setCanvasMode("pan")} icon={Move} />
                 <div className="w-px bg-slate-100 mx-1"/>
                 <ToolbarBtn onClick={() => setTransform(t => ({...t, k: t.k * 1.2}))} icon={ZoomIn} />
                 <ToolbarBtn onClick={() => setTransform(t => ({...t, k: t.k / 1.2}))} icon={ZoomOut} />
            </div>

            {/* CANVAS */}
            <div 
                className={`flex-1 overflow-hidden relative ${canvasMode === 'pan' ? 'cursor-grab active:cursor-grabbing' : ''}`}
                ref={canvasRef}
                onWheel={handleWheel}
                onPointerDown={(e) => {
                    if (canvasMode !== 'pan') return;
                    const start = { x: e.clientX, y: e.clientY };
                    const orig = { ...transform };
                    const onMove = (me) => {
                        setTransform({
                            ...orig,
                            x: orig.x + (me.clientX - start.x),
                            y: orig.y + (me.clientY - start.y)
                        });
                    };
                    const onUp = () => {
                        window.removeEventListener('pointermove', onMove);
                        window.removeEventListener('pointerup', onUp);
                    };
                    window.addEventListener('pointermove', onMove);
                    window.addEventListener('pointerup', onUp);
                }}
            >
                {/* TRANSFORM CONTAINER */}
                <div 
                    ref={contentRef}
                    style={{ 
                        transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.k})`,
                        transformOrigin: "0 0",
                        width: '10000px', height: '10000px',
                    }}
                    className="relative"
                >
                     {/* GRID */}
                     {showGrid && (
                         <div 
                             className="absolute inset-0 pointer-events-none opacity-20"
                             style={{ 
                                 backgroundImage: `linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)`,
                                 backgroundSize: `${scale * 10}px ${scale * 10}px` 
                             }}
                         />
                     )}
                     
                     {/* GROUND LINE - FIX: 
                        We want Ground to be slightly visible relative to coords.
                        In Plan: No ground.
                        In Elevation: Y is -(z). 
                        If z=0, y=0.
                        So Ground line is at y=0.
                     */}
                     {viewMode !== VIEWS.PLAN && (
                         <div className="absolute left-0 right-0 h-1 bg-slate-800" style={{ top: 0 }} />
                     )}

                     {spaces.map(space => (
                        <InteractiveSpace3D 
                            key={space.id}
                            space={space}
                            scale={scale}
                            unit={unit}
                            viewMode={viewMode}
                            isSelected={selectedSpace?.id === space.id}
                            canvasMode={canvasMode}
                            onSelect={() => { if(canvasMode === 'select') setSelectedSpace(space); }}
                            onUpdate={handleUpdateLayout}
                            snapToGrid={snapToGrid}
                            gridSize={scale}
                            otherSpaces={spaces.filter(s => s.id !== space.id)}
                        />
                     ))}
                </div>
            </div>
            
            <div className="bg-white border-t p-2 flex justify-between items-center text-xs text-slate-500 font-mono">
                 <span>Coords: 3D ({Math.round(transform.k * 100)}%)</span>
                 <span className="uppercase font-bold">{viewMode} VIEW</span>
            </div>
       </div>
    </div>
  );
};

const InteractiveSpace3D = ({ space, scale, unit, viewMode, isSelected, canvasMode, onSelect, onUpdate, snapToGrid, gridSize, otherSpaces }) => {
    const boxRef = useRef(null);
    const isDragging = useRef(false);
    
    // --- VIEW MAPPING ---
    // Fix: Right/Left views were possibly weird.
    // Logic Reminder:
    // Canvas Top-Left is (0,0). Y increases down.
    // 
    // Plan:
    //   Left = x
    //   Top = y
    //   W = width
    //   H = depth
    //
    // Front:
    //   Left = x
    //   Top = -(z + height).  (Since +z is UP, and +CanvasY is DOWN)
    //   Ground (z=0) is at CanvasY=0. 
    //   Top of a box at z=0, height=100 is at y = -(0+100) = -100.
    //   This means "Up" is negative Y. Correct.
    //   W = width
    //   H = height
    //
    // Right (Side View from Right):
    //   We see Depth (y) along X-axis? 
    //   Right View usually means standing on RIGHT side looking Left?
    //   Or seeing the Right FACE?
    //   Let's assume "Side View".
    //   X-axis on canvas becomes World Y-axis (Depth).
    //   Y-axis on canvas becomes World Z-axis (Elev).
    //   Left = y
    //   Top = -(z + height)
    //   W = depth
    //   H = height
    
    const getViewCoords = (s) => {
        switch(viewMode) {
            case VIEWS.PLAN:
                return { x: s.x, y: s.y, w: s.width, h: s.depth };
            case VIEWS.FRONT:
                return { x: s.x, y: -(s.z + s.height), w: s.width, h: s.height };
            case VIEWS.BACK: 
                 // Back view mirrors X? Or just offsets? 
                 // Simple Back: Just like Front but maybe Depth order reversed. 
                 // For 2D rects, same coords essentially unless we flip axis.
                 return { x: s.x, y: -(s.z + s.height), w: s.width, h: s.height };
            case VIEWS.LEFT:
                 // Looking from Left. X is Depth.
                 return { x: s.y, y: -(s.z + s.height), w: s.depth, h: s.height };
            case VIEWS.RIGHT:
                 return { x: s.y, y: -(s.z + s.height), w: s.depth, h: s.height };
            default:
                return { x: s.x, y: s.y, w: s.width, h: s.depth };
        }
    };

    const coords = getViewCoords(space);

    useEffect(() => {
        if (!isDragging.current && boxRef.current) {
            boxRef.current.style.transform = `translate(${coords.x}px, ${coords.y}px)`;
            boxRef.current.style.width = `${coords.w}px`;
            boxRef.current.style.height = `${coords.h}px`;
        }
    }, [coords.x, coords.y, coords.w, coords.h]);

    // --- SNAP UTILS ---
    const getSnappedVal = (currRect) => {
        const threshold = 15;
        let snapX = null;
        let snapY = null;
        otherSpaces.forEach(os => {
            const osC = getViewCoords(os);
            if (Math.abs(currRect.x - osC.x) < threshold) snapX = osC.x;
            if (Math.abs(currRect.x - (osC.x + osC.w)) < threshold) snapX = osC.x + osC.w;
            if (Math.abs((currRect.x + currRect.w) - osC.x) < threshold) snapX = osC.x - currRect.w;
            if (Math.abs((currRect.x + currRect.w) - (osC.x + osC.w)) < threshold) snapX = osC.x + osC.w - currRect.w;

            if (Math.abs(currRect.y - osC.y) < threshold) snapY = osC.y;
            if (Math.abs(currRect.y - (osC.y + osC.h)) < threshold) snapY = osC.y + osC.h;
            if (Math.abs((currRect.y + currRect.h) - osC.y) < threshold) snapY = osC.y - currRect.h;
            if (Math.abs((currRect.y + currRect.h) - (osC.y + osC.h)) < threshold) snapY = osC.y + osC.h - currRect.h;
        });
        return { snapX, snapY };
    }

    // --- DRAG ---
    const handlePointerDown = (e) => {
        if (canvasMode !== 'select' || e.target.dataset.handle) return;
        e.stopPropagation();
        onSelect();
        isDragging.current = true;
        const box = boxRef.current;
        const startMouse = { x: e.clientX, y: e.clientY };
        const start2D = { ...coords };
        box.style.cursor = "grabbing";
        box.style.zIndex = 100;

        const onMove = (me) => {
            const matrix = new WebKitCSSMatrix(window.getComputedStyle(box.parentElement).transform);
            const k = matrix.a;
            let dx = (me.clientX - startMouse.x) / k;
            let dy = (me.clientY - startMouse.y) / k;
            let nx = start2D.x + dx;
            let ny = start2D.y + dy;
            
            if (snapToGrid) {
                 const { snapX, snapY } = getSnappedVal({ x: nx, y: ny, w: coords.w, h: coords.h });
                 if (snapX !== null) nx = snapX; else nx = Math.round(nx / gridSize) * gridSize;
                 if (snapY !== null) ny = snapY; else ny = Math.round(ny / gridSize) * gridSize;
            }
            box.style.transform = `translate(${nx}px, ${ny}px)`;
        };
        
        const onUp = (me) => {
            const matrix = new WebKitCSSMatrix(window.getComputedStyle(box.parentElement).transform);
            const k = matrix.a;
            let dx = (me.clientX - startMouse.x) / k;
            let dy = (me.clientY - startMouse.y) / k;
            let nx = start2D.x + dx;
            let ny = start2D.y + dy;
            
            if (snapToGrid) {
               const { snapX, snapY } = getSnappedVal({ x: nx, y: ny, w: coords.w, h: coords.h });
               if (snapX !== null) nx = snapX; else nx = Math.round(nx / gridSize) * gridSize;
               if (snapY !== null) ny = snapY; else ny = Math.round(ny / gridSize) * gridSize;
            }

            // MAP BACK TO 3D
            const deltaX = nx - start2D.x;
            const deltaY = ny - start2D.y;
            
            const updates = {};
            if (viewMode === VIEWS.PLAN) {
                updates.x = space.x + deltaX;
                updates.y = space.y + deltaY;
            } else if (viewMode === VIEWS.FRONT || viewMode === VIEWS.BACK) {
                updates.x = space.x + deltaX;
                // Y = -(z + h). DeltaY = -DeltaZ.
                updates.z = space.z - deltaY; 
            } else {
                // Side View: X-axis is Depth(y), Y-axis is Elev(z)
                updates.y = space.y + deltaX;
                updates.z = space.z - deltaY;
            }
            onUpdate(space.id, updates);
            
            isDragging.current = false;
            box.style.cursor = "grab";
            box.style.zIndex = isSelected ? 50 : 10;
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
    };

    // --- RESIZE ---
    const handleResizeStart = (e) => {
        e.stopPropagation();
        const box = boxRef.current;
        const startMouse = { x: e.clientX, y: e.clientY };
        const start2D = { ...coords };
        
        const onMove = (me) => {
            const matrix = new WebKitCSSMatrix(window.getComputedStyle(box.parentElement).transform);
            const k = matrix.a;
            const dx = (me.clientX - startMouse.x) / k;
            const dy = (me.clientY - startMouse.y) / k;
            let nw = Math.max(gridSize, start2D.w + dx);
            let nh = Math.max(gridSize, start2D.h + dy);
            if (snapToGrid) {
                 nw = Math.round(nw / gridSize) * gridSize;
                 nh = Math.round(nh / gridSize) * gridSize;
            }
            box.style.width = `${nw}px`;
            box.style.height = `${nh}px`;
        };
        
        const onUp = (me) => {
            const matrix = new WebKitCSSMatrix(window.getComputedStyle(box.parentElement).transform);
            const k = matrix.a;
            const dx = (me.clientX - startMouse.x) / k;
            const dy = (me.clientY - startMouse.y) / k;
            let nw = Math.max(gridSize, start2D.w + dx);
            let nh = Math.max(gridSize, start2D.h + dy);
            if (snapToGrid) {
                nw = Math.round(nw / gridSize) * gridSize;
                nh = Math.round(nh / gridSize) * gridSize;
            }
            
            const updates = {};
            if (viewMode === VIEWS.PLAN) {
                updates.width = nw;
                updates.depth = nh;
            } else if (viewMode === VIEWS.FRONT || viewMode === VIEWS.BACK) {
                updates.width = nw;
                updates.height = nh;
                // Growing Down (drag bottom right) means height increases.
                // Our Top-Left origin in canvas is Fixed.
                // Top-Left Y = -(z+h). 
                // If we drage Bottom-Right, Top-Left visual pos shouldn't change physically in dragging?
                // Wait. Default resize behavior grows element from Top-Left.
                // So Top-Left stays at (x,y).
                // Y = -(z_old + h_old) = -(z_new + h_new).
                // z_new + h_new = z_old + h_old = CONSTANT.
                // So z_new = (z_old + h_old) - h_new.
                // Growing height reduces elevation (digging down).
                updates.z = (space.z + space.height) - nh;
            } else {
                updates.depth = nw;
                updates.height = nh;
                updates.z = (space.z + space.height) - nh;
            }
            onUpdate(space.id, updates);
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
    }

    return (
        <div
            ref={boxRef}
            onPointerDown={handlePointerDown}
            className={`absolute flex flex-col items-center justify-center text-xs font-bold text-slate-700 shadow-sm select-none border transition-colors
                ${isSelected ? 'border-2 border-indigo-500 z-50' : 'border-slate-400 z-10'}
                ${canvasMode === 'select' ? 'cursor-grab' : ''}
            `}
            style={{
                backgroundColor: space.color,
                // Init styles
                transform: `translate(${coords.x}px, ${coords.y}px)`,
                width: coords.w, 
                height: coords.h
            }}
        >
            <div className={`pointer-events-none text-center p-1 w-full overflow-hidden ${coords.h < 20 ? 'opacity-0' : 'opacity-100'}`}>
                <div className="truncate text-slate-800">{space.name}</div>
                <div className="text-[10px] opacity-70 font-normal">
                    {viewMode === VIEWS.PLAN && <span>{space.area} {unit}²</span>}
                    {viewMode !== VIEWS.PLAN && <span>Elev: {space.z/scale}</span>}
                </div>
            </div>

            {isSelected && canvasMode === 'select' && (
                 <div
                    data-handle="resize"
                    onPointerDown={handleResizeStart}
                    className="absolute right-[-8px] bottom-[-8px] w-5 h-5 bg-white border border-slate-300 rounded-sm shadow flex items-center justify-center cursor-nwse-resize hover:bg-slate-50 z-50"
                 >
                    <Maximize className="w-3 h-3 text-indigo-600 pointer-events-none"/>
                 </div>
            )}
            
            <div className="absolute -top-4 w-full text-center text-[9px] text-slate-500 font-mono pointer-events-none">
                {(coords.w / scale).toFixed(1)}
            </div>
            <div className="absolute -left-8 top-0 h-full flex items-center pr-1 pointer-events-none">
                 <span className="text-[9px] text-slate-500 font-mono rotate-[-90deg]">
                     {(coords.h / scale).toFixed(1)}
                </span>
            </div>
        </div>
    );
};

const ViewBtn = ({ mode, icon: Icon, label, active, set, rotate }) => (
    <button onClick={() => set(mode)} className={`flex flex-col items-center justify-center p-2 rounded border transition-all ${active === mode ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100"}`}><Icon className={`w-4 h-4 mb-1 ${rotate ? "rotate-180" : ""}`}/><span className="text-[10px] uppercase font-bold">{label}</span></button>
);
const ToolbarBtn = ({ icon: Icon, onClick, active }) => (
    <button onClick={onClick} className={`p-2 rounded hover:bg-slate-100 transition-colors ${active ? "bg-indigo-50 text-indigo-600" : "text-slate-500"}`}><Icon className="w-4 h-4"/></button>
);

export default SpacePlannerTool;
