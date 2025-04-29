import StyleSelectorCard from './cards/StyleSelectorCard';
import styles from './generation.module.css';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

const GenerationLeftSideBar = () => {
  const { template } = useSelector((state: RootState) => state.generationState);
  const generationStyles: string[] = [
    'scandinavian',
    'christmas',
    'japandi',
    'eclectic',
    'minimalist',
    'futuristic',
    'boheimian',
    'parisian',
    'random',
    'industrial-chic',
    'zen',
    'oasis',
  ];

  const generationFurnitureStyles: string[] = [
    'Color Burst',
    // 'Bohemian Dream',
    'Starry Display',
    'Magical Wood Land',
    "Toyo Ito's",
    'Cloud Pavilion',
    'Retro-future',
    'Zen garden',
    "Gaudi's Nature",
    'Quantum Realm',
    'Glowing Ecosystem',
    'Fairy Tale',
    'Martian Habitat',
  ];
  const styleList: string[] =
    template === 'furniture-staging'
      ? generationFurnitureStyles
      : generationStyles;
  return (
    <div
      className={`w-full md:w-[auto] overflow-y-hidden overflow-x-scroll flex md:flex-col md:gap-y-2 gap-x-2 md:pr-1 md:absolute md:left-1 md:top-16 md:h-[calc(100%-60px)] min-h-[4%] md:overflow-y-scroll ${styles.options_container} z-10`}
    >
      {styleList.map((style) => (
        <StyleSelectorCard key={style} generationStyle={style} />
      ))}
    </div>
  );
};

export default GenerationLeftSideBar;
