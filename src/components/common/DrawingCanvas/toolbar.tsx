"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import {
  Undo2,
  Redo2,
  Eraser,
  GripHorizontal,
  Brush,
  Hand,
  StickyNote,
  XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "antd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  clearCanvas,
  DrawingCanvasSlice,
  redo,
  toggleRetouch,
  undo,
  updateDrawingCanvas,
} from "@/store/drawingCanvasSlice";
import { getGradientColor } from "@/lib/utils/slider";

export default function MoveableToolbar() {
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const toolbarRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch();
  const { mode, brushSize } = useSelector(
    (state: RootState) => state.drawingCanvas
  );

  // Handle mouse down on the drag handle
  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  // Handle touch start for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setDragOffset({
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    });
  };

  // Handle mouse movement during drag
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setPosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y,
        });
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches.length > 0) {
        const touch = e.touches[0];
        setPosition({
          x: touch.clientX - dragOffset.x,
          y: touch.clientY - dragOffset.y,
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    // Add event listeners
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleMouseUp);

    // Clean up event listeners
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  // Handle undo action
  const handleUndo = () => {
    dispatch(undo());
  };

  // Handle redo action
  const handleRedo = () => {
    dispatch(redo());
  };

  const handleClose = () => {
    dispatch(toggleRetouch());
  };

  // Handle tool selection
  const handleToolSelect = (mode: DrawingCanvasSlice["mode"]) => {
    dispatch(
      updateDrawingCanvas({
        mode,
      })
    );
  };

  const handleClearAll = () => {
    dispatch(clearCanvas());
  };

  // Handle size change
  const handleSizeChange = (value: number) => {
    dispatch(
      updateDrawingCanvas({
        brushSize: value,
      })
    );
  };

  return (
    <Card
      ref={toolbarRef}
      className={cn(
        "bg-white fixed flex items-center gap-2 p-2 shadow-lg z-50 select-none",
        isDragging && "cursor-grabbing"
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <TooltipProvider delayDuration={300}>
        <Button variant="ghost" size="icon" onClick={handleClose}>
          <XIcon className="h-4 w-4" />
        </Button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={handleUndo}>
              <Undo2 className="h-4 w-4" />
              <span className="sr-only">Undo</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Undo</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={handleRedo}>
              <Redo2 className="h-4 w-4" />
              <span className="sr-only">Redo</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Redo</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={mode === "drag" ? "default" : "ghost"}
              size="icon"
              onClick={() => handleToolSelect("drag")}
            >
              <Hand className="h-4 w-4" />
              <span className="sr-only">Hand</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Panning Tool</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={mode === "brush" ? "default" : "ghost"}
              size="icon"
              onClick={() => handleToolSelect("brush")}
            >
              <Brush className="h-4 w-4" />
              <span className="sr-only">Brush</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Brush</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={mode === "eraser" ? "default" : "ghost"}
              size="icon"
              onClick={() => handleToolSelect("eraser")}
            >
              <Eraser className="h-4 w-4" />
              <span className="sr-only">Eraser</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Eraser</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={"ghost"}
              size="icon"
              onClick={() => handleClearAll()}
            >
              <StickyNote className="h-4 w-4" />
              <span className="sr-only">Clear All</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Clear All</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <div className="w-24 px-2">
        <Slider
          value={brushSize}
          min={30}
          max={90}
          step={1}
          onChange={(e) => handleSizeChange(e)}
          aria-label="Size"
          trackStyle={{
            background: `linear-gradient(to right, ${getGradientColor(
              0
            )} 0%, ${getGradientColor((brushSize / 50) * 100)} 100%)`,
          }}
        />
      </div>
      {/* <div className="text-xs text-muted-foreground w-6">{brushSize}px</div> */}

      <div
        className="flex items-center justify-center p-1 cursor-grab rounded hover:bg-muted"
        onMouseDown={handleDragStart}
        onTouchStart={handleTouchStart}
      >
        <GripHorizontal className="h-4 w-4 text-muted-foreground" />
      </div>
    </Card>
  );
}
