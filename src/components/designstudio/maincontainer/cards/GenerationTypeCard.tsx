import { useDispatch, useSelector } from "react-redux";
import { GenerationType } from "../GenerationTypeContainer";
import { RootState } from "@/store/store";
import { updateState } from "@/store/generationStateSlice";
import { clearCanvas, setProductStaging } from "@/store/drawingCanvasSlice";
import { message } from "antd";
import { NoticeType } from "antd/es/message/interface";

const GenerationTypeCard = ({
  typeTitle,
  hoverTitle,
  value,
  imgSrc,
}: GenerationType) => {
  const { template } = useSelector((state: RootState) => state.generationState);
  const dispatch = useDispatch();
  const [messageApi, contextHolder] = message.useMessage();

  const errorToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };
  return (
    <div className="relative" data-type={value}>
      {contextHolder}
      <div
        className={`flex flex-col rounded-lg  ${
          template === value
            ? "shadow-[0px_2px_5.5px_0px_#00000040] border-orange-500 border opacity-100"
            : "shadow-[0px_2px_2px_0px_#00000040] opacity-65"
        } hover:shadow-[0px_2px_5.5px_0px_#00000040] w-[70px] cursor-pointer overflow-hidden hover:opacity-100`}
        onClick={() => {
          if (value === "moodboard-transfer") {
            errorToast("warning", "Comming soon");
          }
          dispatch(clearCanvas());
          dispatch(updateState({ template: value }));
          if (value === "product-staging") {
            dispatch(setProductStaging());
          }
          if (template === "text2image") {
            dispatch(
              updateState({
                beforeImage: "/images/generationstyles/scandinavian.jpeg",
              })
            );
          }
        }}
      >
        <h2 className="rounded-lg py-1 px-2 text-[.65rem] bg-zinc-200 z-10 absolute top-4 left-[-10px] text-center w-[120px] hidden">
          {hoverTitle}
        </h2>

        <img
          src={imgSrc}
          alt={typeTitle}
          width={60}
          height={50}
          style={{ minWidth: "100%", height: "50px" }}
        />

        <div className="p-2 text-center text-[.65rem] flex flex-col items-center justify-center h-[35px]">
          {typeTitle}
        </div>
      </div>
    </div>
  );
};

export default GenerationTypeCard;
