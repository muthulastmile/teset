import { useState } from "react";
import styles from "./experinceStyle.module.css";
import axios from "axios";
import { message, Rate, Spin } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { PricingButton } from "../pricing/buttons/PricingButton";
import { Language } from "@/store/languageSlice";

const feedbackTexts = {
  en: {
    header: {
      title: "Help Us Improve Your Experience",
      subHeader: "Your feedback is valuable!.",
    },
    questions: [
      {
        value: "Furniture appears unrealistic",
        text: "Furniture appears unrealistic",
      },
      {
        value: "Original image has been altered",
        text: "Original image has been altered",
      },
      {
        value: "Furniture placement is inaccurate",
        text: "Furniture placement is inaccurate",
      },
      {
        value: "Page layout is confusing",
        text: "Page layout is confusing",
      },
    ],
    other: "Other (please specify)",
    submit: "Submit",
  },
  fr: {
    header: {
      title: "Aidez-nous à améliorer votre expérience",
      subHeader: "Votre avis est précieux !",
    },
    questions: [
      {
        value: "Furniture appears unrealistic",
        text: "Le mobilier semble irréaliste",
      },
      {
        value: "Original image has been altered",
        text: "L'image originale a été modifiée",
      },
      {
        value: "Furniture placement is inaccurate",
        text: "Le placement du mobilier est inexact",
      },
      {
        value: "Page layout is confusing",
        text: "La disposition de la page est déroutante",
      },
    ],
    other: "Autre (veuillez préciser)",
    submit: "Soumettre",
  },
  es: {
    header: {
      title: "Ayúdanos a mejorar tu experiencia",
      subHeader: "¡Tu opinión es valiosa!",
    },
    questions: [
      {
        value: "Furniture appears unrealistic",
        text: "Los muebles parecen poco realistas",
      },
      {
        value: "Original image has been altered",
        text: "La imagen original ha sido alterada",
      },
      {
        value: "Furniture placement is inaccurate",
        text: "La colocación de los muebles es inexacta",
      },
      {
        value: "Page layout is confusing",
        text: "El diseño de la página es confuso",
      },
    ],
    other: "Otro (por favor especifica)",
    submit: "Enviar",
  },
  ko: {
    header: {
      title: "사용자 경험을 개선하는 데 도움을 주세요",
      subHeader: "여러분의 피드백이 중요합니다!",
    },
    questions: [
      {
        value: "Furniture appears unrealistic",
        text: "가구가 비현실적으로 보입니다",
      },
      {
        value: "Original image has been altered",
        text: "원본 이미지가 변경되었습니다",
      },
      {
        value: "Furniture placement is inaccurate",
        text: "가구 배치가 부정확합니다",
      },
      {
        value: "Page layout is confusing",
        text: "페이지 레이아웃이 혼란스럽습니다",
      },
    ],
    other: "기타 (구체적으로 입력해주세요)",
    submit: "제출",
  },
};
const FeedBackModal = ({
  onFeedback,
  onClick,
  isPositive,
}: {
  onFeedback: (feedbackGiven: boolean) => void;
  onClick: (showPopup: boolean) => void;
  isPositive: boolean;
}) => {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const [commentBoxValue, setCommentBoxValue] = useState("");
  const [rating, setRating] = useState(5);

  const { output_image_ids, image } = useSelector(
    (state: RootState) => state.generatedImage
  );
  const { photo } = useSelector((state: RootState) => state.generationState);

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

  const warningToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
    });
  };

  const onSubmit = async () => {
    setLoading(true);
    let selectedFeedback: string[] = [];
    const checkboxes: HTMLInputElement[] = Array.from(
      document.querySelectorAll(
        '.feedback-options input[type="checkbox"]:checked'
      )
    );

    if (checkboxes.length > 0) {
      selectedFeedback = checkboxes.map((feedbackInput) => feedbackInput.value);
    }

    // If 'Other concerns' is selected, take the text from the comment box
    const commentBox = document.querySelector(
      ".comment-box"
    ) as HTMLInputElement;
    if (commentBox && commentBoxValue !== "") {
      selectedFeedback.push(commentBoxValue);
    }
    if (selectedFeedback.length === 0 && !isPositive) {
      setLoading(false);
      warningToast("warning", "Please select atleast one issue");
      return;
    }
    try {
      // const baseurl = import.meta.env.VITE_BASE_URL;
      let indexOfImage: number | null = null;
      let currentImageId: string = "";

      if (typeof photo === "string") {
        indexOfImage = image.indexOf(photo);
        if (indexOfImage > -1) {
          currentImageId = output_image_ids[indexOfImage];
        }
      }

      if (currentImageId === "") {
        errorToast(
          "warning",
          "Please select the image you want to give feedback for"
        );
        return;
      }

      const payload = {
        positivity: rating, // Rating score
        comment: isPositive ? ["Best"] : selectedFeedback, // List of comments
        output_image_id: currentImageId,
        output_image_type: "normal", // 'text2image' or 'normal'
      };

      const token = localStorage.getItem("accessToken");

      const response = await axios.post(
        `https://staging.styly.io/api/recordfeedback`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        successToast("success", response.data.message);
        setLoading(false);

        setTimeout(() => {
          onClick(false);
          onFeedback(true);
        }, 400);
      }
    } catch (error: unknown) {
      let errorMessage = "Please try again.";
      // Check if error is an AxiosError
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        // Handle general Error objects
        errorMessage = error.message || errorMessage;
      }
      errorToast("error", errorMessage);
      setTimeout(() => {
        onClick(false);
      }, 600);
    } finally {
      setLoading(false);
    }
  };

  const language = useSelector((state: RootState) => state.languageState);

  return (
    <>
      {contextHolder}
      <div className={styles.popup}>
        <button
          className={styles.close_btn}
          onClick={() => {
            onClick(false);
          }}
        >
          ×
        </button>
        {isPositive ? (
          <Rate defaultValue={5} onChange={(value) => setRating(value)} />
        ) : (
          <>
            <h2>{feedbackTexts[language as Language].header.title}</h2>
            <p>{feedbackTexts[language as Language].header.subHeader}</p>
            <Rate defaultValue={5} onChange={(value) => setRating(value)} />
            <ul className={`${styles.feedback_options} feedback-options`}>
              {feedbackTexts[language as Language].questions.map((question) => {
                return (
                  <li>
                    <label>
                      <input type="checkbox" value={question.value} />
                      {question.text}
                    </label>
                  </li>
                );
              })}
              <li id="checkbox-for-comment">
                <input
                  type="checkbox"
                  data-comment="true"
                  className="input"
                  onChange={() => setShowCommentBox(!showCommentBox)}
                />
                <label className="for-comment-label">
                  {feedbackTexts[language as Language].other}
                </label>
                {showCommentBox && (
                  <textarea
                    className={styles.comment_box}
                    placeholder="Please specify..."
                    onChange={(e) => setCommentBoxValue(e.target.value)}
                  ></textarea>
                )}
              </li>
            </ul>
          </>
        )}
        <PricingButton
          text={
            loading ? (
              <Spin size="small" />
            ) : (
              feedbackTexts[language as Language].submit
            )
          }
          className="rounded-lg block w-full mt-2"
          onClick={onSubmit}
        />
      </div>
    </>
  );
};

export default FeedBackModal;
