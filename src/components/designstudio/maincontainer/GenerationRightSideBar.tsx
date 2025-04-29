import GenerationTypeContainer from "./GenerationTypeContainer";
import TextArea from "antd/es/input/TextArea";
import GenerationDropDown from "./GenerationDropDown";
import {
  CollapseProps,
  message,
  Radio,
  Segmented,
  Switch,
  Tooltip,
} from "antd";
import RoomCard from "./cards/RoomCard";
import ColorCrad from "./cards/ColorCrad";
import RenderCard from "./cards/RenderCard";
import styles from "./generation.module.css";
import SliderCrad from "./cards/SliderCrad";
import GenerateBtn from "./GenerateBtn";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import StagingCard from "./cards/StagingCard";
import {
  ImageOrPrompt,
  RoomType,
  updateState,
} from "@/store/generationStateSlice";
import { ChangeEvent, useRef, useState } from "react";
import { Language } from "@/store/languageSlice";
import { updateDrawingCanvas } from "@/store/drawingCanvasSlice";
import { Eraser, Replace } from "lucide-react";
import { Label } from "@/components/ui/label";
import PromptTextArea from "./PromptTextArea";
import { ThunderboltFilled, ThunderboltOutlined } from "@ant-design/icons";
import { NoticeType } from "antd/es/message/interface";

interface CardHeader {
  en: {
    label: string;
  };
  fr: {
    label: string;
  };
  ko: {
    label: string;
  };
  es: {
    label: string;
  };
}
interface RoomCardData {
  value: RoomType;
  title: string;
  imgSrc: string;
  alt: string;
}
interface RenderCardsData {
  value: number;
  title: string;
}
interface RoomCardDatas {
  en: RoomCardData[];
  fr: RoomCardData[];
  es: RoomCardData[];
  ko: RoomCardData[];
}
interface RenderCardsDatas {
  en: RenderCardsData[];
  fr: RenderCardsData[];
  es: RenderCardsData[];
  ko: RenderCardsData[];
}

const roomCardHeader: CardHeader = {
  en: {
    label: "Select Room Type",
  },
  fr: {
    label: "Sélectionner le Type de Pièce",
  },
  es: {
    label: "Seleccionar Tipo de Habitación",
  },
  ko: {
    label: "방 유형 선택",
  },
};

