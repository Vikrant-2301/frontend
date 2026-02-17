"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as d3 from "d3";
import {
  MousePointer2,
  PlusCircle,
  Trash2,
  Image as ImageIcon,
  RefreshCw,
  List,
  Minus,
  Maximize,
  Link as LinkIcon,
  X,
  Grid,
  Palette,
  Settings2,
  Download,
  Upload,
  ZoomIn,
  ZoomOut,
  Move,
  Share2,
  FileText,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";
import jsPDF from "jspdf";

const BubbleDiagramTool = () => {
  // --- HYDRATION FIX ---
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { loading: authLoading } = useAuth();
  const { checkProfileAndRedirect } = useProfileCheck();

  useEffect(() => {
    if (!authLoading) {
      checkProfileAndRedirect("use this tool");
    }
  }, [authLoading]);

  const svgRef = useRef(null);
  const containerRef = useRef(null);

  // --- STATE ---
  const [nodes, setNodes] = useState([
    {
      id: "1",
      x: 400,
      y: 300,
      fx: 400,
      fy: 300,
      r: 60,
      label: "Lobby",
      color: "#FFEAA7",
      group: "public",
    },
    {
      id: "2",
      x: 600,
      y: 300,
      fx: 600,
      fy: 300,
      r: 45,
      label: "Kitchen",
      color: "#FAB1A0",
      group: "service",
    },
  ]);

  const [links, setLinks] = useState([
    {
      source: "1",
      target: "2",
      type: "solid",
      color: "#FF9F43",
      width: 3,
      offsetX: 0,
      offsetY: 0,
    },
  ]);

  const [legendItems, setLegendItems] = useState([
    { color: "#FFEAA7", label: "Public" },
    { color: "#FAB1A0", label: "Service" },
    { color: "#81ECEC", label: "Recreation" },
    { color: "#dfe6e9", label: "Admin" },
  ]);

  const [canvasConfig, setCanvasConfig] = useState({
    backgroundColor: "#f8fafc",
    showGrid: true,
    gridOpacity: 0.1,
  });

  const [showLegend, setShowLegend] = useState(true);
  const [mode, setMode] = useState("move"); // move, connect, delete, add, pan
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedLink, setSelectedLink] = useState(null);
  const [connectSource, setConnectSource] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);

  // --- REFS FOR D3 STATE SYNC ---
  const modeRef = useRef(mode);
  const nodesRef = useRef(nodes);
  const linksRef = useRef(links);
  const connectSourceRef = useRef(connectSource);
  const zoomRef = useRef(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    nodesRef.current = nodes;
  }, [nodes]);
  useEffect(() => {
    linksRef.current = links;
  }, [links]);
  useEffect(() => {
    connectSourceRef.current = connectSource;
  }, [connectSource]);

  const simulationRef = useRef(null);
  const gRef = useRef(null); // The group that gets zoomed/panned
  const tempLineRef = useRef(null);

  // --- INITIALIZE D3 (ONCE) ---
  useEffect(() => {
    if (!isMounted || !svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Defs & Filters
    const defs = svg.append("defs");

    // Drop Shadow
    const filter = defs
      .append("filter")
      .attr("id", "drop-shadow")
      .attr("height", "130%");
    filter
      .append("feGaussianBlur")
      .attr("in", "SourceAlpha")
      .attr("stdDeviation", 3);
    filter.append("feOffset").attr("dx", 2).attr("dy", 3);
    filter
      .append("feMerge")
      .selectAll("feMergeNode")
      .data(["offsetBlur", "SourceGraphic"])
      .enter()
      .append("feMergeNode")
      .attr("in", (d) => d);

    // Arrow Marker
    defs
      .append("marker")
      .attr("id", "arrow")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#999");

    // Main Group for Zoom/Pan
    const g = svg.append("g").attr("class", "main-group");
    gRef.current = g;

    // Sub-groups
    g.append("g").attr("class", "links");
    g.append("g").attr("class", "temp-layer");
    g.append("g").attr("class", "nodes");
    g.append("g").attr("class", "controls");

    // Temp Line for connections
    tempLineRef.current = g
      .select(".temp-layer")
      .append("line")
      .attr("stroke", "#3b82f6")
      .attr("stroke-width", 3)
      .attr("stroke-dasharray", "5,5")
      .attr("opacity", 0)
      .attr("pointer-events", "none");

    // Simulation Setup
    simulationRef.current = d3
      .forceSimulation()
      .force(
        "link",
        d3
          .forceLink()
          .id((d) => d.id)
          .distance(200)
      )
      .force("charge", d3.forceManyBody().strength(-300))
      .force(
        "collide",
        d3
          .forceCollide()
          .radius((d) => d.r + 5)
          .iterations(2)
      )
      .force("center", d3.forceCenter(width / 2, height / 2));

    // Zoom Behavior
    const zoom = d3
      .zoom()
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });
    
    svg.call(zoom);
    zoomRef.current = zoom;

    // Disable default double-click zoom
    svg.on("dblclick.zoom", null);

    // Initial Resize Handler
    const handleResize = () => {
        if (containerRef.current && simulationRef.current) {
             const newW = containerRef.current.clientWidth;
             const newH = containerRef.current.clientHeight;
             simulationRef.current.force("center", d3.forceCenter(newW / 2, newH / 2));
             simulationRef.current.alpha(0.3).restart();
        }
    }
    window.addEventListener("resize", handleResize);

    return () => {
      if (simulationRef.current) simulationRef.current.stop();
      window.removeEventListener("resize", handleResize);
    };
  }, [isMounted]);

  // --- UPDATE SIMULATION & RENDER ---
  useEffect(() => {
    if (!simulationRef.current || !gRef.current) return;
    const g = gRef.current;
    
    simulationRef.current.nodes(nodes);
    simulationRef.current.force("link").links(links);
    simulationRef.current.alpha(0.1).restart();

    // --- NODES JOIN ---
    const nodeG = g.select(".nodes");
    nodeG.selectAll(".node")
      .data(nodes, d => d.id)
      .join(
        enter => {
            const nodeEnter = enter.append("g")
                .attr("class", "node")
                .call(d3.drag()
                    .on("start", dragstarted)
                    .on("drag", dragged)
                    .on("end", dragended)
                )
                .on("click", handleNodeClickRef)
                .on("contextmenu", (e, d) => handleContextMenu(e, "node", d));

            nodeEnter.append("circle")
                .attr("r", 0)
                .attr("stroke", "#fff")
                .attr("stroke-width", 2)
                .style("filter", "url(#drop-shadow)")
                .transition().duration(500).attr("r", d => d.r);

            nodeEnter.append("text")
                .attr("dy", 4)
                .attr("text-anchor", "middle")
                .text(d => d.label)
                .style("font-family", "inherit")
                .style("font-weight", "700")
                .style("pointer-events", "none")
                .style("fill", "#2c3e50")
                .style("font-size", "0px")
                .transition().duration(500)
                .style("font-size", d => Math.max(10, d.r / 3) + "px");
            return nodeEnter;
        },
        update => {
             update.select("circle")
                .transition().duration(300)
                .attr("r", d => d.r)
                .attr("fill", d => d.color)
                .attr("stroke", d => {
                  if (d.id === connectSource?.id) return "#3b82f6";
                  if (d.id === selectedNode?.id) return "#333";
                  return "#fff";
                })
                .attr("stroke-width", d => 
                  d.id === selectedNode?.id || d.id === connectSource?.id ? 4 : 2
                );
             update.select("text")
                .text(d => d.label)
                .transition().duration(300)
                .style("font-size", d => Math.max(10, d.r / 3) + "px");
             return update;
        },
        exit => exit.transition().duration(300).style("opacity", 0).remove()
      );


    // --- LINKS JOIN ---
    const linkG = g.select(".links");
    linkG.selectAll("path")
       .data(links, d => (d.source.id || d.source) + "-" + (d.target.id || d.target))
       .join(
          enter => enter.append("path")
             .attr("class", "link")
             .attr("fill", "none")
             .attr("stroke-opacity", 0)
             .style("cursor", "pointer")
             .style("pointer-events", "visibleStroke")
             .on("click", handleLinkClick)
             .transition().duration(500).attr("stroke-opacity", 1),
          update => update
             .attr("stroke", d => d.color || "#FF9F43")
             .attr("stroke-width", d => d === selectedLink ? (d.width || 3) + 2 : d.width || 3)
             .attr("stroke-dasharray", d => d.type === "dashed" ? "8,8" : d.type === "dotted" ? "3,3" : "none")
             .attr("stroke-opacity", d => d === selectedLink ? 0.8 : 1)
             .attr("filter", d => d === selectedLink ? "drop-shadow(0 0 3px rgba(0,0,0,0.5))" : "none"),
          exit => exit.transition().duration(300).attr("stroke-opacity", 0).remove()
       );

    // --- TICK ---
    simulationRef.current.on("tick", () => {
        g.selectAll(".node").attr("transform", d => `translate(${d.x},${d.y})`);

        g.selectAll("path.link").attr("d", d => {
            if (!d.source.x || !d.target.x) return "";
            const midX = (d.source.x + d.target.x) / 2;
            const midY = (d.source.y + d.target.y) / 2;
            const cx = midX + (d.offsetX || 0);
            const cy = midY + (d.offsetY || 0);
            return `M${d.source.x},${d.source.y} Q${cx},${cy} ${d.target.x},${d.target.y}`;
        });
        
        const controlsG = g.select(".controls");
        const activeLinkData = selectedLink ? [selectedLink] : [];
        
        controlsG.selectAll(".control-group")
            .data(activeLinkData, d => (d.source.id || d.source) + "-" + (d.target.id || d.target))
            .join(
                enter => {
                    const grp = enter.append("g").attr("class", "control-group");
                    grp.append("path")
                        .attr("class", "control-guide").attr("fill", "none").attr("stroke", "#3b82f6").attr("stroke-width", 1).attr("stroke-dasharray", "4,4").attr("opacity", 0.6);
                    grp.append("circle")
                        .attr("class", "control-handle").attr("r", 6).attr("fill", "#3b82f6").attr("stroke", "#fff").attr("stroke-width", 2).style("cursor", "move")
                        .call(d3.drag()
                            .on("drag", function(event, d) {
                                const midX = (d.source.x + d.target.x) / 2;
                                const midY = (d.source.y + d.target.y) / 2;
                                d.offsetX = event.x - midX;
                                d.offsetY = event.y - midY;
                                simulationRef.current.restart();
                            })
                            .on("end", function(event, d) {
                                updateLinkData(selectedLink, "offsetX", d.offsetX);
                                updateLinkData(selectedLink, "offsetY", d.offsetY);
                            })
                        );
                    return grp;
                },
                update => update,
                exit => exit.remove()
            );
        
        controlsG.selectAll(".control-handle")
            .attr("cx", d => ((d.source.x + d.target.x) / 2) + (d.offsetX || 0))
            .attr("cy", d => ((d.source.y + d.target.y) / 2) + (d.offsetY || 0));

        controlsG.selectAll(".control-guide")
            .attr("d", d => {
                const midX = (d.source.x + d.target.x) / 2;
                const midY = (d.source.y + d.target.y) / 2;
                const cx = midX + (d.offsetX || 0);
                const cy = midY + (d.offsetY || 0);
                return `M${d.source.x},${d.source.y} L${cx},${cy} L${d.target.x},${d.target.y}`;
            });
    });

  }, [nodes, links, selectedNode, selectedLink, connectSource, mode, isMounted]);


  // --- MOUSE MOVE ---
  const handleMouseMove = (e) => {
    if (modeRef.current === "connect" && connectSourceRef.current && tempLineRef.current && gRef.current) {
      const transform = d3.zoomTransform(svgRef.current);
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - transform.x) / transform.k;
      const mouseY = (e.clientY - rect.top - transform.y) / transform.k;

      tempLineRef.current
        .attr("x1", connectSourceRef.current.x)
        .attr("y1", connectSourceRef.current.y)
        .attr("x2", mouseX)
        .attr("y2", mouseY)
        .attr("opacity", 1);
    }
  };

  // --- DRAG HANDLERS ---
  const dragstarted = (event, d) => {
    if (modeRef.current === "pan") return;
    if (!event.active) simulationRef.current.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
    setSelectedNode(d);
    closeContextMenu();
  };
  const dragged = (event, d) => {
    if (modeRef.current === "pan") return;
    d.fx = event.x;
    d.fy = event.y;
  };
  const dragended = (event, d) => {
    if (modeRef.current === "pan") return;
    if (!event.active) simulationRef.current.alphaTarget(0);
    d.fx = event.x;
    d.fy = event.y;
  };

  // --- INTERACTION LOGIC ---
  const handleNodeClickRef = (event, d) => {
    const currentMode = modeRef.current;
    if (contextMenu) return;
    if (event.defaultPrevented) return;
    event.stopPropagation();

    if (currentMode === "delete") {
      deleteNode(d.id);
    } else if (currentMode === "connect") {
      const source = connectSourceRef.current;
      if (!source) {
        setConnectSource(d);
        toast("Select Target");
      } else {
        if (source.id !== d.id) {
          const currentLinks = linksRef.current;
          const exists = currentLinks.find(
            (l) => (l.source.id === source.id && l.target.id === d.id) || (l.source.id === d.id && l.target.id === source.id)
          );
          if (!exists) {
            setLinks((prev) => [...prev, { source: source.id, target: d.id, type: "solid", color: "#FF9F43", width: 3, offsetX: 0, offsetY: 0 }]);
            toast.success("Connected!");
          }
          setConnectSource(null);
          setSelectedNode(null);
        } else {
           setConnectSource(null);
        }
      }
    } else {
      setSelectedNode(d);
      setSelectedLink(null);
      setConnectSource(null);
    }
  };

  const handleLinkClick = (event, d) => {
    const currentMode = modeRef.current;
    if (contextMenu) return;
    event.stopPropagation();
    if (currentMode === "delete") {
      setLinks((prev) => prev.filter((l) => l !== d));
      setSelectedLink(null);
    } else {
      setSelectedLink(d);
      setSelectedNode(null);
    }
  };

  const handleBgClick = (e) => {
    if (contextMenu) {
      closeContextMenu();
      return;
    }
    if (mode === "add") {
       const transform = d3.zoomTransform(svgRef.current);
       const rect = svgRef.current.getBoundingClientRect();
       const mouseX = (e.clientX - rect.left - transform.x) / transform.k;
       const mouseY = (e.clientY - rect.top - transform.y) / transform.k;

       const newNode = {
        id: Date.now().toString(),
        x: mouseX, y: mouseY, fx: mouseX, fy: mouseY,
        r: 45, label: "New Room", color: legendItems[0].color, group: "public",
      };
      setNodes((prev) => [...prev, newNode]);
      setMode("move");
      toast.success("Bubble Added");
    } else {
      setSelectedNode(null);
      setSelectedLink(null);
      setConnectSource(null);
      if (tempLineRef.current) tempLineRef.current.attr("opacity", 0);
    }
  };

  const deleteNode = (id) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setLinks((prev) => prev.filter((l) => l.source.id !== id && l.target.id !== id));
    setContextMenu(null);
    setSelectedNode(null);
  };

  const handleContextMenu = (e, type, target) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = containerRef.current.getBoundingClientRect();
    setContextMenu({ x: e.clientX - rect.left, y: e.clientY - rect.top, type, target });
  };
  const closeContextMenu = () => setContextMenu(null);

  // --- UPDATERS ---
  const updateNode = (key, value) => {
    if (!selectedNode) return;
    const newNodes = nodes.map((n) => n.id === selectedNode.id ? { ...n, [key]: value } : n);
    setNodes(newNodes);
    setSelectedNode({ ...selectedNode, [key]: value });
  };
  
  const updateLinkData = (linkObj, key, value) => {
      if (!linkObj) return;
      const srcId = linkObj.source.id || linkObj.source;
      const tgtId = linkObj.target.id || linkObj.target;
      const newLinks = links.map(l => {
          const lSrc = l.source.id || l.source;
          const lTgt = l.target.id || l.target;
          if (lSrc === srcId && lTgt === tgtId) return { ...l, [key]: value };
          return l;
      });
      setLinks(newLinks);
  }

  // --- EXPORT / SHARE ---
  const handleExportPDF = () => {
    if (!svgRef.current) return;
    
    // Hide controls
    d3.select(svgRef.current).selectAll(".controls").attr("display", "none");
    
    // Create canvas from SVG
    const svgString = new XMLSerializer().serializeToString(svgRef.current);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    
    img.onload = () => {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        canvas.width = width * 2; // Hi-res
        canvas.height = height * 2;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0,0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Add watermark
        ctx.font = "30px sans-serif";
        ctx.fillStyle = "#ccc";
        ctx.fillText("DiscoverArch | Bubble Diagram", width*2 - 400, height*2 - 50);

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF('l', 'px', [width, height]);
        pdf.addImage(imgData, 'PNG', 0, 0, width, height);
        pdf.save("bubble-diagram.pdf");
        
        URL.revokeObjectURL(url);
        d3.select(svgRef.current).selectAll(".controls").attr("display", null);
        toast.success("PDF Downloaded");
    };
    img.src = url;
  };

  const handleShareClipboard = () => {
      const data = {
          nodes: nodes.map(n => ({...n, fx: n.x, fy: n.y})), 
          links: links.map(l => ({...l, source: l.source.id || l.source, target: l.target.id || l.target})),
          legendItems
      };
      navigator.clipboard.writeText(JSON.stringify(data));
      toast.success("Project Data Copied to Clipboard");
  };

   const loadFromClipboard = async () => {
       try {
           const text = await navigator.clipboard.readText();
           const data = JSON.parse(text);
           if (data.nodes && data.links) {
               setNodes(data.nodes);
               setLinks(data.links);
               if(data.legendItems) setLegendItems(data.legendItems);
               toast.success("Project Loaded from Clipboard");
           }
       } catch (err) {
           toast.error("Invalid Data in Clipboard");
       }
   };


  if (!isMounted) return <div className="p-10">Loading...</div>;

  return (
    <div className="flex h-[calc(100vh-140px)] w-full gap-4 relative">
      {/* LEFT TOOLBAR */}
      <div className="w-16 flex flex-col gap-2 bg-white rounded-xl shadow-sm border border-slate-200 p-2 z-10">
        {[
            { id: "move", icon: MousePointer2, label: "Select/Move" },
            { id: "pan", icon: Move, label: "Pan Canvas" },
            { id: "add", icon: PlusCircle, label: "Add Bubble" },
            { id: "connect", icon: LinkIcon, label: "Connect" },
            { id: "delete", icon: Trash2, label: "Delete" },
        ].map((tool) => (
            <button
                key={tool.id}
                onClick={() => setMode(tool.id)}
                className={`p-3 rounded-lg transition-all ${mode === tool.id ? "bg-blue-600 text-white shadow-md" : "hover:bg-slate-100 text-slate-600"}`}
                title={tool.label}
            >
                <tool.icon size={20} />
            </button>
        ))}
        <div className="h-px bg-slate-200 my-1" />
        <button onClick={() => { if(svgRef.current && zoomRef.current) d3.select(svgRef.current).transition().call(zoomRef.current.scaleBy, 1.2); }} className="p-3 hover:bg-slate-100 text-slate-600 rounded-lg">
            <ZoomIn size={20} />
        </button>
        <button onClick={() => { if(svgRef.current && zoomRef.current) d3.select(svgRef.current).transition().call(zoomRef.current.scaleBy, 0.8); }} className="p-3 hover:bg-slate-100 text-slate-600 rounded-lg">
            <ZoomOut size={20} />
        </button>
      </div>

      {/* CENTER CANVAS */}
      <div className="flex-1 relative bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden" ref={containerRef}>
        <div className="absolute inset-0 z-0" style={{ backgroundColor: canvasConfig.backgroundColor, backgroundImage: canvasConfig.showGrid ? `radial-gradient(#cbd5e1 ${canvasConfig.gridOpacity * 10}px, transparent 1px)` : "none", backgroundSize: "20px 20px" }} />
        <svg ref={svgRef} className={`w-full h-full relative z-10 ${mode === "pan" ? "cursor-grab active:cursor-grabbing" : ""}`} onClick={handleBgClick} onMouseMove={handleMouseMove} />
        
        {showLegend && (
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg border border-slate-200 max-w-[200px]">
                <h4 className="font-bold text-sm mb-2 text-slate-700">Area Types</h4>
                <div className="space-y-2">
                    {legendItems.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                            <span className="text-xs font-medium text-slate-600 truncate">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </div>

      {/* RIGHT PROPERTIES PANEL */}
      <div className="w-80 bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col overflow-y-auto no-scrollbar z-10">
        {selectedNode ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">Edit Bubble</h3>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedNode(null)}><X size={16}/></Button>
                </div>
                <div className="space-y-4">
                    <div className="space-y-2"><Label>Label</Label><Input value={selectedNode.label} onChange={(e) => updateNode("label", e.target.value)} /></div>
                    <div className="space-y-2"><Label>Size</Label><Slider value={[selectedNode.r]} min={20} max={150} step={1} onValueChange={([val]) => updateNode("r", val)} /></div>
                    <div className="space-y-2"><Label>Color</Label><div className="grid grid-cols-4 gap-2">{legendItems.map((item, i) => (<button key={i} className={`w-8 h-8 rounded-full border-2 transition-all ${selectedNode.color === item.color ? "border-blue-600 scale-110" : "border-transparent hover:scale-105"}`} style={{ background: item.color }} onClick={() => updateNode("color", item.color)} />))}</div></div>
                </div>
                <Button variant="destructive" className="w-full" onClick={() => deleteNode(selectedNode.id)}><Trash2 className="mr-2 h-4 w-4" /> Delete Bubble</Button>
            </div>
        ) : selectedLink ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
                 <div className="flex items-center justify-between"><h3 className="font-bold text-lg">Edit Connection</h3><Button variant="ghost" size="icon" onClick={() => setSelectedLink(null)}><X size={16}/></Button></div>
                 <div className="space-y-4">
                    <div className="space-y-2"><Label>Style</Label><Select value={selectedLink.type} onValueChange={(val) => updateLinkData(selectedLink, "type", val)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="solid">Solid</SelectItem><SelectItem value="dashed">Dashed</SelectItem><SelectItem value="dotted">Dotted</SelectItem></SelectContent></Select></div>
                     <div className="space-y-2"><Label>Thickness</Label><Slider value={[selectedLink.width || 3]} min={1} max={10} step={1} onValueChange={([val]) => updateLinkData(selectedLink, "width", val)} /></div>
                 </div>
                  <Button variant="destructive" className="w-full" onClick={() => { setLinks(prev => prev.filter(l => l !== selectedLink)); setSelectedLink(null); }}><Trash2 className="mr-2 h-4 w-4" /> Remove Connection</Button>
            </div>
        ) : (
             <div className="space-y-6">
                 <div><h3 className="font-bold text-lg mb-1">Diagram Settings</h3><p className="text-xs text-slate-500">Configure your workspace</p></div>
                 <div className="space-y-4">
                     <div className="flex items-center justify-between"><Label>Show Grid</Label><Switch checked={canvasConfig.showGrid} onCheckedChange={v => setCanvasConfig({...canvasConfig, showGrid: v})} /></div>
                     <div className="flex items-center justify-between"><Label>Show Legend</Label><Switch checked={showLegend} onCheckedChange={setShowLegend} /></div>
                 </div>
                 <div className="h-px bg-slate-200" />
                 <div className="grid grid-cols-2 gap-2">
                     <Button variant="outline" size="sm" onClick={handleShareClipboard}><Copy className="w-3 h-3 mr-2"/> Copy Data</Button>
                     <Button variant="outline" size="sm" onClick={loadFromClipboard}><Upload className="w-3 h-3 mr-2"/> Load Data</Button>
                     <Button variant="outline" size="sm" className="col-span-2 text-red-600 hover:text-red-700" onClick={handleExportPDF}><FileText className="w-3 h-3 mr-2"/> Export PDF</Button>
                 </div>
                 <div className="h-px bg-slate-200" />
                 <div>
                     <h4 className="font-medium text-sm mb-3">Legend Items</h4>
                     <div className="space-y-2">
                         {legendItems.map((item, i) => (
                             <div key={i} className="flex gap-2"><Input type="color" className="w-8 h-8 p-0 border-none rounded-full overflow-hidden" value={item.color} onChange={(e) => { const newItems = [...legendItems]; newItems[i].color = e.target.value; setLegendItems(newItems); }} /><Input value={item.label} className="h-8 text-xs" onChange={(e) => { const newItems = [...legendItems]; newItems[i].label = e.target.value; setLegendItems(newItems); }} /></div>
                         ))}
                         <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => setLegendItems([...legendItems, { color: "#cccccc", label: "New Type" }])}><PlusCircle className="mr-2 h-3 w-3" /> Add Type</Button>
                     </div>
                 </div>
             </div>
        )}
      </div>
    </div>
  );
};

export default BubbleDiagramTool;
