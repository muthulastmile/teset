import { Language } from "@/store/languageSlice";
import { Tutorial, TutorialFiltersNew } from "@/types/tutorial";

interface FetchTutorialsParams {
  category: string;
  search: string;
  filters: TutorialFiltersNew;
  lang: Language;
}
interface MockTutorials {
  en: Tutorial[];
  fr: Tutorial[];
  ko: Tutorial[];
  es: Tutorial[];
}

// const mockTutorials: Tutorial[] = [
//   {
//     id: "1",
//     title: "Getting Started with Render AI",
//     description:
//       "Learn the basics of our powerful Render AI tool for architectural visualization.",
//     thumbnail: "https://youtu.be/I-8ur3hBTnM?si=JzZic39pTzRjQCd7",
//     duration: 360,
//     difficulty: "Beginner",
//     category: "render",
//     views: 1500,
//     uploadDate: "2024-03-20T10:00:00Z",
//   },
//   // {
//   //   id: "2",
//   //   title: "Advanced Lighting Techniques",
//   //   description:
//   //     "Master advanced lighting techniques to create stunning architectural renders.",
//   //   thumbnail:
//   //     "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop",
//   //   duration: 480,
//   //   difficulty: "Advanced",
//   //   category: "render",
//   //   views: 2300,
//   //   uploadDate: "2024-03-19T15:30:00Z",
//   // },
//   {
//     id: "3",
//     title: "Text-to-Image Mastery",
//     description:
//       "Transform your text descriptions into stunning architectural visualizations.",
//     thumbnail: "https://youtu.be/ifiHl3GMqHg?si=VpcqOMeZXTV8b6dP",
//     duration: 420,
//     difficulty: "Intermediate",
//     category: "text-to-image",
//     views: 1800,
//     uploadDate: "2024-03-18T09:15:00Z",
//   },
//   {
//     id: "4",
//     title: "Interior Redecoration Basics",
//     description:
//       "Learn how to quickly transform interior spaces using our AI tools.",
//     thumbnail: "https://youtu.be/24OYlFU0OO8?si=srjKbsiH6qt0Scnk",
//     duration: 300,
//     difficulty: "Beginner",
//     category: "redecoration",
//     views: 2100,
//     uploadDate: "2024-03-17T14:20:00Z",
//   },
//   {
//     id: "5",
//     title: "Sketch to Render Pipeline",
//     description:
//       "Convert your hand sketches into professional 3D visualizations.",
//     thumbnail: "https://youtu.be/iXndC3Etk5o?si=_JYFInZPc2xIr55s",
//     duration: 450,
//     difficulty: "Intermediate",
//     category: "sketch",
//     views: 1600,
//     uploadDate: "2024-03-16T11:45:00Z",
//   },
//   // {
//   //   id: "6",
//   //   title: "Floor Plan Generation",
//   //   description:
//   //     "Create efficient and beautiful floor plans using AI assistance.",
//   //   thumbnail:
//   //     "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=2940&auto=format&fit=crop",
//   //   duration: 390,
//   //   difficulty: "Beginner",
//   //   category: "floor",
//   //   views: 1900,
//   //   uploadDate: "2024-03-15T16:00:00Z",
//   // },
//   // {
//   //   id: "7",
//   //   title: "Wall Texturing Techniques",
//   //   description:
//   //     "Master the art of creating realistic wall textures and patterns.",
//   //   thumbnail:
//   //     "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2940&auto=format&fit=crop",
//   //   duration: 330,
//   //   difficulty: "Advanced",
//   //   category: "wall",
//   //   views: 1700,
//   //   uploadDate: "2024-03-14T13:30:00Z",
//   // },
//   // {
//   //   id: "8",
//   //   title: "Photorealistic Materials",
//   //   description:
//   //     "Learn to create and apply photorealistic materials to your renders.",
//   //   thumbnail:
//   //     "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2940&auto=format&fit=crop",
//   //   duration: 420,
//   //   difficulty: "Advanced",
//   //   category: "render",
//   //   views: 2500,
//   //   uploadDate: "2024-03-13T10:15:00Z",
//   // },
//   {
//     id: "9",
//     title: "Style Transfer for Interiors",
//     description:
//       "Transform interior spaces by applying different architectural styles.",
//     thumbnail: "https://youtu.be/p1DRxjBDIME?si=LYsifE-MtSdMsDOj",
//     duration: 360,
//     difficulty: "Intermediate",
//     category: "text-to-image",
//     views: 2000,
//     uploadDate: "2024-03-12T09:45:00Z",
//   },
//   // {
//   //   id: "10",
//   //   title: "Quick Room Makeovers",
//   //   description: "Learn rapid room transformation techniques using AI tools.",
//   //   thumbnail:
//   //     "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2940&auto=format&fit=crop",
//   //   duration: 270,
//   //   difficulty: "Beginner",
//   //   category: "redecoration",
//   //   views: 1800,
//   //   uploadDate: "2024-03-11T14:20:00Z",
//   // },
//   {
//     id: "11",
//     title: "Concept to Reality",
//     description:
//       "Transform rough concept sketches into detailed architectural renders.",
//     thumbnail: "https://youtu.be/ifiHl3GMqHg?si=LPEpvDRDFU0fkOLY",
//     duration: 480,
//     difficulty: "Advanced",
//     category: "sketch",
//     views: 1900,
//     uploadDate: "2024-03-10T11:30:00Z",
//   },
//   // {
//   //   id: "12",
//   //   title: "Smart Space Planning",
//   //   description:
//   //     "Optimize space layouts using AI-powered floor planning tools.",
//   //   thumbnail:
//   //     "https://images.unsplash.com/photo-1618219944336-4e87f39076e4?q=80&w=2940&auto=format&fit=crop",
//   //   duration: 345,
//   //   difficulty: "Intermediate",
//   //   category: "floor",
//   //   views: 1700,
//   //   uploadDate: "2024-03-09T15:45:00Z",
//   // },
// ];