const roomCardsData: RoomCardDatas = {
  en: [
    {
      value: "living_room",
      title: "Living Room",
      imgSrc: "/images/living-room-icon.png",
      alt: "Living Room",
    },
    {
      value: "kitchen",
      title: "Kitchen",
      imgSrc: "/images/kitchen-icon.png",
      alt: "Kitchen",
    },
    {
      value: "bedroom",
      title: "Bedroom",
      imgSrc: "/images/bedroom-icon.png",
      alt: "Bedroom",
    },
    {
      value: "kids_room",
      title: "Kids Room",
      imgSrc: "/images/kidsroom-icon.png",
      alt: "Kids Room",
    },
    {
      value: "dining_room",
      title: "Dining Room",
      imgSrc: "/images/dining-room-icon.png",
      alt: "Dining Room",
    },
    {
      value: "home_office",
      title: "Home Office",
      imgSrc: "/images/office-icon.png",
      alt: "Home Office",
    },
    {
      value: "game_room",
      title: "Game Room",
      imgSrc: "/images/gameroom-icon.png",
      alt: "Game Room",
    },
    {
      value: "bath_room",
      title: "Bath Room",
      imgSrc: "/images/bathroom-icon.png",
      alt: "Bath Room",
    },
  ],
  fr: [
    {
      value: "living_room",
      title: "Salon",
      imgSrc: "/images/living-room-icon.png",
      alt: "Salon",
    },
    {
      value: "kitchen",
      title: "Cuisine",
      imgSrc: "/images/kitchen-icon.png",
      alt: "Cuisine",
    },
    {
      value: "bedroom",
      title: "Chambre",
      imgSrc: "/images/bedroom-icon.png",
      alt: "Chambre",
    },
    {
      value: "kids_room",
      title: "Chambre d'enfant",
      imgSrc: "/images/kidsroom-icon.png",
      alt: "Chambre d'enfant",
    },
    {
      value: "dining_room",
      title: "Salle à manger",
      imgSrc: "/images/dining-room-icon.png",
      alt: "Salle à manger",
    },
    {
      value: "home_office",
      title: "Bureau à domicile",
      imgSrc: "/images/office-icon.png",
      alt: "Bureau à domicile",
    },
    {
      value: "game_room",
      title: "Salle de jeux",
      imgSrc: "/images/gameroom-icon.png",
      alt: "Salle de jeux",
    },
    {
      value: "bath_room",
      title: "Salle de bain",
      imgSrc: "/images/bathroom-icon.png",
      alt: "Salle de bain",
    },
  ],
  es: [
    {
      value: "living_room",
      title: "Sala de estar",
      imgSrc: "/images/living-room-icon.png",
      alt: "Sala de estar",
    },
    {
      value: "kitchen",
      title: "Cocina",
      imgSrc: "/images/kitchen-icon.png",
      alt: "Cocina",
    },
    {
      value: "bedroom",
      title: "Dormitorio",
      imgSrc: "/images/bedroom-icon.png",
      alt: "Dormitorio",
    },
    {
      value: "kids_room",
      title: "Habitación infantil",
      imgSrc: "/images/kidsroom-icon.png",
      alt: "Habitación infantil",
    },
    {
      value: "dining_room",
      title: "Comedor",
      imgSrc: "/images/dining-room-icon.png",
      alt: "Comedor",
    },
    {
      value: "home_office",
      title: "Oficina en casa",
      imgSrc: "/images/office-icon.png",
      alt: "Oficina en casa",
    },
    {
      value: "game_room",
      title: "Sala de juegos",
      imgSrc: "/images/gameroom-icon.png",
      alt: "Sala de juegos",
    },
    {
      value: "bath_room",
      title: "Baño",
      imgSrc: "/images/bathroom-icon.png",
      alt: "Baño",
    },
  ],
  ko: [
    {
      value: "living_room",
      title: "거실",
      imgSrc: "/images/living-room-icon.png",
      alt: "거실",
    },
    {
      value: "kitchen",
      title: "주방",
      imgSrc: "/images/kitchen-icon.png",
      alt: "주방",
    },
    {
      value: "bedroom",
      title: "침실",
      imgSrc: "/images/bedroom-icon.png",
      alt: "침실",
    },
    {
      value: "kids_room",
      title: "어린이 방",
      imgSrc: "/images/kidsroom-icon.png",
      alt: "어린이 방",
    },
    {
      value: "dining_room",
      title: "식당",
      imgSrc: "/images/dining-room-icon.png",
      alt: "식당",
    },
    {
      value: "home_office",
      title: "홈 오피스",
      imgSrc: "/images/office-icon.png",
      alt: "홈 오피스",
    },
    {
      value: "game_room",
      title: "게임방",
      imgSrc: "/images/gameroom-icon.png",
      alt: "게임방",
    },
    {
      value: "bath_room",
      title: "욕실",
      imgSrc: "/images/bathroom-icon.png",
      alt: "욕실",
    },
  ],
};

const colorCardHeader: CardHeader = {
  en: {
    label: "Select Color Palette",
  },
  fr: {
    label: "Sélectionner la Palette de Couleurs",
  },
  es: {
    label: "Seleccionar Paleta de Colores",
  },
  ko: {
    label: "색상 팔레트 선택",
  },
};

const colorCardsData = [
  {
    value: "warm_colors",
    title: "warm_colors",
    colorList: ["#ff6347", "#ffa07a", "#ffd700"],
  },
  {
    value: "pink_colors",
    title: "pink",
    colorList: ["#ff69b4", "#ffc0cb", "#ffb6c1"],
  },
  {
    value: "black_white_colors",
    title: "balck&white",
    colorList: ["#000000", "#808080", "#fef5ea"],
  },
  {
    value: "neutral_colors",
    title: "neutral",
    colorList: ["#50c878", "#808000", "#806000"],
  },
];
const colorCardsData2 = [
  {
    value: "metallic_colors",
    title: "metalic",
    colorList: ["#c0c0c0", "#d4af37", "#ffd700"],
  },
  {
    value: "jewel_colors",
    title: "Jewel",
    colorList: ["#800080", "#00ced1", "#ff4500"],
  },
  {
    value: "natural_wood_colors",
    title: "Natural Wood",
    colorList: ["#8b4513", "#a0522d", "#d2691e"],
  },
  {
    value: "marrons",
    title: "Marrons",
    colorList: ["#ffc0cb", "#87ceeb", "#ffd700"],
  },
];
const colorCardsData3 = [
  {
    value: "liveful",
    title: "Liveful",
    colorList: ["#8b4513", "#bdb76b", "#483c32"],
  },
  {
    value: "teal_colors",
    title: "teal",
    colorList: ["#008080", "#4682b4", "#00ced1"],
  },
];

