import { RoomType, updateState } from "@/store/generationStateSlice";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";

interface RoomCradProps {
  value: RoomType;
  title: string;
  imageSrc: string;
  alt: string;
}

const RoomCard = ({ value, title, imageSrc, alt }: RoomCradProps) => {
  const { roomType } = useSelector((state: RootState) => state.generationState);
  const dispatch = useDispatch();
  return (
    <div
      className={`flex flex-col items-center justify-center gap-y-2 text-center px-1 py-1 rounded-lg ${
        roomType === value
          ? "shadow-[0px_2px_5.52px_0px_#00000040] opacity-100 contrast-200 border border-orange-500"
          : "shadow-[0px_2px_3px_0px_#00000040] opacity-80"
      } hover:shadow-[0px_2px_5.52px_0px_#00000040] cursor-pointer w-[70px] hover:opacity-100 hover:contrast-200`}
      onClick={() => dispatch(updateState({ roomType: value }))}
    >
      <img src={imageSrc} alt={alt} width={35} height={25} />
      <p className="text-[#43464c] text-[10px]">{title}</p>
    </div>
  );
};

export default RoomCard;
