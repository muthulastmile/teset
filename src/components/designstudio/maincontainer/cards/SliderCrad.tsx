"use client";

import { Slider } from "antd";
import React, { useRef } from "react";
import Wrapper from "../Wrapper";
import { useDispatch, useSelector } from "react-redux";
import { updateState } from "@/store/generationStateSlice";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const SliderCard = () => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dispatch = useDispatch();

  function getGradientColor(percentage: number) {
    const startColor = [149, 9, 212];
    const endColor = [248, 154, 58];

    const midColor = startColor.map((start, i) => {
      const end = endColor[i];
      const delta = end - start;
      return (start + delta * percentage).toFixed(0);
    });

    return `rgb(${midColor.join(",")})`;
  }

  const [value, setValue] = React.useState(50); // Single value
  const percentage = value / 100;

  const handleChange = (e: number) => {
    const value = e;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current); // Clear the previous timer
    }
    setValue(value);
    timeoutRef.current = setTimeout(() => {
      dispatch(updateState({ sliderValue: value }));
    }, 700);
  };

  interface SliderCardText {
    title: string;
    values: {
      low: string;
      recommended: string;
      high: string;
    };
  }
  interface SliderCardTextTranslation {
    en: SliderCardText;
    fr: SliderCardText;
    ko: SliderCardText;
    es: SliderCardText;
  }

  const sliderCardTexts: SliderCardTextTranslation = {
    en: {
      title: "Intensity",
      values: {
        low: "Low",
        recommended: "Recommended",
        high: "High",
      },
    },
    fr: {
      title: "Intensité",
      values: {
        low: "Faible",
        recommended: "Recommandé",
        high: "Élevé",
      },
    },
    es: {
      title: "Intensidad",
      values: {
        low: "Bajo",
        recommended: "Recomendado",
        high: "Alto",
      },
    },
    ko: {
      title: "강도",
      values: {
        low: "낮음",
        recommended: "추천",
        high: "높음",
      },
    },
  };
  const language = useSelector((state: RootState) => state.languageState);

  return (
    <Wrapper>
      <p className="text-xs text-zinc-500 ml-1">
        {sliderCardTexts[language as Language].title}
      </p>
      <Slider
        value={value}
        step={5}
        onChange={(e) => handleChange(e)}
        trackStyle={{
          background: `linear-gradient(to right, ${getGradientColor(
            0
          )} 0%, ${getGradientColor(percentage)} 100%)`,
        }}
      />
      <div className="w-full flex items-center justify-between ml-1">
        <p className="text-xs text-zinc-700">
          {sliderCardTexts[language as Language].values.low}
        </p>
        <p className="text-xs text-zinc-700">
          {sliderCardTexts[language as Language].values.recommended}
        </p>
        <p className="text-xs text-zinc-700">
          {sliderCardTexts[language as Language].values.high}
        </p>
      </div>
    </Wrapper>
  );
};

export default SliderCard;
