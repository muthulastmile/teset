import { useDispatch, useSelector } from "react-redux";
// import buttonStyles from '../navbar/navbar.module.css';
import axios from "axios";
import { RootState } from "@/store/store";
import { useState } from "react";
import { message } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { updateState } from "@/store/generationStateSlice";
import { updateGeneratedImage } from "@/store/generatedImageSlice";
import { updateUserState } from "@/store/userSlice";
import LoadingModal from "../LoadingModal";
import { PricingButton } from "@/components/pricing/buttons/PricingButton";
import PricingModal from "../PricingModal";
import { base64ToBlob } from "@/lib/utils/slider";
import { Language } from "@/store/languageSlice";
import {
  createStagingRequest,
  getRunStatus,
  getStagingOutput,
} from "../WebService";

const loadingTranslatedTexts = {
  en: [
    "Just a little more waiting...",
    "A fantastic design is on its way...",
    "Almost there!...",
    "Design is not just what it looks like and feels like. Design is how it works. - Steve Jobs",
    "Design creates culture. Culture shapes values. Values determine the future. - Robert L. Peters",
    "The details are not the details. They make the design. - Charles Eames",
    "The best rooms have something to say about the people who live in them. - David Hicks",
    "Architecture is a visual art, and the buildings speak for themselves. - Julia Morgan",
  ],
  fr: [
    "Encore un peu de patience...",
    "Un design fantastique est en chemin...",
    "Presque là!...",
    "Le design, ce n'est pas seulement l'apparence et le ressenti. Le design, c'est la façon dont cela fonctionne. - Steve Jobs",
    "Le design crée la culture. La culture façonne les valeurs. Les valeurs déterminent l'avenir. - Robert L. Peters",
    "Les détails ne sont pas des détails. Ils font le design. - Charles Eames",
    "Les meilleures pièces ont quelque chose à dire sur les personnes qui y vivent. - David Hicks",
    "L'architecture est un art visuel, et les bâtiments parlent d'eux-mêmes. - Julia Morgan",
  ],
  es: [
    "Solo un poco más de espera...",
    "Un diseño fantástico está en camino...",
    "¡Casi listo!...",
    "El diseño no es solo cómo se ve y cómo se siente. El diseño es cómo funciona. - Steve Jobs",
    "El diseño crea cultura. La cultura moldea valores. Los valores determinan el futuro. - Robert L. Peters",
    "Los detalles no son solo detalles. Ellos hacen el diseño. - Charles Eames",
    "Las mejores habitaciones tienen algo que decir sobre las personas que viven en ellas. - David Hicks",
    "La arquitectura es un arte visual, y los edificios hablan por sí mismos. - Julia Morgan",
  ],
  ko: [
    "조금만 더 기다려 주세요...",
    "환상적인 디자인이 곧 도착합니다...",
    "거의 다 왔어요!...",
    "디자인은 단순히 어떻게 보이고 느껴지는지가 아니라, 어떻게 작동하는가이다. - 스티브 잡스",
    "디자인은 문화를 만들고, 문화는 가치를 형성하며, 가치는 미래를 결정한다. - 로버트 L. 피터스",
    "디테일은 단순한 디테일이 아니다. 그것이 디자인을 만든다. - 찰스 임스",
    "최고의 공간은 그곳에 사는 사람들에 대해 무언가를 말해준다. - 데이비드 힉스",
    "건축은 시각적인 예술이며, 건물은 스스로 말한다. - 줄리아 모건",
  ],
};

