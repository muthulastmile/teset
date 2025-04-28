import { useCallback, useState } from "react";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "../ui/Avatar";
import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";
import { typography } from "@/lib/constants/typography";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import axios from "axios";
import { updateUserState } from "@/store/userSlice";
import { message, Spin } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { Language } from "@/store/languageSlice";

const defaultUserProfile = "/icons/avatar-icon.png";

export function ProfileImageUpload() {
  const [isNewImage, setIsNewImage] = useState(false);
  const [profilePic, setprofilePic] = useState<File | null>(null);

  const [isLoading, setIsLoading] = useState(false);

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

  const dispatch = useDispatch();

  const [image, setImage] = useState<string>(defaultUserProfile);

  const { profile_pic } = useSelector((state: RootState) => state.userState);

  const handleImageChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setprofilePic(file);
        setIsNewImage(true);
        const reader = new FileReader();
        reader.onloadend = () => {
          setImage(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    []
  );

  const handleUpdateProfilePic = async () => {
    const formData = new FormData();
    if (profilePic) {
      formData.append("file", profilePic);
    } else {
      errorToast("warning", "Please uplaod an image");
    }
    // const baseUrl = import.meta.env.VITE_BASE_URL;
    const token = localStorage.getItem("accessToken");

    try {
      setIsLoading(true);
      const response = await axios.post(
        `https://staging.styly.io/api/upload-profile-photo/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // 'Content-Type': 'multipart/form-data',
          },
        }
      );

      // console.log('response', response);
      if (response.status === 200) {
        dispatch(updateUserState({ profile_pic: response.data.photo_url }));
      }
      messageApi.destroy();
      if (response.status === 200) {
        successToast("success", response.data.message);
      }
      setIsLoading(false);
    } catch (error: unknown) {
      setIsLoading(false);
      let errorMessage = "Failed to updated profile. Please try again.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }
      messageApi.destroy();
      errorToast("error", errorMessage);
    }
  };

  const profileUpdateText = {
    en: {
      title: "Profile Picture",
      change: "Change photo",
      remove: "Remove",
      save: "Save",
    },
    fr: {
      title: "Photo de Profil",
      change: "Changer la photo",
      remove: "Supprimer",
      save: "Sauvegarder",
    },
    es: {
      title: "Foto de Perfil",
      change: "Cambiar foto",
      remove: "Eliminar",
      save: "Guardar",
    },
    ko: {
      title: "프로필 사진",
      change: "사진 변경",
      remove: "삭제",
      save: "저장",
    },
  };

  const language = useSelector((state: RootState) => state.languageState);
  return (
    <>
      {contextHolder}
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Avatar
          src={profile_pic && !isNewImage ? profile_pic : image}
          className="w-20 h-20"
        />
        <div>
          <h3 className={cn(typography.heading.card, "mb-2")}>
            {profileUpdateText[language as Language].title}
          </h3>
          <div className="flex items-center gap-4">
            <Button
              type="button"
              variant="ghost"
              className={cn("relative", styles.buttonBase)}
            >
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
                onChange={handleImageChange}
              />
              <Camera className="w-4 h-4 mr-2" />
              {profileUpdateText[language as Language].change}
            </Button>
            {isNewImage && (
              <Button
                type="button"
                variant="default"
                className={cn("relative", styles.buttonBase)}
                onClick={() => handleUpdateProfilePic()}
              >
                {!isLoading ? (
                  profileUpdateText[language as Language].save
                ) : (
                  <Spin size="small" />
                )}
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={() => {
                setImage(defaultUserProfile);
                setIsNewImage(false);
              }}
            >
              {profileUpdateText[language as Language].remove}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
