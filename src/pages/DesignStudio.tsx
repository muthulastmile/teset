import PrivateRouteLayout from "@/components/auth/PrivateRouteLayout";
import ExperienceModal from "@/components/designstudio/ExperienceModal";
import FeedBackModal from "@/components/designstudio/FeedBackModal";
import GenerationLeftSideBar from "@/components/designstudio/maincontainer/GenerationLeftSideBar";
import GenerationRightSideBar from "@/components/designstudio/maincontainer/GenerationRightSideBar";
import GenerationSettingContainer from "@/components/designstudio/maincontainer/GenerationSettingContainer";
import GeneratorNavItems from "@/components/designstudio/navbar/GeneratorNavItems";
import NavBar from "@/components/designstudio/navbar/NavBar";
import TutorialVideoModal from "@/components/designstudio/TutorialVideoModal";
import { ImageFile, updateState } from "@/store/generationStateSlice";
import { RootState } from "@/store/store";
import { Segmented } from "antd";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { LikeFilled, DislikeFilled } from "@ant-design/icons";
import styles from "../components/designstudio/designstudio.module.css";
import DrawingCanvas, {
  DrawingCanvasRef,
} from "@/components/common/DrawingCanvas";
import MoveableToolbar from "@/components/common/DrawingCanvas/toolbar";
import { clearCanvas } from "@/store/drawingCanvasSlice";
import { set } from "date-fns";

