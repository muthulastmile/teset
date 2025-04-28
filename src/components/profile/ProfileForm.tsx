import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";
import { ProfileImageUpload } from "./ProfileImageUpload";
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from "@/lib/styles/buttons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import axios from "axios";
import { updateUserState } from "@/store/userSlice";
import { message, Spin } from "antd";
import { NoticeType } from "antd/es/message/interface";
import { useEffect, useState } from "react";
import { Language } from "@/store/languageSlice";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string(),
  occupation: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const profileFormBtnText = {
  en: {
    cancel: "Cancel",
    save: "Save changes",
  },
  fr: {
    cancel: "Annuler",
    save: "Enregistrer les modifications",
  },
  es: {
    cancel: "Cancelar",
    save: "Guardar cambios",
  },
  ko: {
    cancel: "취소",
    save: "변경 사항 저장",
  },
};
export function ProfileForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const dispatch = useDispatch();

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

  const loadingToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
      duration: 0,
    });
  };

  const { username, email, occupation } = useSelector(
    (state: RootState) => state.userState
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: username || "", // Set initial values
      email: email || "",
      occupation: occupation || "",
    },
  });

  useEffect(() => {
    reset({
      name: username || "",
      email: email || "",
      occupation: occupation || "",
    });
  }, [username, email, occupation, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    loadingToast("loading", "svaing changes..");
    try {
      // const baseUrl = import.meta.env.VITE_BASE_URL;
      const token = localStorage.getItem("accessToken");

      const payload = {
        name: data.name,
        occupation: data.occupation,
        first_name: "",
        last_name: "",
      };
      console.log("payload ...", payload);
      const response = await axios.post(
        `https://staging.styly.io/api/update-profile/`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status === 200) {
        dispatch(updateUserState(payload));
      }
      messageApi.destroy();
      if (response.status === 200) {
        successToast("success", response.data.message);
      }
      setIsLoading(false);
    } catch (error: unknown) {
      setIsLoading(false);
      let errorMessage = "Failed to update Profile. Please try again.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }
      messageApi.destroy();
      errorToast("error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const language = useSelector((state: RootState) => state.languageState);

  return (
    <>
      {contextHolder}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-6">
          <ProfileImageUpload />

          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Username</Label>
              <Input
                id="name"
                {...register("name")}
                className={cn(styles.input, errors.name && "border-red-500")}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email ? email : ""}
                {...register("email")}
                disabled={true}
                className={cn(styles.input, errors.email && "border-red-500")}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="occupation">Occupation (optional)</Label>
              <Input
                id="occupation"
                {...register("occupation")}
                className={styles.input}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="ghost"
            disabled={isLoading}
            className={cn(
              styles.buttonBase,
              "border-[#d6d8ff] hover:bg-[#d6d8ff]/10"
            )}
          >
            {profileFormBtnText[language as Language].cancel}
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            className={cn(
              gradientButtonStyles.base,
              gradientButtonStyles.primary
            )}
          >
            <span className="relative z-10">
              {isLoading ? (
                <Spin size="small" />
              ) : (
                profileFormBtnText[language as Language].save
              )}
            </span>
            <div className={shineEffect} />
            <div className={glowEffect} />
          </Button>
        </div>
      </form>
    </>
  );
}
