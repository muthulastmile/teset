import { useState } from "react";
import { Button } from "@/components/ui/button";
import { typography } from "@/lib/constants/typography";
// import { DeleteAccountDialog } from '../DeleteAccountDialog';

import { DeleteAccountDialog } from "../../settings/danger/DeleteAccountDialog";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

const dangerZoneTranslationText = {
  en: {
    title: "Danger Zone",
    header: {
      title: "Delete Account",
      content:
        "Once you delete your account, there is no going back. Please be certain.",
    },
    btnText: {
      download: "Download Account Data",
      delete: "Delete Account",
    },
  },
  fr: {
    title: "Zone de Danger",
    header: {
      title: "Supprimer le Compte",
      content:
        "Une fois votre compte supprimé, il n'y a pas de retour en arrière. Veuillez être certain.",
    },
    btnText: {
      download: "Télécharger les données du compte",
      delete: "Supprimer le compte",
    },
  },
  es: {
    title: "Zona de Peligro",
    header: {
      title: "Eliminar Cuenta",
      content:
        "Una vez que elimines tu cuenta, no hay vuelta atrás. Por favor, asegúrate.",
    },
    btnText: {
      download: "Descargar datos de la cuenta",
      delete: "Eliminar cuenta",
    },
  },
  ko: {
    title: "위험 구역",
    header: {
      title: "계정 삭제",
      content: "계정을 삭제하면 되돌릴 수 없습니다. 확실히 하세요.",
    },
    btnText: {
      download: "계정 데이터 다운로드",
      delete: "계정 삭제",
    },
  },
};
export function DangerZone() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const language = useSelector((state: RootState) => state.languageState);

  return (
    <section className="space-y-4">
      <h2 className={typography.heading.secondary}>
        {dangerZoneTranslationText[language as Language].title}
      </h2>

      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-red-700 mb-1">
              {dangerZoneTranslationText[language as Language].header.title}
            </h3>
            <p className="text-red-600 text-sm">
              {dangerZoneTranslationText[language as Language].header.content}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="ghost"
              className="border-red-300 text-red-600 hover:bg-red-50"
              onClick={() => (window.location.href = "/api/download-data")}
            >
              {dangerZoneTranslationText[language as Language].btnText.download}
            </Button>

            <Button variant="secondary" onClick={() => setIsDialogOpen(true)}>
              {dangerZoneTranslationText[language as Language].btnText.delete}
            </Button>
          </div>
        </div>
      </div>

      <DeleteAccountDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </section>
  );
}
