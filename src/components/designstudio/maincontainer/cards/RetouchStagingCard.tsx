import { updateDrawingCanvas } from "@/store/drawingCanvasSlice";
import { ImageOrPrompt } from "@/store/generationStateSlice";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";

export const RetouchReplaceStagingCard = ({
  title,
  value,
}: {
  title: string;
  value: ImageOrPrompt;
}) => {
  const { retouch_replace_image_or_prompt } = useSelector(
    (state: RootState) => state.drawingCanvas
  );
  const dispatch = useDispatch();
  return (
    <p
      className={`text-sm  ${
        retouch_replace_image_or_prompt === value
          ? "text-zinc-950"
          : "text-zinc-600"
      } cursor-pointer hover:text-zinc-950`}
      onClick={() =>
        dispatch(
          updateDrawingCanvas({ retouch_replace_image_or_prompt: value })
        )
      }
    >
      {title}
    </p>
  );
};
