import { useSelector } from "react-redux";
import Wrapper from "./Wrapper";
import GenerationTypeCard from "./cards/GenerationTypeCard";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

export interface GenerationType {
  typeTitle: string;
  hoverTitle: string;
  value: string;
  imgSrc: string;
}

interface GenerationTypes {
  en: GenerationType[];
  fr: GenerationType[];
  es: GenerationType[];
  ko: GenerationType[];
}

const GenerationTypeContainer = () => {
  const generationTypeList1: GenerationTypes = {
    en: [
      {
        typeTitle: "Text To Design",
        hoverTitle: "Convert text to visuals",
        value: "text2image",
        imgSrc: "/images/newText2Design.png",
      },
      {
        typeTitle: "Redecoration",
        hoverTitle: "New design ideas",
        value: "redecoration",
        imgSrc: "/images/newRedecoration.png",
      },
      {
        typeTitle: "Home Staging",
        hoverTitle: "Stage empty spaces",
        value: "staging",
        imgSrc:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      },
      {
        typeTitle: "Sketch AI",
        hoverTitle: "Transform sketches into vibrant 2D images",
        value: "sketch",
        imgSrc: "/images/newSketch.png",
      },
    ],
    fr: [
      {
        typeTitle: "Texte en Design",
        hoverTitle: "Convertir du texte en visuels",
        value: "text2image",
        imgSrc: "/images/text-to-image.png",
      },
      {
        typeTitle: "Redécoration",
        hoverTitle: "Nouvelles idées de design",
        value: "redecoration",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "Mise en Scène",
        hoverTitle: "Mettre en scène des espaces vides",
        value: "staging",
        imgSrc: "/images/home-staging.png",
      },
      {
        typeTitle: "Sketch AI",
        hoverTitle: "Transformer des croquis en images 2D vibrantes",
        value: "sketch",
        imgSrc: "/images/sketch.png",
      },
    ],
    es: [
      {
        typeTitle: "Texto a Diseño",
        hoverTitle: "Convertir texto en imágenes",
        value: "text2image",
        imgSrc: "/images/text-to-image.png",
      },
      {
        typeTitle: "Redecoración",
        hoverTitle: "Nuevas ideas de diseño",
        value: "redecoration",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "Escenificación",
        hoverTitle: "Escenificar espacios vacíos",
        value: "staging",
        imgSrc: "/images/home-staging.png",
      },
      {
        typeTitle: "Sketch AI",
        hoverTitle: "Transformar bocetos en imágenes 2D vibrantes",
        value: "sketch",
        imgSrc: "/images/sketch.png",
      },
    ],
    ko: [
      {
        typeTitle: "텍스트 디자인",
        hoverTitle: "텍스트를 시각화로 변환",
        value: "text2image",
        imgSrc: "/images/text-to-image.png",
      },
      {
        typeTitle: "재장식",
        hoverTitle: "새로운 디자인 아이디어",
        value: "redecoration",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "홈 스테이징",
        hoverTitle: "빈 공간을 연출",
        value: "staging",
        imgSrc: "/images/home-staging.png",
      },
      {
        typeTitle: "스케치 AI",
        hoverTitle: "스케치를 생생한 2D 이미지로 변환",
        value: "sketch",
        imgSrc: "/images/sketch.png",
      },
    ],
  };

  const generationTypeList2: GenerationTypes = {
    en: [
      {
        typeTitle: "Moodboard transfer",
        hoverTitle: "Create background of products",
        value: "moodboard-transfer",
        imgSrc: "/images/moodboard-transfer.jpeg",
      },
      {
        typeTitle: "Wall AI",
        hoverTitle: "Create the best flooring layout...",
        value: "wall-staging",
        imgSrc: "/images/newWallAI.png",
      },
      {
        typeTitle: "Floor AI",
        hoverTitle: "Integrate the new Floor AI feature....",
        value: "floor-ai",
        imgSrc: "/images/newFloor.png",
      },
      {
        typeTitle: "Product Staging",
        hoverTitle: "Add the new Product Staging feature...",
        value: "product-staging",
        imgSrc: "/images/product-staging.jpeg",
      },
    ],
    fr: [
      {
        typeTitle: "Transfert de moodboard",
        hoverTitle: "Créer un arrière-plan pour les produits",
        value: "moodboard-transfer",
        imgSrc: "/images/text-to-image.png",
      },
      {
        typeTitle: "Mur AI",
        hoverTitle: "Créer la meilleure disposition de revêtement de sol...",
        value: "wall-staging",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "AI Sol",
        hoverTitle: "Intégrez la nouvelle fonctionnalité AI Sol....",
        value: "floor-ai",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "Mise en scène de produit",
        hoverTitle:
          "Ajoutez la nouvelle fonctionnalité de mise en scène de produit...",
        value: "product-staging",
        imgSrc: "/images/redecoration.png",
      },
    ],
    es: [
      {
        typeTitle: "Transferencia de moodboard",
        hoverTitle: "Crear fondo para los productos",
        value: "moodboard-transfer",
        imgSrc: "/images/text-to-image.png",
      },
      {
        typeTitle: "Pared AI",
        hoverTitle: "Crear la mejor distribución del suelo...",
        value: "wall-staging",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "IA de Suelo",
        hoverTitle: "Integra la nueva función de IA de Suelo....",
        value: "floor-ai",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "Escenificación de Producto",
        hoverTitle: "Añade la nueva función de escenificación de producto...",
        value: "product-staging",
        imgSrc: "/images/redecoration.png",
      },
    ],
    ko: [
      {
        typeTitle: "제품 연출",
        hoverTitle: "무드보드 전송",
        value: "moodboard-transfer",
        imgSrc: "/images/text-to-image.png",
      },
      {
        typeTitle: "벽 AI",
        hoverTitle: "최상의 바닥 배치를 생성...",
        value: "wall-staging",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "바닥 AI",
        hoverTitle: "새로운 바닥 AI 기능을 통합하세요....",
        value: "floor-ai",
        imgSrc: "/images/redecoration.png",
      },
      {
        typeTitle: "제품 연출",
        hoverTitle: "새로운 제품 연출 기능을 추가하세요...",
        value: "product-staging",
        imgSrc: "/images/redecoration.png",
      },
    ],
  };
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <Wrapper>
      <div className="flex md:flex-col gap-4 flex-wrap justify-between">
        <div className="flex gap-2 justify-between sm:w-auto w-full flex-wrap">
          {generationTypeList1[language as Language].map(
            ({ typeTitle, hoverTitle, value }, indx) => (
              <GenerationTypeCard
                key={typeTitle}
                typeTitle={typeTitle}
                value={value}
                hoverTitle={hoverTitle}
                imgSrc={generationTypeList1.en[indx].imgSrc}
              />
            )
          )}
        </div>
        <div className="flex gap-2 justify-between sm:w-auto w-full flex-wrap">
          {generationTypeList2[language as Language].map(
            ({ typeTitle, hoverTitle, value }, indx) => (
              <GenerationTypeCard
                key={typeTitle}
                typeTitle={typeTitle}
                value={value}
                hoverTitle={hoverTitle}
                imgSrc={generationTypeList2.en[indx].imgSrc}
              />
            )
          )}
        </div>
      </div>
    </Wrapper>
  );
};

export default GenerationTypeContainer;