const mockTutorials: MockTutorials = {
  en: [
    {
      id: "1",
      title: "Getting Started with Render AI",
      description:
        "Learn the basics of our powerful Render AI tool for architectural visualization.",
      thumbnail: "https://youtu.be/I-8ur3hBTnM?si=JzZic39pTzRjQCd7",
      duration: 360,
      difficulty: "Beginner",
      category: "render",
      views: 1500,
      uploadDate: "2024-03-20T10:00:00Z",
    },
    {
      id: "3",
      title: "Text-to-Image Mastery",
      description:
        "Transform your text descriptions into stunning architectural visualizations.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=VpcqOMeZXTV8b6dP",
      duration: 420,
      difficulty: "Intermediate",
      category: "text-to-image",
      views: 1800,
      uploadDate: "2024-03-18T09:15:00Z",
    },
    {
      id: "4",
      title: "Interior Redecoration Basics",
      description:
        "Learn how to quickly transform interior spaces using our AI tools.",
      thumbnail: "https://youtu.be/24OYlFU0OO8?si=srjKbsiH6qt0Scnk",
      duration: 300,
      difficulty: "Beginner",
      category: "redecoration",
      views: 2100,
      uploadDate: "2024-03-17T14:20:00Z",
    },
    {
      id: "5",
      title: "Sketch to Render Pipeline",
      description:
        "Convert your hand sketches into professional 3D visualizations.",
      thumbnail: "https://youtu.be/iXndC3Etk5o?si=_JYFInZPc2xIr55s",
      duration: 450,
      difficulty: "Intermediate",
      category: "sketch",
      views: 1600,
      uploadDate: "2024-03-16T11:45:00Z",
    },
    {
      id: "9",
      title: "Style Transfer for Interiors",
      description:
        "Transform interior spaces by applying different architectural styles.",
      thumbnail: "https://youtu.be/p1DRxjBDIME?si=LYsifE-MtSdMsDOj",
      duration: 360,
      difficulty: "Intermediate",
      category: "text-to-image",
      views: 2000,
      uploadDate: "2024-03-12T09:45:00Z",
    },
    {
      id: "11",
      title: "Concept to Reality",
      description:
        "Transform rough concept sketches into detailed architectural renders.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=LPEpvDRDFU0fkOLY",
      duration: 480,
      difficulty: "Advanced",
      category: "sketch",
      views: 1900,
      uploadDate: "2024-03-10T11:30:00Z",
    },
  ],
  fr: [
    {
      id: "1",
      title: "Premiers pas avec Render AI",
      description:
        "Apprenez les bases de notre puissant outil Render AI pour la visualisation architecturale.",
      thumbnail: "https://youtu.be/I-8ur3hBTnM?si=JzZic39pTzRjQCd7",
      duration: 360,
      difficulty: "Débutant",
      category: "render",
      views: 1500,
      uploadDate: "2024-03-20T10:00:00Z",
    },
    {
      id: "3",
      title: "Maîtrise du Texte à Image",
      description:
        "Transformez vos descriptions textuelles en superbes visualisations architecturales.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=VpcqOMeZXTV8b6dP",
      duration: 420,
      difficulty: "Intermédiaire",
      category: "text-to-image",
      views: 1800,
      uploadDate: "2024-03-18T09:15:00Z",
    },
    {
      id: "4",
      title: "Bases de la Redécoration Intérieure",
      description:
        "Apprenez à transformer rapidement les espaces intérieurs à l'aide de nos outils d'IA.",
      thumbnail: "https://youtu.be/24OYlFU0OO8?si=srjKbsiH6qt0Scnk",
      duration: 300,
      difficulty: "Débutant",
      category: "redecoration",
      views: 2100,
      uploadDate: "2024-03-17T14:20:00Z",
    },
    {
      id: "5",
      title: "Pipeline Esquisse à Rendu",
      description:
        "Convertissez vos croquis à la main en visualisations 3D professionnelles.",
      thumbnail: "https://youtu.be/iXndC3Etk5o?si=_JYFInZPc2xIr55s",
      duration: 450,
      difficulty: "Intermédiaire",
      category: "sketch",
      views: 1600,
      uploadDate: "2024-03-16T11:45:00Z",
    },
    {
      id: "9",
      title: "Transfert de Style pour Intérieurs",
      description:
        "Transformez les espaces intérieurs en appliquant différents styles architecturaux.",
      thumbnail: "https://youtu.be/p1DRxjBDIME?si=LYsifE-MtSdMsDOj",
      duration: 360,
      difficulty: "Intermédiaire",
      category: "text-to-image",
      views: 2000,
      uploadDate: "2024-03-12T09:45:00Z",
    },
    {
      id: "11",
      title: "Du Concept à la Réalité",
      description:
        "Transformez des croquis conceptuels bruts en rendus architecturaux détaillés.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=LPEpvDRDFU0fkOLY",
      duration: 480,
      difficulty: "Avancé",
      category: "sketch",
      views: 1900,
      uploadDate: "2024-03-10T11:30:00Z",
    },
  ],
  es: [
    {
      id: "1",
      title: "Primeros pasos con Render AI",
      description:
        "Aprende los conceptos básicos de nuestra potente herramienta Render AI para la visualización arquitectónica.",
      thumbnail: "https://youtu.be/I-8ur3hBTnM?si=JzZic39pTzRjQCd7",
      duration: 360,
      difficulty: "Principiante",
      category: "render",
      views: 1500,
      uploadDate: "2024-03-20T10:00:00Z",
    },
    {
      id: "3",
      title: "Dominio de Texto a Imagen",
      description:
        "Transforma tus descripciones de texto en impresionantes visualizaciones arquitectónicas.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=VpcqOMeZXTV8b6dP",
      duration: 420,
      difficulty: "Intermedio",
      category: "text-to-image",
      views: 1800,
      uploadDate: "2024-03-18T09:15:00Z",
    },
    {
      id: "4",
      title: "Conceptos básicos de redecoración de interiores",
      description:
        "Aprende a transformar rápidamente espacios interiores utilizando nuestras herramientas de IA.",
      thumbnail: "https://youtu.be/24OYlFU0OO8?si=srjKbsiH6qt0Scnk",
      duration: 300,
      difficulty: "Principiante",
      category: "redecoration",
      views: 2100,
      uploadDate: "2024-03-17T14:20:00Z",
    },
    {
      id: "5",
      title: "Pipeline de boceto a renderizado",
      description:
        "Convierte tus bocetos a mano en visualizaciones 3D profesionales.",
      thumbnail: "https://youtu.be/iXndC3Etk5o?si=_JYFInZPc2xIr55s",
      duration: 450,
      difficulty: "Intermedio",
      category: "sketch",
      views: 1600,
      uploadDate: "2024-03-16T11:45:00Z",
    },
    {
      id: "9",
      title: "Transferencia de estilo para interiores",
      description:
        "Transforma espacios interiores aplicando diferentes estilos arquitectónicos.",
      thumbnail: "https://youtu.be/p1DRxjBDIME?si=LYsifE-MtSdMsDOj",
      duration: 360,
      difficulty: "Intermedio",
      category: "text-to-image",
      views: 2000,
      uploadDate: "2024-03-12T09:45:00Z",
    },
    {
      id: "11",
      title: "Del concepto a la realidad",
      description:
        "Transforma bocetos conceptuales en bruto en renders arquitectónicos detallados.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=LPEpvDRDFU0fkOLY",
      duration: 480,
      difficulty: "Avanzado",
      category: "sketch",
      views: 1900,
      uploadDate: "2024-03-10T11:30:00Z",
    },
  ],
  ko: [
    {
      id: "1",
      title: "Render AI 시작하기",
      description:
        "건축 시각화를 위한 강력한 Render AI 도구의 기본 사항을 배우세요.",
      thumbnail: "https://youtu.be/I-8ur3hBTnM?si=JzZic39pTzRjQCd7",
      duration: 360,
      difficulty: "초급",
      category: "render",
      views: 1500,
      uploadDate: "2024-03-20T10:00:00Z",
    },
    {
      id: "3",
      title: "텍스트-이미지 마스터",
      description: "텍스트 설명을 멋진 건축 시각화로 변환하세요.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=VpcqOMeZXTV8b6dP",
      duration: 420,
      difficulty: "중급",
      category: "text-to-image",
      views: 1800,
      uploadDate: "2024-03-18T09:15:00Z",
    },
    {
      id: "4",
      title: "실내 재장식 기초",
      description:
        "AI 도구를 사용하여 실내 공간을 빠르게 변환하는 방법을 배우세요.",
      thumbnail: "https://youtu.be/24OYlFU0OO8?si=srjKbsiH6qt0Scnk",
      duration: 300,
      difficulty: "초급",
      category: "redecoration",
      views: 2100,
      uploadDate: "2024-03-17T14:20:00Z",
    },
    {
      id: "5",
      title: "스케치-렌더링 파이프라인",
      description: "손 스케치를 전문적인 3D 시각화로 변환하세요.",
      thumbnail: "https://youtu.be/iXndC3Etk5o?si=_JYFInZPc2xIr55s",
      duration: 450,
      difficulty: "중급",
      category: "sketch",
      views: 1600,
      uploadDate: "2024-03-16T11:45:00Z",
    },
    {
      id: "9",
      title: "실내 스타일 전이",
      description: "다양한 건축 스타일을 적용하여 실내 공간을 변환하세요.",
      thumbnail: "https://youtu.be/p1DRxjBDIME?si=LYsifE-MtSdMsDOj",
      duration: 360,
      difficulty: "중급",
      category: "text-to-image",
      views: 2000,
      uploadDate: "2024-03-12T09:45:00Z",
    },
    {
      id: "11",
      title: "콘셉트에서 현실로",
      description:
        "대략적인 콘셉트 스케치를 상세한 건축 렌더링으로 변환하세요.",
      thumbnail: "https://youtu.be/ifiHl3GMqHg?si=LPEpvDRDFU0fkOLY",
      duration: 480,
      difficulty: "고급",
      category: "sketch",
      views: 1900,
      uploadDate: "2024-03-10T11:30:00Z",
    },
  ],
};

export class TutorialService {
  static async getTutorials({
    category,
    search,
    filters,
    lang,
  }: FetchTutorialsParams): Promise<Tutorial[]> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const tutorials = mockTutorials[lang as Language];
    let filteredTutorials = [...tutorials];

    if (category !== "all") {
      filteredTutorials = filteredTutorials.filter(
        (t) => t.category === category
      );
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredTutorials = filteredTutorials.filter(
        (t) =>
          t.title.toLowerCase().includes(searchLower) ||
          t.description.toLowerCase().includes(searchLower)
      );
    }

    if (filters.difficulties.length > 0) {
      filteredTutorials = filteredTutorials.filter((t) =>
        filters.difficulties.includes(t.difficulty)
      );
    }

    return filteredTutorials;
  }
}
