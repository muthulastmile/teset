import { LineData } from "@/components/common/DrawingCanvas";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ImageOrPrompt, RetouchModeType } from "./generationStateSlice";

export interface DrawingCanvasSlice {
  brushSize: number;
  brushColor: string;
  mode: "eraser" | "brush" | "drag";
  lines: LineData[];
  history: LineData[][];
  redoStack: LineData[][];
  isRetouchEnabled: boolean;
  retouch_mode: RetouchModeType;
  retouch_replace_image_or_prompt: ImageOrPrompt;
}

const initialState: DrawingCanvasSlice = {
  history: [],
  lines: [],
  redoStack: [],
  mode: "drag",
  brushColor: "rgba(65, 32, 169, 0.4)",
  brushSize: 50,
  isRetouchEnabled: false,
  retouch_mode: 'remove_object',
  retouch_replace_image_or_prompt: 'image_staging',
};

const drawingSlice = createSlice({
  name: "drawingSlice",
  initialState,
  reducers: {
    closeRetouch() {
      return initialState
    },
    toggleRetouch(state) {
      const newIsRetouchEnabled = !state.isRetouchEnabled;
      return {
        ...state,
        history: [],
        lines: [],
        redoStack: [],
        mode: newIsRetouchEnabled ? "brush" : "drag",
        isRetouchEnabled: newIsRetouchEnabled,
        retouch_mode: 'remove_object',
        retouch_replace_image_or_prompt: 'image_staging'
      };
    },
    setProductStaging(state) {
      return {
        ...state,
        history: [],
        lines: [],
        redoStack: [],
        mode: "brush",
        isRetouchEnabled: true,
        retouch_mode: 'replace_object',
        retouch_replace_image_or_prompt: 'image_staging',
      };
    },
    addLine(state, action: PayloadAction<LineData>) {
      return {
        ...state,
        history: [...state.history, [...state.lines]],
        lines: [...state.lines, action.payload],
        redoStack: [],
      };
    },
    updateLastLine(state, action: PayloadAction<number[]>) {
      if (state.lines.length > 0) {
        const updatedLines = [...state.lines];
        updatedLines[updatedLines.length - 1] = {
          ...updatedLines[updatedLines.length - 1],
          points: [
            ...(updatedLines?.[updatedLines.length - 1]?.points ?? []),
            ...action.payload,
          ],
        };
        return {
          ...state,
          lines: updatedLines,
        };
      }
      return state;
    },
    undo(state) {
      if (state.history.length === 0) {
        return state;
      }
      return {
        ...state,
        lines: state.history[state.history.length - 1],
        history: state.history.slice(0, -1),
        redoStack: [[...state.lines], ...state.redoStack],
      };
    },
    redo(state) {
      if (state.redoStack.length === 0) {
        return state;
      }
      return {
        ...state,
        history: [...state.history, state.lines],
        lines: state.redoStack[0],
        redoStack: state.redoStack.slice(1),
      };
    },
    clearCanvas(state) {
      return {
        ...state,
        history: [],
        lines: [],
        redoStack: [],
      };
    },
    updateLines(state, action: PayloadAction<LineData[]>) {
      return { ...state, lines: action.payload };
    },
    updateDrawingCanvas(
      state,
      action: PayloadAction<Partial<DrawingCanvasSlice>>
    ) {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  updateDrawingCanvas,
  updateLastLine,
  addLine,
  clearCanvas,
  redo,
  undo,
  updateLines,
  closeRetouch,
  toggleRetouch,
  setProductStaging,
} = drawingSlice.actions;
export default drawingSlice.reducer;
