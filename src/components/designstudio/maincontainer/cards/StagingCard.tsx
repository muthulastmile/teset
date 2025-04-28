import { ImageOrPrompt, updateState } from '@/store/generationStateSlice';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';

const StagingCard = ({
  title,
  value,
}: {
  title: string;
  value: ImageOrPrompt;
}) => {
  const { image_or_prompt } = useSelector(
    (state: RootState) => state.generationState
  );
  const dispatch = useDispatch();
  return (
    <p
      className={`text-sm  ${
        image_or_prompt === value ? 'text-zinc-950' : 'text-zinc-600'
      } cursor-pointer hover:text-zinc-950`}
      onClick={() => dispatch(updateState({ image_or_prompt: value }))}
    >
      {title}
    </p>
  );
};

export default StagingCard;
