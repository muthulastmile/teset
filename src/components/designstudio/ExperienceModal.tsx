import { useState } from "react";
import styles from "./experinceStyle.module.css";
import axios from "axios";
import { message, Spin } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const experienceTexts = {
  en: {
    header: {
      title: "Help Us Tailor Your Experience",
      subHeader: "Please select the option that best describes your profession",
    },
    questions: [
      {
        value: "Real Estate Professional",
        text: "Real Estate Professional",
      },
      {
        value: "Architect/Interior Designer",
        text: "Architect/Interior Designer",
      },
      {
        value: "Home Buyer/Stager",
        text: "Home Buyer/Stager",
      },
      {
        value: "Home Renovator",
        text: "Home Renovator",
      },
      {
        value: "Design Agency Professional",
        text: "Design Agency Professional",
      },
    ],
    other: "Other (please specify)",
    submit: "Submit",
  },
  fr: {
    header: {
      title: "Aidez-nous à personnaliser votre expérience",
      subHeader:
        "Veuillez sélectionner l'option qui décrit le mieux votre profession",
    },
    questions: [
      {
        value: "Real Estate Professional",
        text: "Professionnel de l'immobilier",
      },
      {
        value: "Architect/Interior Designer",
        text: "Architecte/Décorateur d'intérieur",
      },
      {
        value: "Home Buyer/Stager",
        text: "Acheteur de maison/Metteur en scène",
      },
      {
        value: "Home Renovator",
        text: "Rénovateur de maison",
      },
      {
        value: "Design Agency Professional",
        text: "Professionnel d'agence de design",
      },
    ],
    other: "Autre (veuillez préciser)",
    submit: "Soumettre",
  },
  es: {
    header: {
      title: "Ayúdanos a personalizar tu experiencia",
      subHeader:
        "Por favor, selecciona la opción que mejor describa tu profesión",
    },
    questions: [
      {
        value: "Real Estate Professional",
        text: "Profesional de bienes raíces",
      },
      {
        value: "Architect/Interior Designer",
        text: "Arquitecto/Diseñador de interiores",
      },
      {
        value: "Home Buyer/Stager",
        text: "Comprador de vivienda/Escenógrafo",
      },
      {
        value: "Home Renovator",
        text: "Renovador de viviendas",
      },
      {
        value: "Design Agency Professional",
        text: "Profesional de agencia de diseño",
      },
    ],
    other: "Otro (por favor especifica)",
    submit: "Enviar",
  },
  ko: {
    header: {
      title: "사용자 경험을 맞춤 설정하는 데 도움을 주세요",
      subHeader: "귀하의 직업을 가장 잘 설명하는 옵션을 선택하세요",
    },
    questions: [
      {
        value: "Real Estate Professional",
        text: "부동산 전문가",
      },
      {
        value: "Architect/Interior Designer",
        text: "건축가/인테리어 디자이너",
      },
      {
        value: "Home Buyer/Stager",
        text: "주택 구매자/무대 디자이너",
      },
      {
        value: "Home Renovator",
        text: "주택 리모델링 전문가",
      },
      {
        value: "Design Agency Professional",
        text: "디자인 에이전시 전문가",
      },
    ],
    other: "기타 (구체적으로 입력해주세요)",
    submit: "제출",
  },
};
const ExperienceModal = ({ onClick }: { onClick: () => void }) => {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [loading, setLoading] = useState(false);

  const [messageApi, contextHolder] = message.useMessage();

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
    let selectedProfession = "";
    const checkboxes = document.querySelectorAll(
      '.feedback-options input[type="checkbox"]:checked'
    );

    if (checkboxes.length > 0) {
      const checkbox = checkboxes[0] as HTMLInputElement;
      selectedProfession = checkbox.value;
    }

    // If 'Other concerns' is selected, take the text from the comment box
    const commentBox = document.querySelector(
      ".comment-box"
    ) as HTMLInputElement;
    if (commentBox && commentBox.value.trim() !== "") {
      const checkbox = checkboxes[0] as HTMLInputElement;
      selectedProfession = checkbox.value.trim();
    }
    if (selectedProfession === "") {
      setLoading(false);
      warningToast("warning", "Please select atleast one");
      return;
    }
    try {
      const payload = {
        occupation: selectedProfession,
      };
      const token = localStorage.getItem("accessToken");

      const response = await axios.post(
        `https://staging.styly.io/api/submit-occupation/`,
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
        localStorage.removeItem("firstTime");

        setTimeout(() => {
          onClick();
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
            localStorage.removeItem("firstTime");
            onClick();
          }}
        >
          ×
        </button>
        <h2>{experienceTexts[language as Language].header.title}</h2>
        <p>{experienceTexts[language as Language].header.subHeader}</p>
        <ul className={`${styles.feedback_options} feedback-options`}>
          {experienceTexts[language as Language].questions.map((question) => {
            return (
              <li key={question.text}>
                <label>
                  <input type="checkbox" value={question.value} />
                  {question.value}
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
              {experienceTexts[language as Language].other}
            </label>
            {showCommentBox && (
              <textarea
                className={styles.comment_box}
                placeholder="Please specify..."
              ></textarea>
            )}
          </li>
        </ul>
        <button className={styles.submit_button} onClick={onSubmit}>
          {loading ? (
            <Spin size="small" />
          ) : (
            experienceTexts[language as Language].submit
          )}
        </button>
      </div>
    </>
  );
};

export default ExperienceModal;
