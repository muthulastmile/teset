import { Language } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import TextArea from "antd/es/input/TextArea";
import { useSelector } from "react-redux";

const textAreaText = {
  en: {
    placeholder: "Describe an image you want to generate",
  },
  fr: {
    placeholder: "Décrivez une image que vous souhaitez générer",
  },
  es: {
    placeholder: "Describe una imagen que deseas generar",
  },
  ko: {
    placeholder: "생성하려는 이미지를 설명하세요",
  },
};

const PromptTextArea = ({
  handleChange,
}: {
  handleChange: (e: any) => void;
}) => {
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <TextArea
      rows={4}
      placeholder={textAreaText[language as Language].placeholder}
      className="rounded-lg font-semibold text-[16px] shadow-md"
      style={{ padding: "1rem !important", minHeight: "90px" }}
      onChange={handleChange}
    />
  );
};

export default PromptTextArea;