const renderCardHeader: CardHeader = {
  en: {
    label: "Select Render",
  },
  fr: {
    label: "Sélectionner le Rendu",
  },
  es: {
    label: "Seleccionar Render",
  },
  ko: {
    label: "렌더 선택",
  },
};

const renderCardsData: RenderCardsDatas = {
  en: [
    {
      value: 1,
      title: "1 Render",
    },
    {
      value: 2,
      title: "2 Renders",
    },
    {
      value: 3,
      title: "3 Renders",
    },
  ],
  fr: [
    {
      value: 1,
      title: "1 Rendu",
    },
    {
      value: 2,
      title: "2 Rendus",
    },
    {
      value: 3,
      title: "3 Rendus",
    },
  ],
  es: [
    {
      value: 1,
      title: "1 Render",
    },
    {
      value: 2,
      title: "2 Renders",
    },
    {
      value: 3,
      title: "3 Renders",
    },
  ],
  ko: [
    {
      value: 1,
      title: "1 렌더링",
    },
    {
      value: 2,
      title: "2 렌더링",
    },
    {
      value: 3,
      title: "3 렌더링",
    },
  ],
};

const stagingTypeHeader: CardHeader = {
  en: {
    label: "Select Staging Type",
  },
  fr: {
    label: "Sélectionner le Type de Mise en Scène",
  },
  es: {
    label: "Seleccionar Tipo de Escenificación",
  },
  ko: {
    label: "스테이징 유형 선택",
  },
};

interface StagingTypeCardsData {
  value: ImageOrPrompt;
  title: string;
}
interface StagingTypeCardsDatas {
  en: StagingTypeCardsData[];
  fr: StagingTypeCardsData[];
  es: StagingTypeCardsData[];
  ko: StagingTypeCardsData[];
}

const stagingTypeCardsData: StagingTypeCardsDatas = {
  en: [
    {
      value: "image_staging",
      title: "Image Staging",
    },
    {
      value: "prompt_staging",
      title: "Prompt Staging",
    },
  ],
  fr: [
    {
      value: "image_staging",
      title: "Mise en scène d'image",
    },
    {
      value: "prompt_staging",
      title: "Mise en scène par prompt",
    },
  ],
  es: [
    {
      value: "image_staging",
      title: "Escenificación de imagen",
    },
    {
      value: "prompt_staging",
      title: "Escenificación por prompt",
    },
  ],
  ko: [
    {
      value: "image_staging",
      title: "이미지 연출",
    },
    {
      value: "prompt_staging",
      title: "프롬프트 연출",
    },
  ],
};

const retouchReplaceObjectTypeCardsData: {
  value: ImageOrPrompt;
  title: string;
}[] = [
  {
    value: "image_staging",
    title: "Image Staging",
  },
  {
    value: "prompt_staging",
    title: "Prompt Staging",
  },
];

const generateBtnText = {
  en: {
    title: "Generate",
  },
  fr: {
    title: "Générer",
  },
  es: {
    title: "Generar",
  },
  ko: {
    title: "생성",
  },
};

