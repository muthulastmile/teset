import { RootState } from '@/store/store';
import { useSelector } from 'react-redux';

interface ColorCardProps {
  colorList: string[];
  onClick: () => void;
  value: string;
}

const ColorCrad = ({ colorList, onClick, value }: ColorCardProps) => {
  const { color } = useSelector((state: RootState) => state.generationState);
  return (
    <div
      className={`flex gap-x-2 justify-center hover:shadow-[0px_2px_5.52px_0px_#00000040] cursor-pointer p-1 rounded-3xl ${
        color === value
          ? 'opacity-100 contrast-150 shadow-[0px_2px_5.52px_0px_#00000040]'
          : 'opacity-55'
      } hover:opacity-100 shadow-[0px_2px_3px_0px_#00000040] hover:contrast-150`}
      onClick={onClick}
    >
      {colorList.map((color) => {
        return (
          <div
            key={color}
            style={{ backgroundColor: `${color}` }}
            className={`rounded-full w-[14px] h-[14px]`}
          ></div>
        );
      })}
    </div>
  );
};

export default ColorCrad;
