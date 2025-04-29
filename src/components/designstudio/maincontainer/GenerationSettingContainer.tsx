import React, { useRef, useState } from "react";
import SettingCard from "./cards/SettingCard";
import { VscHistory } from "react-icons/vsc";
import { IoColorFillOutline } from "react-icons/io5";
import { LuImageUpscale } from "react-icons/lu";
import { PiDownloadThin } from "react-icons/pi";
import { TbPhotoPlus } from "react-icons/tb";
import { Button, message, Modal, Spin } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { updateState } from "@/store/generationStateSlice";
import { GalleryItem } from "@/components/gallery/GalleryItem";
import { HistoryData } from "@/components/gallery/GalleryGrid";
import { handleFetchHistory } from "@/lib/constants/handler";
import { NoticeType } from "antd/es/message/interface";
import { updateUserState } from "@/store/userSlice";
import axios from "axios";
import { closeRetouch, toggleRetouch } from "@/store/drawingCanvasSlice";
import { convertToBase64 } from "@/lib/utils/slider";
import { Language } from "@/store/languageSlice";
import { PricingButton } from "@/components/pricing/buttons/PricingButton";
import { LibraryModal } from "../LibraryModal";

const productsText = {
  en: {
    "from-device": {
      device: "From device",
      upload: "Upload",
    },
    "from-library": {
      library: "From library",
      products: "Explore Products",
    },
  },
  fr: {
    "from-device": {
      device: "Depuis l'appareil",
      upload: "Télécharger",
    },
    "from-library": {
      library: "Depuis la bibliothèque",
      products: "Explorer les produits",
    },
  },
  es: {
    "from-device": {
      device: "Desde el dispositivo",
      upload: "Subir",
    },
    "from-library": {
      library: "Desde la biblioteca",
      products: "Explorar productos",
    },
  },
  ko: {
    "from-device": {
      device: "기기에서",
      upload: "업로드",
    },
    "from-library": {
      library: "라이브러리에서",
      products: "제품 탐색",
    },
  },
};