const GenerationRightSideBar = ({
  getDrawingCanvas,
}: {
  getDrawingCanvas: () => Promise<Blob> | undefined;
}) => {
  const { template, image_or_prompt } = useSelector(
    (state: RootState) => state.generationState
  );

  const { isRetouchEnabled, retouch_mode, retouch_replace_image_or_prompt } =
    useSelector((state: RootState) => state.drawingCanvas);

  const dispatch = useDispatch();

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLTextAreaElement>,
    inputType: string
  ) => {
    const value = e.target.value.trim();

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current); // Clear the previous timer
    }

    timeoutRef.current = setTimeout(() => {
      if (inputType === "wallPrompt") {
        dispatch(updateState({ input_text: value }));
      } else if (inputType === "retouchPrompt") {
        dispatch(updateState({ input_retouch: value }));
      } else {
        dispatch(updateState({ textToDesignInput: value }));
      }
    }, 700);
  };

  const language = useSelector((state: RootState) => state.languageState);

  const roomItems: CollapseProps["items"] = [
    {
      key: "Room",
      label: roomCardHeader[language as Language].label,
      children: [
        <div key="1" className="flex w-full gap-x-2 justify-between mb-2">
          {roomCardsData[language as Language].slice(0, 4).map((roomCard) => (
            <RoomCard
              key={roomCard.title}
              value={roomCard.value}
              title={roomCard.title}
              imageSrc={roomCard.imgSrc}
              alt={roomCard.alt}
            />
          ))}
        </div>,
        <div key="2" className="flex w-full gap-x-2 justify-between">
          {roomCardsData[language as Language].slice(4).map((roomCard) => (
            <RoomCard
              key={roomCard.title}
              value={roomCard.value}
              title={roomCard.title}
              imageSrc={roomCard.imgSrc}
              alt={roomCard.alt}
            />
          ))}
        </div>,
      ],
    },
  ];
  const colorPalatteItems: CollapseProps["items"] = [
    {
      key: "color-palatte",
      label: colorCardHeader[language as Language].label,
      children: [
        <div key="1" className="flex w-full gap-y-1 mb-2 justify-between">
          {colorCardsData.map((colorCard) => (
            <ColorCrad
              key={colorCard.title}
              value={colorCard.value}
              onClick={() => dispatch(updateState({ color: colorCard.value }))}
              colorList={colorCard.colorList}
            />
          ))}
        </div>,
        <div key="2" className="flex w-full gap-y-1 mb-2 justify-between">
          {colorCardsData2.map((colorCard) => (
            <ColorCrad
              key={colorCard.title}
              value={colorCard.value}
              onClick={() => dispatch(updateState({ color: colorCard.value }))}
              colorList={colorCard.colorList}
            />
          ))}
        </div>,
        <div key="3" className="flex w-full gap-y-1 mb-2 justify-between">
          {colorCardsData3.map((colorCard) => (
            <ColorCrad
              key={colorCard.title}
              value={colorCard.value}
              onClick={() => dispatch(updateState({ color: colorCard.value }))}
              colorList={colorCard.colorList}
            />
          ))}
        </div>,
      ],
    },
  ];
  const renderItems: CollapseProps["items"] = [
    {
      key: "render",
      label: renderCardHeader[language as Language].label,
      children: [
        <div key="1" className="flex flex-col w-full gap-y-2 ml-2 mb-2">
          {renderCardsData[language as Language].map((renderCrad) => (
            <RenderCard
              key={renderCrad.title}
              title={renderCrad.title}
              value={renderCrad.value}
            />
          ))}
        </div>,
      ],
    },
  ];
  const stagingTypeItems: CollapseProps["items"] = [
    {
      key: "staging_type",
      label: stagingTypeHeader[language as Language].label,
      children: [
        <div key="1" className="flex flex-col w-full gap-y-2 ml-2 mb-2">
          {stagingTypeCardsData[language as Language].map((stagingType) => (
            <StagingCard
              key={stagingType.title}
              title={stagingType.title}
              value={stagingType.value}
            />
          ))}
        </div>,
      ],
    },
  ];

  const renderSideBar = () => {
    if (isRetouchEnabled) {
      return <></>;
    }
    if (template === "text2image") {
      // console.log("template text2-image", template);
      return (
        <>
          <PromptTextArea
            handleChange={(e: any) => handleChange(e, "text2imagePrompt")}
          />
          <GenerationDropDown items={renderItems} />
        </>
      );
    } else if (template === "furniture-staging") {
      // console.log("template furniture", template);
      return (
        <>
          <GenerationDropDown items={renderItems} />
        </>
      );
    } else if (
      template === "wall-staging" ||
      template === "floor-ai" ||
      template === "product-staging"
    ) {
      // console.log("template wal ai", template);
      return (
        <>
          <GenerationDropDown items={stagingTypeItems} />
          {image_or_prompt === "prompt_staging" && (
            <PromptTextArea
              handleChange={(e: any) => handleChange(e, "wallPrompt")}
            />
          )}
          <GenerationDropDown items={renderItems} />
        </>
      );
    } else {
      // console.log("template else", template);
      return (
        <>
          <GenerationDropDown items={roomItems} />
          <GenerationDropDown items={colorPalatteItems} />
          <GenerationDropDown items={renderItems} />
        </>
      );
    }
  };

  const [fastGeneration, setFastGeneration] = useState<boolean>(false);

  const onToggleChange = (checked: boolean) => {
    console.log(`switch to ${checked}`);
    setFastGeneration(checked);
  };

  const versionOptions = [
    {
      label: <p>V1</p>,
      value: "v1",
    },
    {
      label: <p>V2</p>,
      value: "v2",
    },
  ];
  const versionOptionsStaging = [
    {
      label: (
        <Tooltip
          title={
            <span className="text-xs text-center">
              Stages furniture onto empty spaces using the original method.
            </span>
          }
        >
          V1
        </Tooltip>
      ),
      value: "v1",
    },
    {
      label: (
        <Tooltip
          title={
            <span className="text-xs !text-center">
              Stages furniture onto empty spaces using an improved, newer
              method.
            </span>
          }
        >
          V2
        </Tooltip>
      ),
      value: "v2",
    },
  ];

  const [messageApi, contextHolder] = message.useMessage();
  const errorToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  return (
    <div className="flex gap-x-3 py-4 px-2 md:bg-[#cfcfcfbe] bg-zinc-50 md:absolute md:right-0 md:top-0 md:!h-full !h-[38vh] overflow-y-auto w-full md:w-[auto] overflow-hidden z-[5] md:min-w-[400px] pt-0 md:pt-20">
      {contextHolder}
      <div className="flex flex-col justify-between h-full max-w-[100%] w-full">
        <div
          className={`w-full flex flex-col gap-y-4 py-1 px-2 overflow-y-scroll overflow-x-hidden ${styles.options_container}`}
        >
          {!isRetouchEnabled && <GenerationTypeContainer />}
          {(template === "staging" || template === "redecoration") && (
            <div className="flex flex-col gap-y-2">
              <Segmented<string>
                options={
                  template === "staging"
                    ? versionOptionsStaging
                    : versionOptions
                }
                onChange={(value) => {
                  if (value === "v2") {
                    errorToast("warning", "Comming soon");
                  }
                }}
                className="max-w-[100px] !mx-auto"
              />
              <div className="w-full flex justify-between items-center">
                <p>Remove furniture?</p>
                <GenerateBtn
                  title={`Erase ✓`}
                  getDrawingCanvas={getDrawingCanvas}
                  fastGeneration={true}
                  className="max-w-[80px] !text-center !text-sm !h-6 !rounded-md"
                />
              </div>
            </div>
          )}
          {renderSideBar()}
          {isRetouchEnabled && (
            <div className="bg-white rounded-lg p-4 space-y-2">
              <div className="space-y-1">
                <Label className="font-semibold">Retouch Mode</Label>
                <Radio.Group
                  block
                  value={retouch_mode}
                  onChange={(e) => {
                    dispatch(
                      updateDrawingCanvas({
                        retouch_mode: e.target.value,
                      })
                    );
                  }}
                  options={[
                    ...(template !== "product-staging"
                      ? [
                          {
                            label: (
                              <div className="flex gap-x-1 items-center">
                                <Eraser className="h-3 w-3" />
                                <span>Remove</span>
                              </div>
                            ),
                            value: "remove_object",
                          },
                        ]
                      : []),
                    {
                      label: (
                        <div className="flex gap-x-1 items-center">
                          <Replace className="h-3 w-3" />
                          <span>Replace</span>
                        </div>
                      ),
                      value: "replace_object",
                    },
                  ]}
                  defaultValue="remove_object"
                  optionType="button"
                  buttonStyle="outline"
                />
              </div>

              {retouch_mode === "replace_object" && (
                <Radio.Group
                  block
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                    justifyContent: "center",
                    alignItems: "start",
                  }}
                  value={retouch_replace_image_or_prompt}
                  onChange={(e) => {
                    dispatch(
                      updateDrawingCanvas({
                        retouch_replace_image_or_prompt: e.target.value,
                      })
                    );
                  }}
                  options={retouchReplaceObjectTypeCardsData.map((e) => ({
                    label: e.title,
                    value: e.value,
                  }))}
                  defaultValue="image_staging"
                  optionType="default"
                  buttonStyle="outline"
                />
              )}
              {retouch_mode === "replace_object" &&
                retouch_replace_image_or_prompt === "prompt_staging" && (
                  <TextArea
                    rows={4}
                    placeholder="Describe an image you want to replace with touched area"
                    className="rounded-lg font-semibold text-[16px] shadow-md"
                    style={{ padding: "1rem !important", minHeight: "90px" }}
                    onChange={(e) => handleChange(e, "retouchPrompt")}
                  />
                )}
              {!isRetouchEnabled && <SliderCrad />}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-y-2">
          {(template === "redecoration" || template === "staging") && (
            <Switch
              onChange={onToggleChange}
              className="max-w-[50px] !mx-auto !mt-1"
              checkedChildren={<ThunderboltFilled />}
              unCheckedChildren={<ThunderboltOutlined />}
              title="Fast generation toggle"
            />
          )}

          <GenerateBtn
            title={
              !fastGeneration
                ? generateBtnText[language as Language].title
                : "Fast Generate"
            }
            getDrawingCanvas={getDrawingCanvas}
            fastGeneration={fastGeneration}
          />
        </div>
      </div>
    </div>
  );
};

export default GenerationRightSideBar;
