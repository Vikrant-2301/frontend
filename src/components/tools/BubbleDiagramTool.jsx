"use client";

import React, { useEffect, useRef, useState } from "react";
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
  Link as LinkIcon, // Reverted to LinkIcon for maximum compatibility
  X,
  Grid,
  Palette,
  Settings2,
  Download,
  Upload,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useProfileCheck } from "@/hooks/useProfileCheck";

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
  const fileInputRef = useRef(null);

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

  // Export Settings State
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [exportSettings, setExportSettings] = useState({
    transparent: false,
    quality: 4, // 4x scale
  });

  const [showLegend, setShowLegend] = useState(true);
  const [mode, setMode] = useState("move");
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedLink, setSelectedLink] = useState(null);
  const [connectSource, setConnectSource] = useState(null);
  const [fullScreen, setFullScreen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  // --- REFS FOR D3 STATE SYNC ---
  const modeRef = useRef(mode);
  const nodesRef = useRef(nodes);
  const linksRef = useRef(links);
  const connectSourceRef = useRef(connectSource);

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
  const linkGroupRef = useRef(null);
  const nodeGroupRef = useRef(null);
  const controlsGroupRef = useRef(null);
  const tempLineRef = useRef(null);

  // --- INITIALIZE D3 ---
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

    // Groups
    const linkG = svg.append("g").attr("class", "links");
    const tempG = svg.append("g").attr("class", "temp-layer");
    tempLineRef.current = tempG
      .append("line")
      .attr("stroke", "#3b82f6")
      .attr("stroke-width", 3)
      .attr("stroke-dasharray", "5,5")
      .attr("opacity", 0)
      .attr("pointer-events", "none");

    const nodeG = svg.append("g").attr("class", "nodes");
    const controlsG = svg.append("g").attr("class", "controls");

    linkGroupRef.current = linkG;
    nodeGroupRef.current = nodeG;
    controlsGroupRef.current = controlsG;

    // Simulation Setup
    simulationRef.current = d3
      .forceSimulation(nodes)
      .force(
        "link",
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance(200),
      )
      .force("charge", d3.forceManyBody().strength(-300))
      .force(
        "collide",
        d3
          .forceCollide()
          .radius((d) => d.r + 5)
          .iterations(2),
      )
      .force("center", d3.forceCenter(width / 2, height / 2));

    // Tick Function
    simulationRef.current.on("tick", () => {
      const currentW = containerRef.current?.clientWidth || 800;
      const currentH = containerRef.current?.clientHeight || 600;

      // Sync Nodes
      nodeG.selectAll(".node").attr("transform", (d) => {
        if (d.fx !== null && d.fx !== undefined) {
          d.x = d.fx;
          d.y = d.fy;
        } else {
          d.x = Math.max(d.r, Math.min(currentW - d.r, d.x));
          d.y = Math.max(d.r, Math.min(currentH - d.r, d.y));
        }
        return `translate(${d.x},${d.y})`;
      });

      // Sync Links
      linkG.selectAll("path").attr("d", (d) => {
        if (!d.source.x || !d.target.x) return "";

        const midX = (d.source.x + d.target.x) / 2;
        const midY = (d.source.y + d.target.y) / 2;
        const cx = midX + (d.offsetX || 0);
        const cy = midY + (d.offsetY || 0);
        return `M${d.source.x},${d.source.y} Q${cx},${cy} ${d.target.x},${d.target.y}`;
      });

      // Sync Controls
      controlsG
        .selectAll(".control-handle")
        .attr("cx", (d) => {
          const midX = (d.source.x + d.target.x) / 2;
          return midX + (d.offsetX || 0);
        })
        .attr("cy", (d) => {
          const midY = (d.source.y + d.target.y) / 2;
          return midY + (d.offsetY || 0);
        });

      controlsG.selectAll(".control-guide").attr("d", (d) => {
        const midX = (d.source.x + d.target.x) / 2;
        const midY = (d.source.y + d.target.y) / 2;
        const cx = midX + (d.offsetX || 0);
        const cy = midY + (d.offsetY || 0);
        return `M${d.source.x},${d.source.y} L${cx},${cy} L${d.target.x},${d.target.y}`;
      });
    });

    const handleResize = () => {
      if (simulationRef.current && containerRef.current) {
        simulationRef.current.force(
          "center",
          d3.forceCenter(
            containerRef.current.clientWidth / 2,
            containerRef.current.clientHeight / 2,
          ),
        );
        simulationRef.current.alpha(0.3).restart();
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (simulationRef.current) simulationRef.current.stop();
      window.removeEventListener("resize", handleResize);
    };
  }, [isMounted]); // Dependency on isMounted ensures this only runs on client

  // --- MOUSE MOVE FOR TEMP LINE ---
  const handleMouseMove = (e) => {
    if (
      modeRef.current === "connect" &&
      connectSourceRef.current &&
      tempLineRef.current
    ) {
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      tempLineRef.current
        .attr("x1", connectSourceRef.current.x)
        .attr("y1", connectSourceRef.current.y)
        .attr("x2", mouseX)
        .attr("y2", mouseY)
        .attr("opacity", 1);
    }
  };

  // --- UPDATE VISUALS ---
  useEffect(() => {
    if (!simulationRef.current) return;

    const nodeG = nodeGroupRef.current;
    const linkG = linkGroupRef.current;
    const controlsG = controlsGroupRef.current;

    if (!connectSource && tempLineRef.current) {
      tempLineRef.current.attr("opacity", 0);
    }

    // --- LINKS ---
    const linkSelection = linkG
      .selectAll("path")
      .data(
        links,
        (d) => (d.source.id || d.source) + "-" + (d.target.id || d.target),
      );

    linkSelection.exit().remove();

    const linkEnter = linkSelection
      .enter()
      .append("path")
      .attr("class", "link")
      .attr("fill", "none")
      .style("cursor", "pointer")
      .style("pointer-events", "visibleStroke")
      .on("click", (event, d) => handleLinkClick(event, d));

    const linkMerge = linkEnter.merge(linkSelection);

    linkMerge
      .attr("stroke", (d) => d.color || "#FF9F43")
      .attr("stroke-width", (d) =>
        d === selectedLink ? (d.width || 3) + 2 : d.width || 3,
      )
      .attr("stroke-dasharray", (d) =>
        d.type === "dashed" ? "8,8" : d.type === "dotted" ? "3,3" : "none",
      )
      .attr("filter", (d) =>
        d === selectedLink ? "drop-shadow(0 0 3px rgba(0,0,0,0.5))" : "none",
      )
      .attr("stroke-opacity", (d) => (d === selectedLink ? 0.8 : 1));

    // --- CONTROLS ---
    const activeLinkData = selectedLink ? [selectedLink] : [];
    const controlSelection = controlsG
      .selectAll(".control-group")
      .data(activeLinkData, (d) => d.source.id + d.target.id);
    controlSelection.exit().remove();
    const controlEnter = controlSelection
      .enter()
      .append("g")
      .attr("class", "control-group");

    controlEnter
      .append("path")
      .attr("class", "control-guide")
      .attr("fill", "none")
      .attr("stroke", "#3b82f6")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4")
      .attr("opacity", 0.6);

    controlEnter
      .append("circle")
      .attr("class", "control-handle")
      .attr("r", 6)
      .attr("fill", "#3b82f6")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .style("cursor", "move")
      .call(
        d3
          .drag()
          .on("drag", (event, d) => {
            const midX = (d.source.x + d.target.x) / 2;
            const midY = (d.source.y + d.target.y) / 2;
            d.offsetX = event.x - midX;
            d.offsetY = event.y - midY;
            simulationRef.current.alpha(0).restart();
          })
          .on("end", (event, d) => {
            updateLink("offsetX", d.offsetX);
            updateLink("offsetY", d.offsetY);
          }),
      );

    // --- NODES ---
    const nodeSelection = nodeG.selectAll(".node").data(nodes, (d) => d.id);
    nodeSelection.exit().remove();

    const nodeEnter = nodeSelection
      .enter()
      .append("g")
      .attr("class", "node")
      .on("click", (event, d) => handleNodeClickRef(event, d))
      .on("contextmenu", (event, d) => handleContextMenu(event, "node", d));

    nodeEnter
      .append("circle")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .style("filter", "url(#drop-shadow)");

    nodeEnter
      .append("text")
      .attr("dy", 4)
      .attr("text-anchor", "middle")
      .style("font-family", "inherit")
      .style("font-weight", "700")
      .style("pointer-events", "none")
      .style("fill", "#2c3e50");

    const nodeMerge = nodeEnter.merge(nodeSelection);

    if (mode === "move") {
      nodeMerge.call(
        d3
          .drag()
          .on("start", dragstarted)
          .on("drag", dragged)
          .on("end", dragended),
      );
      nodeMerge.style("cursor", "grab");
    } else {
      nodeMerge.on(".drag", null);
      nodeMerge.style("cursor", mode === "connect" ? "alias" : "not-allowed");
    }

    nodeMerge
      .select("circle")
      .attr("r", (d) => d.r)
      .attr("fill", (d) => d.color)
      .attr("stroke", (d) => {
        if (d.id === connectSource?.id) return "#3b82f6";
        if (d === selectedNode) return "#333";
        return "#fff";
      })
      .attr("stroke-width", (d) =>
        d === selectedNode || d.id === connectSource?.id ? 4 : 2,
      )
      .style("animation", (d) =>
        d.id === connectSource?.id ? "pulse 1.5s infinite" : "none",
      );

    nodeMerge
      .select("text")
      .text((d) => d.label)
      .style("font-size", (d) => Math.max(10, d.r / 3) + "px");

    simulationRef.current.nodes(nodes);
    simulationRef.current.force("link").links(links);
    simulationRef.current.alpha(0.1).restart();
  }, [
    nodes,
    links,
    selectedNode,
    selectedLink,
    connectSource,
    mode,
    isMounted,
  ]);

  // --- INTERACTION HANDLERS ---
  const handleNodeClickRef = (event, d) => {
    const currentMode = modeRef.current;
    if (contextMenu) return;
    event.stopPropagation();

    if (currentMode === "delete") {
      deleteNode(d.id);
    } else if (currentMode === "connect") {
      const source = connectSourceRef.current;
      if (!source) {
        setConnectSource(d);
        toast("Select Target", {
          description: "Click the bubble you want to connect to.",
        });
      } else {
        if (source.id !== d.id) {
          const currentLinks = linksRef.current;
          const exists = currentLinks.find(
            (l) =>
              (l.source.id === source.id && l.target.id === d.id) ||
              (l.source.id === d.id && l.target.id === source.id),
          );
          if (!exists) {
            setLinks((prev) => [
              ...prev,
              {
                source: source.id,
                target: d.id,
                type: "solid",
                color: "#FF9F43",
                width: 3,
                offsetX: 0,
                offsetY: 0,
              },
            ]);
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

  const handleContextMenu = (e, type, target) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = containerRef.current.getBoundingClientRect();
    setContextMenu({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      type,
      target,
    });
  };

  const closeContextMenu = () => setContextMenu(null);

  const handleBgClick = (e) => {
    if (contextMenu) {
      closeContextMenu();
      return;
    }
    if (mode === "add" && e.target.tagName === "svg") {
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const newNode = {
        id: Date.now().toString(),
        x: mouseX,
        y: mouseY,
        fx: mouseX,
        fy: mouseY,
        r: 45,
        label: "New Room",
        color: legendItems[0].color,
        group: "public",
      };
      setNodes((prev) => [...prev, newNode]);
      setMode("move");
      toast.success("Bubble Added");
    } else {
      setSelectedNode(null);
      setSelectedLink(null);
      setConnectSource(null);
    }
  };

  const deleteNode = (id) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setLinks((prev) =>
      prev.filter((l) => l.source.id !== id && l.target.id !== id),
    );
    setContextMenu(null);
    setSelectedNode(null);
  };

  const dragstarted = (event, d) => {
    if (!event.active) simulationRef.current.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
    setSelectedNode(d);
    closeContextMenu();
  };
  const dragged = (event, d) => {
    d.fx = event.x;
    d.fy = event.y;
  };
  const dragended = (event, d) => {
    if (!event.active) simulationRef.current.alphaTarget(0);
    d.fx = event.x;
    d.fy = event.y;
  };

  // --- SAVE & LOAD JSON ---
  const saveJSON = () => {
    const data = { nodes, links, legendItems, canvasConfig };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bubble_diagram_project.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Project Saved");
  };

  const loadJSON = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.nodes && data.links) {
          setNodes(data.nodes);
          // Restore links references
          const restoredLinks = data.links.map((l) => ({
            ...l,
            source: l.source.id || l.source,
            target: l.target.id || l.target,
          }));
          setLinks(restoredLinks);
          if (data.legendItems) setLegendItems(data.legendItems);
          if (data.canvasConfig) setCanvasConfig(data.canvasConfig);
          toast.success("Project Loaded");
        }
      } catch (err) {
        toast.error("Failed to load project");
      }
    };
    reader.readAsText(file);
    event.target.value = null; // Reset input
  };

  // --- EXPORT IMAGE ---
  // Helper for safe rounded rect drawing (fixes compat crash)
  const drawRoundedRect = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  const exportImage = () => {
    setShowExportDialog(false);
    const svgEl = svgRef.current;

    // Hide controls
    d3.select(svgEl).selectAll(".controls").attr("display", "none");

    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svgEl);

    // Show controls back
    d3.select(svgEl).selectAll(".controls").attr("display", null);

    const canvas = document.createElement("canvas");
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const scale = exportSettings.quality;

    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");

    // Background Handling
    if (!exportSettings.transparent) {
      ctx.fillStyle = canvasConfig.backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const img = new Image();
    const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0);

      // Draw Legend
      if (showLegend) {
        ctx.fillStyle = exportSettings.transparent
          ? "rgba(255, 255, 255, 0.95)"
          : "rgba(255, 255, 255, 0.85)";
        if (!exportSettings.transparent) ctx.shadowColor = "rgba(0,0,0,0.1)";
        ctx.shadowBlur = 10;
        const lx = 20,
          ly = height - legendItems.length * 25 - 20,
          lw = 150,
          lh = legendItems.length * 25 + 20;

        // Draw Legend Box using SAFE helper
        drawRoundedRect(ctx, lx, ly, lw, lh, 8);
        ctx.fill();

        if (!exportSettings.transparent) {
          ctx.strokeStyle = "#e2e8f0";
          ctx.stroke();
        }

        ctx.shadowBlur = 0;
        ctx.shadowColor = "transparent";

        ctx.font = "bold 12px sans-serif";
        ctx.textBaseline = "middle";

        legendItems.forEach((item, i) => {
          const y = ly + 25 + i * 25;
          ctx.beginPath();
          ctx.arc(lx + 20, y, 6, 0, 2 * Math.PI);
          ctx.fillStyle = item.color;
          ctx.fill();
          ctx.strokeStyle = "rgba(0,0,0,0.1)";
          ctx.stroke();
          ctx.fillStyle = "#333";
          ctx.fillText(item.label, lx + 35, y);
        });
      }

      // Draw Mandatory Watermark
      ctx.save();
      ctx.font = "600 16px sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.textAlign = "right";
      ctx.fillText("Made on DiscoverArch", width - 20, height - 20);
      ctx.restore();

      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "bubble_diagram.png";
      a.click();
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const updateNode = (key, value) => {
    if (!selectedNode) return;
    const newNodes = nodes.map((n) =>
      n.id === selectedNode.id ? { ...n, [key]: value } : n,
    );
    setNodes(newNodes);
    setSelectedNode({ ...selectedNode, [key]: value });
  };

  const updateLink = (key, value) => {
    if (!selectedLink) return;
    const newLinks = links.map((l) =>
      l === selectedLink ? { ...l, [key]: value } : l,
    );
    setLinks(newLinks);
    const updatedLink = newLinks.find((l) => l === selectedLink);
    if (updatedLink) setSelectedLink(updatedLink);
  };

  // Prevent render until client-side hydration is complete
  if (!isMounted)
    return (
      <div className="h-[500px] w-full bg-slate-50 animate-pulse rounded-xl border"></div>
    );

  return (
    <div
      className={`flex flex-col overflow-hidden ${fullScreen ? "fixed inset-0 z-50 h-screen w-screen" : "h-[calc(100vh-140px)] w-full border rounded-xl shadow-xl"}`}
      style={{ backgroundColor: canvasConfig.backgroundColor }}
      onContextMenu={(e) => {
        e.preventDefault();
        handleContextMenu(e, "bg", null);
      }}
    >
      {/* TOOLBAR */}
      <div className="bg-white border-b px-4 py-2 flex items-center justify-between shrink-0 h-16 shadow-sm z-10">
        <div className="flex items-center gap-2">
          <div className="bg-slate-100 p-1 rounded-lg flex gap-1 border">
            <ToolBtn
              icon={<MousePointer2 size={18} />}
              label="Move (Select)"
              active={mode === "move"}
              onClick={() => {
                setMode("move");
                setConnectSource(null);
                setSelectedNode(null);
              }}
            />
            <ToolBtn
              icon={<PlusCircle size={18} />}
              label="Add Bubble"
              active={mode === "add"}
              onClick={() => {
                setMode("add");
                setConnectSource(null);
                setSelectedNode(null);
              }}
            />
            {/* SAFE ICON: LinkIcon */}
            <ToolBtn
              icon={<LinkIcon size={18} />}
              label="Connect"
              active={mode === "connect"}
              onClick={() => {
                setMode("connect");
                setSelectedNode(null);
              }}
            />
            <ToolBtn
              icon={<Trash2 size={18} />}
              label="Delete"
              active={mode === "delete"}
              onClick={() => {
                setMode("delete");
                setConnectSource(null);
                setSelectedNode(null);
              }}
            />
          </div>
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLegend(!showLegend)}
            className={
              showLegend ? "bg-blue-50 border-blue-200 text-blue-700" : ""
            }
          >
            <List className="mr-2 h-4 w-4" /> Legend
          </Button>

          {/* JSON SAVE/LOAD WITH TEXT */}
          <div className="flex gap-1 ml-2">
            <Button
              variant="outline"
              size="sm"
              onClick={saveJSON}
              className="gap-2"
            >
              <Download className="h-4 w-4" /> Save
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current.click()}
              className="gap-2"
            >
              <Upload className="h-4 w-4" /> Load
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={loadJSON}
              accept=".json"
              className="hidden"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setNodes(nodes.map((n) => ({ ...n, fx: null, fy: null })))
            }
            title="Auto Arrange"
          >
            <RefreshCw className="h-4 w-4 text-slate-600" />
          </Button>
          <Button
            onClick={() => setShowExportDialog(true)}
            className="bg-slate-900 text-white hover:bg-slate-800 gap-2"
          >
            <ImageIcon className="h-4 w-4" /> Export
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setFullScreen(!fullScreen)}
          >
            <Maximize className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* CANVAS */}
      <div className="flex flex-1 overflow-hidden relative">
        <div
          ref={containerRef}
          className={`flex-1 relative ${mode === "add" ? "cursor-crosshair" : mode === "connect" ? "cursor-alias" : mode === "delete" ? "cursor-not-allowed" : ""}`}
          onClick={handleBgClick}
          onMouseMove={handleMouseMove}
        >
          {/* Grid */}
          {canvasConfig.showGrid && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: canvasConfig.gridOpacity,
                backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          )}

          <svg ref={svgRef} className="w-full h-full block"></svg>

          {/* CONTEXT MENU */}
          {contextMenu && (
            <div
              className="absolute bg-white border shadow-xl rounded-lg py-1 w-48 z-50 animate-in fade-in zoom-in-95 duration-100"
              style={{ left: contextMenu.x, top: contextMenu.y }}
            >
              {contextMenu.type === "node" && (
                <>
                  <div className="px-3 py-2 text-xs font-bold text-slate-500 border-b bg-slate-50">
                    {contextMenu.target.label}
                  </div>
                  <ContextBtn
                    icon={<LinkIcon size={14} />}
                    label="Connect Line"
                    onClick={() => {
                      setConnectSource(contextMenu.target);
                      setMode("connect");
                      closeContextMenu();
                    }}
                  />
                  <ContextBtn
                    icon={<MousePointer2 size={14} />}
                    label="Edit Properties"
                    onClick={() => {
                      setMode("move");
                      setSelectedNode(contextMenu.target);
                      closeContextMenu();
                    }}
                  />
                  <ContextBtn
                    icon={<Trash2 size={14} />}
                    label="Delete Bubble"
                    onClick={() => deleteNode(contextMenu.target.id)}
                    className="text-red-600 hover:bg-red-50"
                  />
                </>
              )}
              {contextMenu.type === "link" && (
                <>
                  <ContextBtn
                    icon={<MousePointer2 size={14} />}
                    label="Edit Style"
                    onClick={() => {
                      setSelectedLink(contextMenu.target);
                      closeContextMenu();
                    }}
                  />
                  <ContextBtn
                    icon={<Settings2 size={14} />}
                    label="Reset Curve"
                    onClick={() => {
                      updateLink("offsetX", 0);
                      updateLink("offsetY", 0);
                      closeContextMenu();
                    }}
                  />
                  <ContextBtn
                    icon={<Trash2 size={14} />}
                    label="Delete Line"
                    onClick={() => {
                      setLinks((prev) =>
                        prev.filter((l) => l !== contextMenu.target),
                      );
                      closeContextMenu();
                    }}
                    className="text-red-600 hover:bg-red-50"
                  />
                </>
              )}
              {contextMenu.type === "bg" && (
                <>
                  <ContextBtn
                    icon={<PlusCircle size={14} />}
                    label="Add Bubble Here"
                    onClick={() => {
                      const newNode = {
                        id: Date.now().toString(),
                        x: contextMenu.x,
                        y: contextMenu.y,
                        fx: contextMenu.x,
                        fy: contextMenu.y,
                        r: 45,
                        label: "New Room",
                        color: legendItems[0].color,
                        group: "public",
                      };
                      setNodes((prev) => [...prev, newNode]);
                      closeContextMenu();
                    }}
                  />
                  <ContextBtn
                    icon={<RefreshCw size={14} />}
                    label="Reset Physics"
                    onClick={() => {
                      setNodes(
                        nodes.map((n) => ({ ...n, fx: null, fy: null })),
                      );
                      closeContextMenu();
                    }}
                  />
                </>
              )}
            </div>
          )}

          {/* LEGEND */}
          {showLegend && (
            <div className="absolute bottom-6 left-6 w-60 bg-white/95 backdrop-blur shadow-lg rounded-xl border p-4 z-40">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Legend Keys
                </h4>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5"
                  onClick={() => setShowLegend(false)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {legendItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 group">
                    <input
                      type="color"
                      value={item.color}
                      onChange={(e) => {
                        const newLegend = [...legendItems];
                        newLegend[idx].color = e.target.value;
                        setLegendItems(newLegend);
                      }}
                      className="w-5 h-5 rounded-full border-0 p-0 cursor-pointer"
                    />
                    <Input
                      value={item.label}
                      onChange={(e) => {
                        const newLegend = [...legendItems];
                        newLegend[idx].label = e.target.value;
                        setLegendItems(newLegend);
                      }}
                      className="h-7 text-xs border-transparent hover:border-slate-200 px-1 focus:border-slate-300"
                    />
                    <button
                      onClick={() =>
                        setLegendItems(legendItems.filter((_, i) => i !== idx))
                      }
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-opacity"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 h-7 text-xs"
                onClick={() =>
                  setLegendItems([
                    ...legendItems,
                    { color: "#000000", label: "New Item" },
                  ])
                }
              >
                + Add Item
              </Button>
            </div>
          )}
        </div>

        {/* INSPECTOR */}
        <div className="w-72 bg-white border-l flex flex-col shadow-xl z-20">
          <div className="p-5 border-b">
            <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
              {selectedNode
                ? "Edit Bubble"
                : selectedLink
                  ? "Edit Connection"
                  : "Canvas Settings"}
            </h3>
          </div>

          <div className="p-5 flex-1 overflow-y-auto">
            {selectedNode ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={selectedNode.label}
                    onChange={(e) => updateNode("label", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bubble Color</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {legendItems.map((c, i) => (
                      <button
                        key={i}
                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${selectedNode.color === c.color ? "border-slate-800" : "border-transparent"}`}
                        style={{ backgroundColor: c.color }}
                        onClick={() => updateNode("color", c.color)}
                        title={c.label}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                    <Label className="text-xs text-slate-500">
                      Custom Color
                    </Label>
                    <Input
                      type="color"
                      value={selectedNode.color}
                      onChange={(e) => updateNode("color", e.target.value)}
                      className="w-full h-8 p-1"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Size</Label>
                    <span className="text-xs text-slate-500">
                      {selectedNode.r}px
                    </span>
                  </div>
                  <Slider
                    value={[selectedNode.r]}
                    min={30}
                    max={120}
                    step={1}
                    onValueChange={(val) => updateNode("r", val[0])}
                  />
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full mt-4"
                  onClick={() => deleteNode(selectedNode.id)}
                >
                  Delete Bubble
                </Button>
              </div>
            ) : selectedLink ? (
              <div className="space-y-6">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800 mb-4">
                  <strong>Tip:</strong> Drag the blue dot on the line to curve
                  it freely.
                </div>
                <div className="space-y-2">
                  <Label>Line Style</Label>
                  <Select
                    value={selectedLink.type}
                    onValueChange={(val) => updateLink("type", val)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solid">Solid ────</SelectItem>
                      <SelectItem value="dashed">Dashed ┅┅┅┅</SelectItem>
                      <SelectItem value="dotted">Dotted ••••••</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Line Color</Label>
                  <Input
                    type="color"
                    value={selectedLink.color || "#FF9F43"}
                    onChange={(e) => updateLink("color", e.target.value)}
                    className="w-10 h-10 p-1"
                  />
                </div>
                <div className="space-y-3">
                  <Label>Thickness</Label>
                  <Slider
                    value={[selectedLink.width || 3]}
                    min={1}
                    max={10}
                    step={1}
                    onValueChange={(val) => updateLink("width", val[0])}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    updateLink("offsetX", 0);
                    updateLink("offsetY", 0);
                  }}
                >
                  <RefreshCw size={14} className="mr-2" /> Reset Curve
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full mt-4"
                  onClick={() => {
                    setLinks((prev) => prev.filter((l) => l !== selectedLink));
                    setSelectedLink(null);
                  }}
                >
                  Delete Connection
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Palette size={14} /> Background Color
                  </Label>
                  <Input
                    type="color"
                    value={canvasConfig.backgroundColor}
                    onChange={(e) =>
                      setCanvasConfig({
                        ...canvasConfig,
                        backgroundColor: e.target.value,
                      })
                    }
                    className="w-full h-10 p-1 cursor-pointer"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2">
                      <Grid size={14} /> Show Grid
                    </Label>
                    <Switch
                      checked={canvasConfig.showGrid}
                      onCheckedChange={(c) =>
                        setCanvasConfig({ ...canvasConfig, showGrid: c })
                      }
                    />
                  </div>
                </div>
                {canvasConfig.showGrid && (
                  <div className="space-y-3">
                    <Label>Grid Opacity</Label>
                    <Slider
                      value={[canvasConfig.gridOpacity * 100]}
                      min={0}
                      max={50}
                      step={1}
                      onValueChange={(val) =>
                        setCanvasConfig({
                          ...canvasConfig,
                          gridOpacity: val[0] / 100,
                        })
                      }
                    />
                  </div>
                )}
                <div className="pt-6 border-t mt-6 text-center text-slate-400">
                  <MousePointer2 className="mx-auto h-10 w-10 mb-3 opacity-20" />
                  <p className="text-sm">
                    Select a bubble or line to edit properties.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* EXPORT DIALOG */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Diagram</DialogTitle>
            <DialogDescription>
              Customize your export settings.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="flex items-center justify-between">
              <Label>Transparent Background</Label>
              <Switch
                checked={exportSettings.transparent}
                onCheckedChange={(v) =>
                  setExportSettings({ ...exportSettings, transparent: v })
                }
              />
            </div>
            {/* Mandatory Watermark - Option Removed */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Export Quality (Scale)</Label>
                <span className="text-xs text-slate-500">
                  {exportSettings.quality}x
                </span>
              </div>
              <Slider
                value={[exportSettings.quality]}
                min={1}
                max={5}
                step={1}
                onValueChange={(v) =>
                  setExportSettings({ ...exportSettings, quality: v[0] })
                }
              />
              <p className="text-[10px] text-slate-400">
                Higher scale = Better quality for printing.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowExportDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={exportImage}>Download PNG</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <style jsx global>{`
        @keyframes pulse {
          0% {
            stroke-opacity: 1;
            stroke-width: 3px;
          }
          50% {
            stroke-opacity: 0.5;
            stroke-width: 8px;
          }
          100% {
            stroke-opacity: 1;
            stroke-width: 3px;
          }
        }
      `}</style>
    </div>
  );
};

const ToolBtn = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    title={label}
    className={`p-2 rounded-md transition-all ${active ? "bg-white shadow text-blue-600 ring-1 ring-blue-100" : "text-slate-500 hover:bg-slate-200"}`}
  >
    {icon}
  </button>
);

const ContextBtn = ({ icon, label, onClick, className }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2 hover:bg-slate-50 transition-colors ${className || "text-slate-700"}`}
  >
    {icon} {label}
  </button>
);

export default BubbleDiagramTool;