export default function DesignStudio() {
  const { template, style, photo, beforeImage, input_interior } = useSelector(
    (state: RootState) => state.generationState
  );

  const drawingCanvasRef = useRef<DrawingCanvasRef>();

  const { image, isGenerated } = useSelector(
    (state: RootState) => state.generatedImage
  );

  const { mode, isRetouchEnabled } = useSelector(
    (state: RootState) => state.drawingCanvas
  );
  console.log("mode", mode);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearCanvas());
  }, [dispatch, input_interior, photo]);

  let objectUrl = null;
  let wallObjectUrl = null;

  if (
    template === "floor-ai" ||
    template === "wall-staging" ||
    template === "product-staging"
  ) {
    if (input_interior && typeof input_interior !== "string") {
      wallObjectUrl = URL.createObjectURL(input_interior);
    }
    if (input_interior && typeof input_interior === "string") {
      wallObjectUrl = input_interior;
    }
  } else {
    if (photo && typeof photo !== "string") {
      objectUrl = URL.createObjectURL(photo);
    }
    if (photo && typeof photo === "string") {
      objectUrl = photo;
    }
  }
  
  
  const [isFirstTime, setIsFirstTime] = useState(
    localStorage.getItem("firstTime") ? false : true
  );


  const [showYoutubePopUp, setShowYoutubePopUp] = useState(false);
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);
  const [isPositive, setIsPositive] = useState(true);
  const [feedbackGiven, setIsFeedbackGiven] = useState(false);

  const handleShowYoutubePopUp = () => {
    setIsFirstTime(false);
    setShowYoutubePopUp(true);
    localStorage.setItem("firstTime", "false");
  };

  const handleshowFeedbackPopup = (showPopup: boolean) => {
    if (showPopup) {
      setShowFeedbackPopup(true);
    } else {
      setShowFeedbackPopup(false);
    }
  };

  const handleHideYoutubePopUp = () => {
    setShowYoutubePopUp(false);
  };

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  const handleZoom = (value: string) => {
    if (value === "+") {
      setScale((prevScale) => Math.min(prevScale + 0.1, 3)); // Cap at 3x zoom
    } else if (value === "-") {
      setScale((prevScale) => Math.max(prevScale - 0.1, 0.5)); // Min zoom is 0.5x
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (mode === "drag") {
      setDragging(true);
      setStartPos({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragging && mode === "drag") {
      setPosition({
        x: e.clientX - startPos.x,
        y: e.clientY - startPos.y,
      });
    }
  };

  const handleMouseUp = () => {
    if (mode === "drag") {
      setDragging(false);
    }
  };

  const handleBeforeAfterImageChange = (value: ImageFile) => {
    dispatch(updateState({ photo: value }));
  };

  const renderBeforeAfter = (template: string, image: string[]) => {
    if (image.length < 1) {
      return;
    }
    if (template === "text2image" && image.length === 1) {
      return;
    }
    if (template !== "text2image" && image.length === 1) {
      const options = [
        { label: "Before", value: beforeImage },
        { label: "After", value: image[0] },
      ];

      return (
        <Segmented
          options={options}
          defaultValue={options[1].value}
          onChange={(value) => {
            if (value) {
              handleBeforeAfterImageChange(value);
            }
          }}
        />
      );
    }
    if (image.length >= 2) {
      if (template === "text2image") {
        const options = [
          { label: "1", value: image[0] },
          { label: "2", value: image[1] },
        ];
        if (image.length === 3) {
          options.push({ label: "3", value: image[2] });
        }
        return (
          <Segmented
            options={options}
            onChange={(value) => {
              if (value) {
                handleBeforeAfterImageChange(value);
              }
            }}
          />
        );
      } else {
        const options = [
          { label: "Before", value: beforeImage },
          { label: "After", value: image[0] },
          { label: "2", value: image[1] },
        ];
        if (image.length === 3) {
          options.push({ label: "3", value: image[2] });
        }
        return (
          <Segmented
            options={options}
            defaultValue={options[1].value}
            onChange={(value) => {
              if (value) {
                handleBeforeAfterImageChange(value);
              }
            }}
          />
        );
      }
    }
  };

  return (
    <PrivateRouteLayout>
      <div
        className={`${styles.designstudio} flex flex-col h-[100vh] w-full overflow-hidden`}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        <NavBar>
          <GeneratorNavItems />
        </NavBar>
        <div className="flex-grow relative min-w-full max-h-[92vh] justify-between md:max-h-full flex flex-col gap-0">
          {isRetouchEnabled && <MoveableToolbar />}
          {isFirstTime && <ExperienceModal onClick={handleShowYoutubePopUp} />}
          {showYoutubePopUp && (
            <TutorialVideoModal onClick={handleHideYoutubePopUp} />
          )}
          {showFeedbackPopup && (
            <FeedBackModal
              onFeedback={setIsFeedbackGiven}
              onClick={handleshowFeedbackPopup}
              isPositive={isPositive}
            />
          )}
          <div
            className="flex justify-center items-center w-full md:h-full md:absolute md:top-0 relative min-h-[40%]"
            onMouseDown={handleMouseDown}
            style={{
              cursor: mode === "drag" ? (dragging ? "grabbing" : "grab") : undefined,
            }}
          >
            <DrawingCanvas
              ref={drawingCanvasRef}
              scale={scale}
              setScale={setScale}
              setPosition={setPosition}
              position={position}
              initialImage={
                objectUrl !== null
                  ? objectUrl
                  : template === "wall-staging" && wallObjectUrl !== null
                  ? wallObjectUrl
                  : template === "floor-ai" && wallObjectUrl !== null
                  ? wallObjectUrl
                  : template === "text2image"
                  ? "/images/text-to-image-bg-image.jpeg"
                  : `/images/generationstyles/${style}.jpeg`
              }
              style={{
                width: `${scale * 100}%`,
                height: `${scale * 100}%`,
                maxWidth: `${scale * 100}%`,
                maxHeight: `${scale * 100}%`,
                objectFit: "contain",
                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                transformOrigin: "center",
              }}
              className="ml-0"
            />

            {/* <img
              src={
                objectUrl !== null
                  ? objectUrl
                  : template === "wall-staging" && wallObjectUrl !== null
                  ? wallObjectUrl
                  : template === "floor-ai" && wallObjectUrl !== null
                  ? wallObjectUrl
                  : template === "text2image"
                  ? "/images/text-to-image-bg-image.jpeg"
                  : `/images/generationstyles/${style}.jpeg`
              }
              alt="scandinavian style"
              style={{
                width: `${scale * 100}%`,
                height: `${scale * 100}%`,
                objectFit: "contain",
                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                transformOrigin: "center",
              }}
              // className="lg:ml-[-10.5rem] ml-0"
            /> */}
          </div>
          {template === "text2image" ||
          template === "wall-staging" ||
          template === "floor-ai" ||
          template === "product-staging" ? null : (
            <GenerationLeftSideBar />
          )}

          <GenerationSettingContainer />
          {isGenerated && !feedbackGiven && (
            <div className="absolute left-[80%] bottom-[65%] md:bottom-[6.5rem] md:left-[64%] md:-translate-x-1/2 z-[20] flex gap-x-2 items-center">
              <LikeFilled
                onClick={() => {
                  handleshowFeedbackPopup(true);
                  setIsPositive(true);
                }}
                style={{ color: "#3ec642", fontSize: "18px" }}
                className="cursor-pointer bg-white p-1 rounded-md shadow-lg hover:scale-[1.25]"
              />
              <DislikeFilled
                onClick={() => {
                  handleshowFeedbackPopup(true);
                  setIsPositive(false);
                }}
                style={{ color: "#F1551C", fontSize: "18px" }}
                className="cursor-pointer bg-white p-1 rounded-md shadow-lg hover:scale-[1.25]"
              />
            </div>
          )}
          <GenerationRightSideBar
            getDrawingCanvas={() => {
              return drawingCanvasRef.current?.getBlob();
            }}
          />
          <div className="absolute top-4 lg:left-[20rem] md:left-[5rem] left-2 z-20">
            {renderBeforeAfter(template, image)}
          </div>
          <div className="absolute top-4 lg:right-[30rem] md:right-[20rem] right-6 z-20">
            {["+", "-"].map((option) => (
                <button
                  key={option}
                  onClick={() => handleZoom(option)}
                  className="px-3 py-[0.2rem] mr-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PrivateRouteLayout>
  );
}