const GenerateBtn = ({
  title,
  fastGeneration,
  getDrawingCanvas,
  className,
}: {
  title: string;
  fastGeneration: boolean;
  getDrawingCanvas: () => Promise<Blob> | undefined;
  className?: string;
}) => {
  const generationState = useSelector(
    (state: RootState) => state.generationState
  );
  const { isRetouchEnabled, retouch_mode, retouch_replace_image_or_prompt } =
    useSelector((state: RootState) => state.drawingCanvas);
  const language = useSelector((state: RootState) => state.languageState);

  const { credits } = useSelector((state: RootState) => state.userState);

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const loadingTexts = loadingTranslatedTexts[language as Language];

  const [loadingText, setLoadingText] = useState(loadingTexts[0]);
  const [loadingTextName, setLoadingTextName] = useState("");

  let loadingInterval: NodeJS.Timeout;
  function loadingTextChanger() {
    let indx = 0;
    loadingInterval = setInterval(() => {
      if (indx > loadingTexts.length - 1) {
        indx = 0;

        if (loadingTexts[indx].includes(".-")) {
          const textWithName = loadingTexts[indx].split("-");
          setLoadingText(textWithName[0]);
          setLoadingTextName(`By. ${textWithName[1]}`);
        } else {
          setLoadingText(loadingTexts[indx]);
          setLoadingTextName(``);
        }
      } else {
        if (loadingTexts[indx].includes(".-")) {
          const textWithName = loadingTexts[indx].split("-");
          setLoadingText(textWithName[0]);
          setLoadingTextName(`By. ${textWithName[1]}`);
        } else {
          setLoadingText(loadingTexts[indx]);
          setLoadingTextName(``);
        }
      }

      indx++;
    }, 5000);
  }

  const successToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const errorToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const getPhoto = async () => {
    if (
      generationState.template === "furniture-staging" &&
      generationState.photo
    ) {
      const photoBlob = base64ToBlob(generationState.photo as string);
      return photoBlob;
    }
    if (
      generationState.template === "wall-staging" &&
      generationState.input_interior
    ) {
      const inputInteriorBlob = base64ToBlob(
        generationState.input_interior as string
      );
      return inputInteriorBlob;
    }

    if (
      generationState.image_or_prompt === "image_staging" &&
      generationState.input_product
    ) {
      const inputProductBlob = base64ToBlob(
        generationState.input_product as string
      );
      return inputProductBlob;
    }
    if (generationState.photo) {
      const photoBlob = base64ToBlob(generationState.photo as string);
      return photoBlob;
    }

    if (generationState.template === "text2image") {
      const response = await fetch("/images/text-to-image-bg-image.jpeg");
      return await response.blob();
    } else {
      const response = await fetch(
        `/images/generationstyles/${generationState.style}.jpeg`
      );
      return await response.blob();
    }
  };

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const generationFormDataHandler = async () => {
    const formData = new FormData();
    let subUrl = "run";

    if (isRetouchEnabled) {
      const drawingCanvasBlob = await getDrawingCanvas();

      if (!drawingCanvasBlob) {
        messageApi.destroy();
        errorToast("warning", "Retouch image");
        return {
          formData: null,
          subUrl: "",
        };
      }

      const photoBlob = await getPhoto();
      if (photoBlob) {
        formData.append("photo", photoBlob);
      }
      if (generationState.template !== "product-staging") {
        formData.append("retouch_canvas", drawingCanvasBlob);
      } else {
        formData.append("input_mask", drawingCanvasBlob);
      }

      if (retouch_mode === "remove_object") {
        return {
          formData,
          subUrl: "remove_object",
        };
      }

      if (retouch_mode === "replace_object") {
        if (generationState.input_retouch) {
          if (retouch_replace_image_or_prompt === "image_staging") {
            const retouchInputBlob = base64ToBlob(
              generationState.input_retouch as string
            );
            if (generationState.template === "product-staging") {
              formData.append("input_product", retouchInputBlob);
            } else {
              formData.append("retouch_input_element", retouchInputBlob);
            }
          } else {
            if (generationState.template === "product-staging") {
              //to be implemented later
            }
            formData.append(
              "retouch_input_text",
              generationState.input_retouch as string
            );
          }
          if (generationState.template !== "product-staging") {
            return {
              formData,
              subUrl: "replace_object",
            };
          }
        } else {
          messageApi.destroy();
          errorToast("warning", "Please enter retouch replacing input");
          return {
            formData: null,
            subUrl: "",
          };
        }
      }
    }
    formData.append("render", String(generationState.render));

    if (generationState.template === "text2image") {
      formData.append("template", generationState.template);
      formData.append("sliderValue", String(generationState.sliderValue));

      if (generationState.textToDesignInput.trim() !== "") {
        formData.append("textToDesignInput", generationState.textToDesignInput);
      } else {
        messageApi.destroy();
        errorToast("warning", "Please add prompt");
        return {
          formData: null,
          subUrl: "",
        };
      }
      formData.append("color", generationState.color);
      subUrl = "run";
    } else {
      formData.append("color", generationState.color);

      if (generationState.template === "furniture-staging") {
        formData.append("style", generationState.furnitureStyle);
        formData.append("quality", "medium");
        if (generationState.photo) {
          const photoBlob = base64ToBlob(generationState.photo as string);
          formData.append("photo", photoBlob);
        } else {
          messageApi.destroy();
          errorToast("warning", "Please add furniture");
          return {
            formData: null,
            subUrl: "",
          };
        }
        subUrl = "furniture-staging";
      } else if (
        generationState.template === "wall-staging" ||
        generationState.template === "floor-ai" ||
        generationState.template === "product-staging"
      ) {
        formData.append("image_or_prompt", generationState.image_or_prompt);
        generationState.template === "wall-staging"
          ? formData.append("staging_type", "wall")
          : generationState.template === "floor-ai"
          ? formData.append("staging_type", "floor")
          : formData.append("staging_type", "product");
        if (generationState.template === "product-staging") {
          if (generationState.photo) {
            const photoBlob = base64ToBlob(generationState.photo as string);
            formData.append("input_interior", photoBlob);
          }
        } else if (generationState.input_interior) {
          const inputInteriorBlob = base64ToBlob(
            generationState.input_interior as string
          );
          formData.append("input_interior", inputInteriorBlob);
        } else {
          messageApi.destroy();
          errorToast("warning", "Please add interior photo");
          return {
            formData: null,
            subUrl: "",
          };
        }

        if (
          generationState.image_or_prompt === "image_staging" &&
          generationState.template !== "product-staging"
        ) {
          if (generationState.input_product) {
            const inputProductBlob = base64ToBlob(
              generationState.input_product as string
            );
            formData.append("input_product", inputProductBlob);
          } else {
            messageApi.destroy();
            errorToast("warning", "Please add product photo");
            return {
              formData: null,
              subUrl: "",
            };
          }
        } else if (generationState.template === "product-staging") {
          return {
            formData,
          };
        } else {
          if (generationState.input_text !== "") {
            formData.append("input_text", generationState.input_text);
          } else {
            messageApi.destroy();
            errorToast("warning", "Please add prompt");
            return {
              formData: null,
              subUrl: "",
            };
          }
        }

        formData.append("creativity", String(generationState.sliderValue));
        formData.append("template", generationState.template);
      } else {
        formData.append("style", generationState.style);
        formData.append("type", generationState.roomType);
        formData.append("template", generationState.template);
        formData.append("sliderValue", String(generationState.sliderValue));
        if (generationState.photo) {
          const photoBlob = base64ToBlob(generationState.photo as string);
          formData.append("photo", photoBlob);
        } else {
          messageApi.destroy();
          errorToast("warning", "Please add photo");
          return {
            formData: null,
            subUrl: "",
          };
        }
        subUrl = "run";
      }
    }

    return {
      formData,
      subUrl,
    };
  };
  const [open, setOpen] = useState(false);

  const hasEnoughCredits = () => {
    if (credits === 0) {
      return false;
    }
    return true;
  };
  const handleStagingGeneration = async () => {
    const canRequest = hasEnoughCredits();
    if (!canRequest) {
      setOpen(true);
      return;
    }
    setLoading(true);
    loadingTextChanger();

    const token = localStorage.getItem("accessToken");

    const { formData } = await generationFormDataHandler();
    if (formData === null) {
      setLoading(false);
      clearInterval(loadingInterval);
      return;
    }

    try {
      // First, create a staging request to the backend
      const response = await createStagingRequest(token, formData);
      const runId = response.data.run_id;
      const input_image_id = response.data.input_image_id;

      // check the status of the run until it succeeds
      let run_status = await getRunStatus(token, runId);
      while (run_status.data.run_status.status !== "success") {
        await sleep(3000);
        run_status = await getRunStatus(token, runId);
      }
      // Get the output of the run
      const output = await getStagingOutput(token, runId, input_image_id);
      if (output.status === 200) {
        dispatch(updateGeneratedImage(output.data));
        dispatch(updateState({ photo: output.data.image[0] }));
        dispatch(updateUserState({ credits: output.data.credit }));
      }
    } catch (error: unknown) {
      setLoading(false);
      clearInterval(loadingInterval);
      let errorMessage = "Failed to Generate image. Please try again.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
        if (
          errorMessage.includes("purchase any plan") ||
          errorMessage.includes("Not Enough Credit")
        ) {
          setOpen(true);
        }
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }
      messageApi.destroy();
      errorToast("error", errorMessage);
    } finally {
      clearInterval(loadingInterval);
      setLoading(false);
    }
  };

  const handleGeneration = async () => {
    if (credits === 0) {
      setOpen(true);
      return;
    }
    setLoading(true);
    loadingTextChanger();
    // loadingToast('loading', 'wait a min image is on the way');
    // const baseUrl = import.meta.env.VITE_BASE_URL;
    const token = localStorage.getItem("accessToken");

    const { formData, subUrl } = await generationFormDataHandler();

    if (formData === null) {
      setLoading(false);
      clearInterval(loadingInterval);
      return;
    }

    try {
      const response = await axios.post(
        `https://staging.styly.io/api/generate/${subUrl}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // 'Content-Type': 'multipart/form-data',
          },
        }
      );
      if (response.status === 200) {
        dispatch(updateGeneratedImage(response.data));
        dispatch(updateState({ photo: response.data.image[0] }));
        dispatch(updateUserState({ credits: response.data.credit }));
      }
      messageApi.destroy();
      if (response.data.status === "success") {
        successToast("success", "Image Generated Successfully");
      }
      setLoading(false);
    } catch (error: unknown) {
      setLoading(false);
      clearInterval(loadingInterval);
      let errorMessage = "Failed to Generate image. Please try again.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
        if (
          errorMessage.includes("purchase any plan") ||
          errorMessage.includes("Not Enough Credit")
        ) {
          setOpen(true);
        }
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }
      messageApi.destroy();
      errorToast("error", errorMessage);
    } finally {
      clearInterval(loadingInterval);
      setLoading(false);
    }
  };

  const handleGenerateButton = () => {
    if (generationState.template === "moodboard-transfer") {
      errorToast("warning", "Mood borad staging comming soon..");
      return;
    } else if (
      generationState.template === "wall-staging" ||
      generationState.template === "floor-ai" ||
      generationState.template === "product-staging"
    ) {
      handleStagingGeneration();
    } else {
      handleGeneration();
    }
  };
  return (
    <>
      {loading && (
        <LoadingModal
          loadingText={loadingText}
          loadingTextName={loadingTextName}
        />
      )}
      {contextHolder}
      <PricingButton
        text={!loading ? title : "Generating..."}
        onClick={
          fastGeneration
            ? () => errorToast("warning", "Comming soon")
            : handleGenerateButton
        }
        className={`rounded-lg min-h-6 ${className}`}
      />
      <PricingModal open={open} setOpen={setOpen} />
    </>
  );
};

export default GenerateBtn;
