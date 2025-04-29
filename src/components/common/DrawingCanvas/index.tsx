import React, {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Stage, Layer, Image, Line } from "react-konva";
import Konva from "konva";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { addLine, updateLastLine } from "@/store/drawingCanvasSlice";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export interface LineData {
  points: number[];
  erase: boolean;
  strokeWidth: number;
  strokeColor: string;
}

export interface DrawingCanvasRef {
  getBlob: () => Promise<Blob>;
}

interface DrawingCanvasProps {
  scale?: number;
  setScale: (value: number) => void;
  setPosition: (value: { x: number; y: number }) => void;
  position?: { x: number; y: number };
  width?: number;
  height?: number;
  initialImage?: string;
  brushSize?: number;
  brushColor?: string;
  onDraw?: (lines: LineData[]) => void;
  onErase?: (lines: LineData[]) => void;
  style?: React.HTMLAttributes<HTMLDivElement>["style"];
  className?: React.HTMLAttributes<HTMLDivElement>["className"];
}

const DrawingCanvas = forwardRef(
  (
    {
      width = 800,
      height = 600,
      initialImage,
      onDraw,
      onErase,
      style,
      className,
      setPosition,
      setScale,
    }: DrawingCanvasProps,
    ref
  ) => {
    const [canvasSize, setCanvasSize] = useState({ width, height });
    const [image, setImage] = useState<HTMLImageElement | null>(null);

    const isMobile = useMediaQuery("(max-width: 768px)");

    useEffect(() => {
      const isVertical = image && image.height > image.width;

      if (isVertical) {
        const designAreaHeight = window.innerHeight - (isMobile ? 326 : 0);
        const designAreaWidth = window.innerWidth - (isMobile ? 0 : 375);
        const imageWidth = image?.width ?? designAreaWidth;
        const imageHeight = image?.height ?? designAreaHeight;
        const posy = (designAreaHeight - imageHeight - (isMobile ? 0 : 62)) / 2;
        const posx = (designAreaWidth - imageWidth) / 2;
        setPosition({ y: posy, x: posx });
        setScale(1);
      } else {
        const designAreaWidth = window.innerWidth - (isMobile ? 0 : 375);
        const imageWidth = image?.width ?? designAreaWidth;

        const result = designAreaWidth / imageWidth;
        setScale(result * 0.75);
      }
    }, [image, setScale, isMobile, setPosition]);

    // Add new useEffect for handling window resize
    useEffect(() => {
      const handleResize = () => {
        if (image) {
          const designAreaWidth = window.innerWidth - (isMobile ? 100: 400);
          setScale(designAreaWidth / image.width * 0.75);
        }
      };

      window.addEventListener('resize', handleResize);
      handleResize(); // Initial call

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }, [image, isMobile]);

    const dispatch = useDispatch();
    const { brushColor, brushSize, mode, lines } = useSelector(
      (state: RootState) => state.drawingCanvas
    );

    const [isDrawing, setIsDrawing] = useState(false);

    const stageRef = useRef<Konva.Stage | null>(null);
    const drawingLayerRef = useRef<Konva.Layer | null>(null);
    const backgroundLayerRef = useRef<Konva.Layer | null>(null);

    useEffect(() => {
      if (initialImage) {
        const img = new window.Image();
        img.src = initialImage;
        img.onload = () => setImage(img);
      }
    }, [initialImage]);

    useEffect(() => {
      if (image) {
        setCanvasSize({
          width: image.width,
          height: image.height,
        });
      }
    }, [image, width, height]);

    useImperativeHandle(ref, () => ({
      getBlob: () =>
        new Promise((resolve) => {
          const stageClone = stageRef.current?.clone();
          if (!stageClone) {
            return;
          }

          const clonedBgLayer = stageClone
            .getLayers()
            .find((item) => item.id() === "backgroundLayer");
          if (!clonedBgLayer) {
            return;
          }
          const bgRect = new Konva.Rect({
            width: stageClone.width(),
            height: stageClone.height(),
            fill: "black",
          });

          clonedBgLayer.add(bgRect);
          clonedBgLayer.moveToBottom();
          clonedBgLayer.draw();

          const clonedDrawingLayer = stageClone
            .getLayers()
            .find((item) => item.id() === "drawingLayer");

          clonedDrawingLayer?.getChildren().forEach((shape) => {
            shape.setAttr("stroke", "white");
          });
          clonedDrawingLayer?.draw();

          stageClone?.toBlob({
            // pixelRatio: (image?.width ?? 1) / (image?.height ?? 1),
            callback(blob) {
              resolve(blob);
            },
          });
        }),
    }));

    const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (!["brush", "eraser"].includes(mode)) {
        return;
      }

      const stage = e.target.getStage();
      if (!stage) return;

      const pos = stage.getPointerPosition();
      if (!pos) return;

      setIsDrawing(true);

      const newLine: LineData = {
        points: [pos.x, pos.y],
        erase: mode === "eraser",
        strokeWidth: brushSize,
        strokeColor: mode === "eraser" ? "white" : brushColor,
      };
      dispatch(addLine(newLine));
    };

    const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (!["brush", "eraser"].includes(mode)) {
        return;
      }

      if (!isDrawing) return;

      const stage = e.target.getStage();
      if (!stage) return;

      const point = stage.getPointerPosition();
      if (!point) return;

      dispatch(updateLastLine([point.x, point.y]));
    };

    const handleMouseUp = () => {
      if (!["brush", "eraser"].includes(mode)) {
        return;
      }
      setIsDrawing(false);
      if (mode === "eraser" && onErase) {
        onErase(lines);
      } else if (mode === "drag" && onDraw) {
        onDraw(lines);
      }
    };

    return (
      <Stage
        width={canvasSize.width}
        height={canvasSize.height}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment

        ref={stageRef}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment

        onMouseDown={handleMouseDown}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment

        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          cursor:
            mode === "eraser"
              ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${
                  brushSize * 2
                }' height='${brushSize}' viewBox='0 0 24 24' fill='none' stroke='%23000000' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'%3E%3Cpath d='m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L11 23'/%3E%3Cpath d='M22 21H7'/%3E%3Cpath d='m5 11 9 9'/%3E%3C/svg%3E") 16 16, auto`
              : mode === "brush"
              ? "crosshair"
              : undefined,

          ...style,
        }}
        className={className}
      >
        <Layer ref={backgroundLayerRef} id="backgroundLayer">
          {image && (
            <Image
              image={image}
              width={canvasSize.width}
              height={canvasSize.height}
            />
          )}
        </Layer>
        <Layer ref={drawingLayerRef} id="drawingLayer">
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke={line.strokeColor}
              strokeWidth={line.strokeWidth}
              tension={1}
              lineJoin="round"
              lineCap="round"
              globalCompositeOperation={
                line.erase ? "destination-out" : "source-over"
              }
            />
          ))}
        </Layer>
      </Stage>
    );
  }
);

export default DrawingCanvas;
