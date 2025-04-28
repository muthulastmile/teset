import { Language, updateLanguageState } from "@/store/languageSlice";
import { RootState } from "@/store/store";
import { Select } from "antd";
import { useDispatch, useSelector } from "react-redux";

const LanguageSelector = () => {
  const dispatch = useDispatch();
  const language = useSelector(
    (state: RootState) => state.languageState as Language
  );
  const handleChange = (value: Language) => {
    dispatch(updateLanguageState(value));
  };
  return (
    <Select
      className="ml-1"
      defaultValue={language}
      style={{ width: 50 }}
      onChange={handleChange}
      options={[
        { value: "en", label: "🇺🇸 english" },
        { value: "fr", label: "🇫🇷 france" },
        { value: "es", label: "🇪🇸 spanish" },
        { value: "ko", label: "🇰🇷 korean" },
      ]}
    />
  );
};

export default LanguageSelector;
