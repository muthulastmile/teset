import { updateState } from '@/store/generationStateSlice';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';

const RenderCard = ({ title, value }: { title: string; value: number }) => {
  const { render } = useSelector((state: RootState) => state.generationState);
  const dispatch = useDispatch();
  return (
    <p
      className={`text-sm  ${
        value === render ? 'text-zinc-950' : 'text-zinc-600'
      } cursor-pointer hover:text-zinc-950`}
      onClick={() => dispatch(updateState({ render: value }))}
    >
      {title}
    </p>
  );
};

export default RenderCard;
