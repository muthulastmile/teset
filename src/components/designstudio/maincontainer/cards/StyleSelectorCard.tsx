import { updateState } from '@/store/generationStateSlice';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';

const StyleSelectorCard = ({
  generationStyle,
}: {
  generationStyle: string;
}) => {
  const { style, template, furnitureStyle } = useSelector(
    (state: RootState) => state.generationState
  );
  const dispatch = useDispatch();
  return (
    <div
      className={`relative md:rounded-lg overflow-hidden bg-black md:bg-transparent flex justify-center items-center p-3 md:p-0 ${
        generationStyle === style || generationStyle === furnitureStyle
          ? 'border-2 border-white'
          : ''
      } cursor-pointer md:min-h-[100px] min-h-[auto] md:!w-[130px] !min-w-[100px] md:!min-w-[auto]`}
      onClick={() => {
        if (template === 'furniture-staging') {
          dispatch(updateState({ furnitureStyle: generationStyle }));
        } else {
          dispatch(updateState({ style: generationStyle }));
        }
      }}
    >
      {template === 'furniture-staging' ? (
        <img
          src={`/images/generationfurniturestyles/furniture-${generationStyle
            .toLocaleLowerCase()
            .replace(/ /g, '-')
            .replace(/'/g, '')}.png`}
          alt={`${generationStyle} style`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter:
              furnitureStyle === generationStyle
                ? 'brightness(1)'
                : 'brightness(0.6)',
          }}
          className="!hidden md:!block"
        />
      ) : (
        <img
          src={`/images/generationstyles/${generationStyle}.jpeg`}
          alt={`${generationStyle} style`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter:
              style === generationStyle ? 'brightness(1)' : 'brightness(0.6)',
          }}
          className="!hidden md:!block"
        />
      )}
      <p className="md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 text-white font-bold text-center text-xs md:text-base">
        {generationStyle.toUpperCase()}
      </p>
    </div>
  );
};

export default StyleSelectorCard;
