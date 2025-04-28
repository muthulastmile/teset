"use client";

import { Button } from "@/components/ui/button";
import { Brush, Eraser, RotateCcw, RotateCw } from "lucide-react";

interface ToolbarProps {
  onToolChange: (tool: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  activeTool: string;
  canUndo: boolean;
  canRedo: boolean;
}

export default function Toolbar({
  onToolChange,
  onUndo,
  onRedo,
  activeTool,
  canUndo,
  canRedo,
}: ToolbarProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <Button
        variant={activeTool === "brush" ? "default" : "secondary"}
        size="sm"
        onClick={() => onToolChange("brush")}
      >
        <Brush className="h-4 w-4 mr-2" />
        Brush
      </Button>

      <Button
        variant={activeTool === "eraser" ? "default" : "secondary"}
        size="sm"
        onClick={() => onToolChange("eraser")}
      >
        <Eraser className="h-4 w-4 mr-2" />
        Eraser
      </Button>

      <div className="ml-auto flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onUndo}
          disabled={!canUndo}
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Undo
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onRedo}
          disabled={!canRedo}
        >
          <RotateCw className="h-4 w-4 mr-2" />
          Redo
        </Button>
      </div>
    </div>
  );
}