const GenerationSettingContainer = () => {
  const { template, image_or_prompt, photo } = useSelector(
    (state: RootState) => state.generationState
  );

  const { isRetouchEnabled, retouch_mode, retouch_replace_image_or_prompt } =
    useSelector((state: RootState) => state.drawingCanvas);
  const dispatch = useDispatch();

  const [showProductModal, setShowProductModal] = useState(false);
  const [showLibraryModal, setShowLibraryModal] = useState(false);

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

  const loadingToast = (title: NoticeType, message: string) => {
    messageApi.open({
      type: title,
      content: message,
      duration: 0,
    });
  };

  const handleRetouch = () => {
    dispatch(toggleRetouch());
  };

  const handleGeneration = async () => {
    loadingToast("loading", "wait a min image is on the way");
    // const baseUrl = import.meta.env.VITE_BASE_URL;
    const token = localStorage.getItem("accessToken");

    const formData = new FormData();
    if (photo && typeof photo === "string") {
      formData.append("renderPhotoSrc", photo);
    } else {
      messageApi.destroy();
      errorToast("warning", "Please Generate an image to use upscale.");
      return;
    }

    try {
      const response = await axios.post(
        `https://staging.styly.io/api/generate/upscale`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // 'Content-Type': 'multipart/form-data',
          },
        }
      );
      if (response.data.status === "success") {
        dispatch(closeRetouch());
        dispatch(updateState({ photo: response.data.image }));
        dispatch(updateUserState({ credits: response.data.credit }));
      } else {
        messageApi.destroy();
        errorToast("error", "error while upscaling");
      }

      if (response.data.status === "success") {
        successToast("success", "Image Upscaled Successfully");
      }
    } catch (error: unknown) {
      let errorMessage = "Failed to Upscale image. Please try again.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message || errorMessage;
      }
      messageApi.destroy();
      errorToast("error", errorMessage);
    }
  };

  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const interiorInputRef = useRef<HTMLInputElement | null>(null);
  const productInputRef = useRef<HTMLInputElement | null>(null);
  const retouchInputRef = useRef<HTMLInputElement | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [productSelectedFromDevice, setProductSelectedFromDevice] =
    useState("");

  const [productSelectedFromLibrary, setProductSelectedFromLibrary] =
    useState("");

  const [historyData, setHistoryData] = useState<HistoryData[]>([]);

  const fetchHistory = async () => {
    const token = localStorage.getItem("accessToken"); // Example check for token

    if (token) {
      setIsLoading(true);
      const { success, data, count, errorMessage } = await handleFetchHistory(
        token
      );
      console.log(count, errorMessage);
      if (data && success) {
        setHistoryData(data);
      }

      setIsLoading(false);
    } else {
      // navigate('/signin');
    }
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    try {
      const base64 = await convertToBase64(file);
      dispatch(updateState({ photo: base64, beforeImage: base64 }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleInteriorFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    try {
      const base64 = await convertToBase64(file);
      dispatch(updateState({ input_interior: base64, beforeImage: base64 }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleRetouchFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    try {
      const base64 = await convertToBase64(file);
      dispatch(updateState({ input_retouch: base64 }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleProductFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      setProductSelectedFromDevice("Error while selecting image");
      return;
    }
    try {
      const base64 = await convertToBase64(file);
      setProductSelectedFromDevice(file.name);
      setProductSelectedFromLibrary("");
      dispatch(updateState({ input_product: base64 }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleAddInteriorPhotoClick = () => {
    interiorInputRef.current?.click();
  };

  const handleAddRetouchPhotoClick = () => {
    retouchInputRef.current?.click();
  };

  const handleAddProductPhotoClick = () => {
    if (productInputRef.current) {
      productInputRef.current.value = "";
      productInputRef.current.click();
      setTimeout(() => {
        setShowProductModal(false);
      }, 2000);
    } else {
      console.error("file selection error");
    }
  };

  // Handler when from library is clicked
  const handleLibraryUpload = () => {
    setShowLibraryModal(true);
  };

  const closeLibraryModal = () => {
    setShowLibraryModal(false);
  };

  const showHistoryModal = () => {
    fetchHistory();
    setIsHistoryModalOpen(true);
  };

  const handleOk = () => {
    setIsHistoryModalOpen(false);
  };

  const handleCancel = () => {
    setIsHistoryModalOpen(false);
  };
  const settingCardsData = [
    {
      icon: <VscHistory size={20} className="!w-[18px] lg:w-auto" />,
      onclick: showHistoryModal,
      title: {
        en: "History",
        fr: "Histoire",
        es: "Historia",
        ko: "역사",
      },
      isPremium: false,
      isAddPic: false,
      isWallPic: false,
      isRetouchPic: false,
    },
    ...(isRetouchEnabled || template === "product-staging"
      ? []
      : [
          {
            icon: (
              <IoColorFillOutline size={20} className="!w-[18px] lg:w-auto" />
            ),
            onclick: () => handleRetouch(),
            title: {
              en: "Retouch",
              fr: "Retoucher",
              es: "Retocar",
              ko: "리터치",
            },
            isPremium: true,
            isAddPic: false,
            isWallPic: false,
            isRetouchPic: false,
            isLast:
              isRetouchEnabled &&
              !(
                retouch_mode === "replace_object" &&
                retouch_replace_image_or_prompt === "image_staging"
              )
                ? true
                : false,
          },
        ]),
    ...(!isRetouchEnabled
      ? [
          {
            icon: <LuImageUpscale size={20} className="!w-[18px] lg:w-auto" />,
            onclick: handleGeneration,
            title: {
              en: "Upscale",
              fr: "Améliorer la résolution",
              es: "Mejorar la resolución",
              ko: "확대",
            },
            isPremium: true,
            isAddPic: false,
            isWallPic: false,
            isRetouchPic: false,
          },
          {
            icon: <PiDownloadThin size={20} className="!w-[18px] lg:w-auto" />,
            onclick: () => {
              if (photo && typeof photo === "string") {
                const imageUrl = photo; // Replace with your image URL
                const link = document.createElement("a");
                link.href = imageUrl;
                link.download = "image.jpg"; // Replace with your desired file name
                link.click();
              } else {
                errorToast(
                  "warning",
                  "Please generate an image before downloadig!"
                );
              }
            },
            title: {
              en: "Download",
              fr: "Télécharger",
              es: "Descargar",
              ko: "다운로드",
            },
            isPremium: true,
            isAddPic: false,
            isWallPic: false,
            isRetouchPic: false,
            isLast: true,
          },
        ]
      : []),
  ];

  if (!isRetouchEnabled) {
    if (
      template !== "text2image" &&
      template !== "wall-staging" &&
      template !== "floor-ai"
    ) {
      const addPhotoCard = {
        icon: (
          <TbPhotoPlus
            color="white"
            size={20}
            className="!w-[18px] lg:w-auto"
          />
        ),
        onclick: handleAddPhotoClick,
        title: {
          en: "Add Photo",
          fr: "Ajouter une photo",
          es: "Agregar foto",
          ko: "사진 추가",
        },
        isPremium: false,
        isAddPic: true,
        isWallPic: false,
        isRetouchPic: false,
      };

      // Insert into the third position (index 2)
      settingCardsData.splice(2, 0, addPhotoCard);
    }

    if (template === "wall-staging" || template === "floor-ai") {
      const addInteriorPhotoCard = {
        icon: (
          <TbPhotoPlus
            color="white"
            size={20}
            className="!w-[18px] lg:w-auto"
          />
        ),
        onclick: handleAddInteriorPhotoClick,
        title: {
          en: "Interior Photo",
          fr: "Photo intérieure",
          es: "Foto de interior",
          ko: "실내 사진",
        },
        isPremium: false,
        isAddPic: false,
        isWallPic: true,
        isRetouchPic: false,
      };
      // Insert into the third position (index 2)
      settingCardsData.splice(2, 0, addInteriorPhotoCard);
      if (image_or_prompt === "image_staging") {
        const addWallProductPhotoCard = {
          icon: (
            <TbPhotoPlus
              color="white"
              size={20}
              className="!w-[18px] md:w-auto"
            />
          ),
          // onclick: handleAddProductPhotoClick,
          onclick: () => setShowProductModal(true),
          title:
            template === "floor-ai"
              ? {
                  en: "Floor Product",
                  fr: "Produit de Sol",
                  es: "Producto de Suelo",
                  ko: "바닥 제품",
                }
              : {
                  en: "Wall Product",
                  fr: "Produit mural",
                  es: "Producto de pared",
                  ko: "벽 제품",
                },

          isPremium: false,
          isAddPic: false,
          isWallPic: true,
          isRetouchPic: false,
        };
        settingCardsData.splice(3, 0, addWallProductPhotoCard);
      }
    }
  } else {
    const retouchInteriorCard = {
      icon: (
        <TbPhotoPlus color="white" size={20} className="!w-[18px] lg:w-auto" />
      ),
      onclick: handleAddPhotoClick,
      title: {
        en: "Interior Photo",
        fr: "Photo intérieure",
        es: "Foto de interior",
        ko: "실내 사진",
      },
      isPremium: false,
      isAddPic: false,
      isWallPic: true,
      isRetouchPic: false,
      isLast:
        retouch_mode === "replace_object" &&
        retouch_replace_image_or_prompt === "image_staging"
          ? false
          : true,
    };
    settingCardsData.splice(2, 0, retouchInteriorCard);

    if (
      retouch_mode === "replace_object" &&
      retouch_replace_image_or_prompt === "image_staging"
    ) {
      const addRetouchPhotoCard = {
        icon: (
          <TbPhotoPlus
            color="white"
            size={20}
            className="!w-[18px] md:w-auto"
          />
        ),
        onclick: handleAddRetouchPhotoClick,
        title:
          template === "product-staging"
            ? {
                en: "Product",
                fr: "Produit",
                es: "Producto",
                ko: "제품",
              }
            : {
                en: "Retouch element",
                fr: "Élément de retouche",
                es: "Elemento de retoque",
                ko: "리터치 요소",
              },
        isPremium: false,
        isAddPic: false,
        isWallPic: false,
        isRetouchPic: true,
        isLast: true,
      };
      settingCardsData.splice(2, 0, addRetouchPhotoCard);
    }
  }

  const language = useSelector((state: RootState) => state.languageState);

  const handleProductUpload = (product: string) => {
    setProductSelectedFromLibrary(product);
    setProductSelectedFromDevice("");
    closeLibraryModal();
  };

  return (
    <div className="flex flex-wrap md:flex-nowrap h-auto gap-x-4 min-w-[100%] items-center !justify-around py-[.1rem] md:px-16 px-0 md:rounded-[3rem] md:bg-white bg-[#a3a3a3dc] md:shadow-lg md:absolute md:bottom-8 md:left-[calc(50%-200px)] md:-translate-x-1/2 md:min-w-[650px]">
      {contextHolder}
      {settingCardsData.map((settingCard) => (
        <SettingCard
          key={settingCard.title[language as Language]}
          icon={settingCard.icon}
          title={settingCard.title[language as Language]}
          isPremium={settingCard.isPremium}
          isAddPic={settingCard.isAddPic}
          onClick={settingCard.onclick}
          isWallpic={settingCard.isWallPic}
          isRetouchPic={settingCard.isRetouchPic}
          isLast={settingCard.isLast}
        />
      ))}
      <Modal
        title="History"
        open={isHistoryModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        width={1000}
        footer={[
          <Button key="back" onClick={handleCancel}>
            Cancel
          </Button>,
          <PricingButton
            text="Ok"
            className="ml-2 rounded-lg"
            onClick={handleOk}
          />,
        ]}
      >
        {!isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 relative w-full">
            {historyData.length === 0 ? (
              <p className="absolute top-1/2 left-1/2 -translate-x-1/2 text-sm text-zinc-700">
                No image generated.
              </p>
            ) : (
              historyData.map((history) => (
                <GalleryItem key={history.id} {...history} />
              ))
            )}
          </div>
        ) : (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 text-sm text-zinc-700">
            <Spin />
          </div>
        )}
      </Modal>

      <Modal
        title="Add Product"
        open={showProductModal}
        footer={null}
        // onOk={()=> }
        onCancel={() => setShowProductModal(false)}
        // width={1000}
      >
        <div className="flex justify-between w-full gap-x-1 items-center">
          <div className="flex-1 flex w-[50%] flex-col gap-y-2 items-center justify-center border-r border-zinc-400 p-3 ">
            {productsText[language as Language]["from-device"].device}
            <p className="text-xs text-center text-green-600 ">
              {productSelectedFromDevice}
            </p>
            <PricingButton
              text={productsText[language as Language]["from-device"].upload}
              className="rounded-lg"
              onClick={handleAddProductPhotoClick}
            />
          </div>
          <div className="flex-1 flex w-[50%] flex-col gap-y-2 items-center justify-center p-3 ">
            {productsText[language as Language]["from-library"].library}
            <p className="text-xs text-center text-zinc-600">
              {productSelectedFromLibrary}
            </p>
            <PricingButton
              text={productsText[language as Language]["from-library"].library}
              className="rounded-lg"
              onClick={handleLibraryUpload}
            />
          </div>
        </div>
      </Modal>

      {showLibraryModal && (
        <LibraryModal
          showLibraryModal={showLibraryModal}
          onModalClose={closeLibraryModal}
          onLibraryUpload={handleProductUpload}
          template={template}
        />
      )}

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <input
        type="file"
        accept="image/*"
        ref={interiorInputRef}
        style={{ display: "none" }}
        onChange={handleInteriorFileChange}
      />
      <input
        type="file"
        accept="image/*"
        ref={retouchInputRef}
        style={{ display: "none" }}
        onChange={handleRetouchFileChange}
      />
      <input
        type="file"
        accept="image/*"
        ref={productInputRef}
        style={{ display: "none" }}
        onChange={handleProductFileChange}
      />
    </div>
  );
};

export default GenerationSettingContainer;
