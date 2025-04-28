import { Service } from "@/types/service";

interface Services {
  en: Service[];
  fr: Service[];
  es: Service[];
  ko: Service[];
}

export const services: Services = {
  en: [
    {
      id: "design-from-text-ai",
      title: "Design from Text AI",
      description:
        "Generate entire designs from text prompts in seconds using cutting-edge AI.",
      image: "/images/newText2Design.png",
      categories: ["Render Enhancer"],
      createdAt: "",
      features: [
        "4K Resolution",
        "Lighting Enhancement",
        "Material Optimization",
      ],
      status: "available",
      templateKey: "text2image",
    },
    {
      id: "redecoration-ai",
      title: "Redecoration AI",
      description:
        "Reimagine interiors with fresh color schemes, layouts, and styles powered by AI.",
      image: "/images/newRedecoration.png",
      createdAt: "",
      categories: ["Design"],
      features: ["Style Transfer", "Texture Synthesis", "Color Harmonization"],
      status: "available",
      templateKey: "redecoration",
    },
    {
      id: "staging-master-ai",
      title: "Structure Master AI",
      description:
        "Stage properties virtually for real estate marketing with AI-driven furniture placement.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      categories: ["Modeling"],
      createdAt: "",
      features: ["3D Generation", "Structural Analysis", "Form Optimization"],
      status: "available",
      templateKey: "staging",
    },
    {
      id: "sketch-ai",
      title: "Sketch AI",
      description:
        "Transform rough sketches into refined architectural designs using advanced AI.",
      image: "/images/newSketch.png",
      categories: ["Landscapes"],
      createdAt: "",
      features: ["Plant Selection", "Terrain Modeling", "Water Features"],
      status: "available",
      templateKey: "sketch",
    },
    {
      id: "product-staging",
      title: "Product staging",
      description:
        "Visualize furniture arrangements in real time with photorealistic AI rendering.",
      image: "/images/product-staging.jpeg",
      categories: ["Materials"],
      createdAt: "",
      features: ["Texture Generation", "PBR Materials", "Custom Patterns"],
      status: "available",
      templateKey: "product-staging",
    },
    {
      id: "wall-master-ai",
      title: "Wall Master AI",
      description:
        "Experiment with wall textures, colors, and finishes to find the perfect look for your space.",
      image: "/images/newWallAI.png",
      categories: ["Lighting"],
      createdAt: "",
      features: ["Dynamic Lighting", "Shadow Analysis", "Time-of-day Studies"],
      status: "available",
      templateKey: "wall-staging",
    },
    {
      id: "floor-master-ai",
      title: "Floor Master AI",
      description:
        "Experiment with different floor plans, materials, and finishes to find the perfect look for your space.",
      image: "/images/newFloor.png",
      categories: ["Lighting"],
      createdAt: "",
      features: ["Dynamic Lighting", "Shadow Analysis", "Time-of-day Studies"],
      status: "available",
      templateKey: "floor-ai",
    },
    {
      id: "moodboard-transfer",
      title: "Moodboard transfer",
      description:
        "Upload a moodboard and your room photo to instantly harmonize colors—preview, tweak with a slider, and download.",
      image: "/images/moodboard-transfer.jpeg",
      categories: ["Lighting"],
      createdAt: "",
      features: ["Dynamic Lighting", "Time-of-day Studies", "colors—preview"],
      status: "available",
      templateKey: "moodboard-transfer",
    },
  ],
  fr: [
    {
      id: "design-from-text-ai",
      title: "Conception à partir de texte IA",
      description:
        "Générez des conceptions entières à partir d'invites textuelles en quelques secondes grâce à une IA de pointe.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      categories: ["Amélioration du rendu"],
      createdAt: "",
      features: [
        "Résolution 4K",
        "Amélioration de l'éclairage",
        "Optimisation des matériaux",
      ],
      status: "available",
      templateKey: "text2image",
    },
    {
      id: "redecoration-ai",
      title: "Redécoration IA",
      description:
        "Réimaginez les intérieurs avec de nouvelles palettes de couleurs, dispositions et styles grâce à l'IA.",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
      createdAt: "",
      categories: ["Design"],
      features: [
        "Transfert de style",
        "Synthèse de texture",
        "Harmonisation des couleurs",
      ],
      status: "available",
      templateKey: "redecoration",
    },
    {
      id: "staging-master-ai",
      title: "Maître de mise en scène IA",
      description:
        "Mettez en scène des propriétés virtuellement pour le marketing immobilier grâce au placement de meubles par IA.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      categories: ["Modélisation"],
      createdAt: "",
      features: [
        "Génération 3D",
        "Analyse structurelle",
        "Optimisation des formes",
      ],
      status: "available",
      templateKey: "staging",
    },
    {
      id: "sketch-ai",
      title: "Croquis IA",
      description:
        "Transformez des croquis bruts en conceptions architecturales raffinées grâce à une IA avancée.",
      image:
        "https://images.unsplash.com/photo-1501685532562-aa6846b14a0e?q=80&w=1200&auto=format&fit=crop",
      categories: ["Paysages"],
      createdAt: "",
      features: [
        "Sélection de plantes",
        "Modélisation de terrain",
        "Caractéristiques aquatiques",
      ],
      status: "available",
      templateKey: "sketch",
    },
    {
      id: "product-staging",
      title: "Mise en scène de produit",
      description:
        "Visualisez l'agencement des meubles en temps réel avec un rendu photoréaliste par IA.",
      image:
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop",
      categories: ["Matériaux"],
      createdAt: "",
      features: [
        "Génération de textures",
        "Matériaux PBR",
        "Motifs personnalisés",
      ],
      status: "available",
      templateKey: "product-staging",
    },
    {
      id: "wall-master-ai",
      title: "Maître des murs IA",
      description:
        "Expérimentez différentes textures, couleurs et finitions murales pour trouver le look parfait pour votre espace.",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      categories: ["Éclairage"],
      createdAt: "",
      features: [
        "Éclairage dynamique",
        "Analyse des ombres",
        "Études d'ensoleillement",
      ],
      status: "available",
      templateKey: "wall-staging",
    },
    {
      id: "floor-master-ai",
      title: "Maître des sols IA",
      description:
        "Expérimentez différents plans d'étage, matériaux et finitions pour trouver le look parfait pour votre espace.",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      categories: ["Éclairage"],
      createdAt: "",
      features: [
        "Éclairage dynamique",
        "Analyse des ombres",
        "Études d'ensoleillement",
      ],
      status: "available",
      templateKey: "floor-ai",
    },
    {
      id: "moodboard-transfer",
      title: "Transfert de moodboard",
      description:
        "Téléchargez un moodboard et une photo de votre pièce pour harmoniser instantanément les couleurs — prévisualisez, ajustez avec un curseur et téléchargez.",
      image: "/images/moodboard-transfer.jpeg",
      categories: ["Éclairage"],
      createdAt: "",
      features: [
        "Éclairage dynamique",
        "Études selon l'heure de la journée",
        "couleurs — aperçu",
      ],
      status: "available",
      templateKey: "moodboard-transfer",
    },
  ],
  ko: [
    {
      id: "design-from-text-ai",
      title: "텍스트에서 디자인 AI",
      description:
        "최첨단 AI를 사용하여 텍스트 프롬프트에서 몇 초 만에 전체 디자인을 생성하세요.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      categories: ["렌더링 향상"],
      createdAt: "",
      features: ["4K 해상도", "조명 향상", "재질 최적화"],
      status: "available",
      templateKey: "text2image",
    },
    {
      id: "redecoration-ai",
      title: "재장식 AI",
      description:
        "AI를 사용하여 새로운 색상 조합, 레이아웃 및 스타일로 실내 공간을 재구성하세요.",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
      createdAt: "",
      categories: ["디자인"],
      features: ["스타일 전환", "텍스처 합성", "색상 조화"],
      status: "available",
      templateKey: "redecoration",
    },
    {
      id: "staging-master-ai",
      title: "구조 마스터 AI",
      description:
        "부동산 마케팅을 위해 AI 기반 가구 배치를 활용하여 가상 무대 연출을 해보세요.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      categories: ["모델링"],
      createdAt: "",
      features: ["3D 생성", "구조 분석", "형태 최적화"],
      status: "available",
      templateKey: "staging",
    },
    {
      id: "sketch-ai",
      title: "스케치 AI",
      description:
        "거친 스케치를 AI를 사용하여 세련된 건축 디자인으로 변환하세요.",
      image:
        "https://images.unsplash.com/photo-1501685532562-aa6846b14a0e?q=80&w=1200&auto=format&fit=crop",
      categories: ["조경"],
      createdAt: "",
      features: ["식물 선택", "지형 모델링", "수경 요소"],
      status: "available",
      templateKey: "sketch",
    },
    {
      id: "product-staging",
      title: "제품 연출",
      description:
        "AI 기반 포토리얼리스틱 렌더링으로 실시간 가구 배치를 시각화하세요.",
      image:
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop",
      categories: ["재료"],
      createdAt: "",
      features: ["텍스처 생성", "PBR 재료", "사용자 정의 패턴"],
      status: "available",
      templateKey: "product-staging",
    },
    {
      id: "wall-master-ai",
      title: "벽 마스터 AI",
      description:
        "벽 텍스처, 색상 및 마감을 실험하여 공간에 완벽한 분위기를 연출하세요.",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      categories: ["조명"],
      createdAt: "",
      features: ["동적 조명", "그림자 분석", "시간대별 조명 연구"],
      status: "available",
      templateKey: "wall-staging",
    },
    {
      id: "floor-master-ai",
      title: "바닥 마스터 AI",
      description:
        "다양한 바닥 디자인, 재질 및 마감을 실험하여 완벽한 스타일을 찾아보세요.",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      categories: ["조명"],
      createdAt: "",
      features: ["동적 조명", "그림자 분석", "시간대별 조명 연구"],
      status: "available",
      templateKey: "floor-ai",
    },
    {
      id: "moodboard-transfer",
      title: "무드보드 전송",
      description:
        "무드보드와 방 사진을 업로드하여 즉시 색상을 조화시키세요 — 미리보기, 슬라이더로 조정하고 다운로드하세요.",
      image: "/images/moodboard-transfer.jpeg",
      categories: ["조명"],
      createdAt: "",
      features: ["다이나믹 조명", "시간대별 연구", "색상 — 미리보기"],
      status: "available",
      templateKey: "moodboard-transfer",
    },
  ],
  es: [
    {
      id: "design-from-text-ai",
      title: "Diseño desde Texto IA",
      description:
        "Genera diseños completos a partir de indicaciones de texto en segundos con IA de última generación.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      categories: ["Mejorador de renderizado"],
      createdAt: "",
      features: [
        "Resolución 4K",
        "Mejora de iluminación",
        "Optimización de materiales",
      ],
      status: "available",
      templateKey: "text2image",
    },
    {
      id: "redecoration-ai",
      title: "Redecoración IA",
      description:
        "Reimagina interiores con nuevas combinaciones de colores, distribuciones y estilos impulsados por IA.",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
      createdAt: "",
      categories: ["Diseño"],
      features: [
        "Transferencia de estilo",
        "Síntesis de texturas",
        "Armonización de colores",
      ],
      status: "available",
      templateKey: "redecoration",
    },
    {
      id: "staging-master-ai",
      title: "Estructura Master IA",
      description:
        "Escenifica propiedades virtualmente para marketing inmobiliario con IA que organiza muebles.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      categories: ["Modelado"],
      createdAt: "",
      features: [
        "Generación 3D",
        "Análisis estructural",
        "Optimización de formas",
      ],
      status: "available",
      templateKey: "staging",
    },
    {
      id: "sketch-ai",
      title: "Boceto IA",
      description:
        "Convierte bocetos básicos en diseños arquitectónicos detallados con IA avanzada.",
      image:
        "https://images.unsplash.com/photo-1501685532562-aa6846b14a0e?q=80&w=1200&auto=format&fit=crop",
      categories: ["Paisajismo"],
      createdAt: "",
      features: [
        "Selección de plantas",
        "Modelado de terreno",
        "Elementos acuáticos",
      ],
      status: "available",
      templateKey: "sketch",
    },
    {
      id: "product-staging",
      title: "Escenificación de productos",
      description:
        "Visualiza la disposición de muebles en tiempo real con renderizado fotorealista basado en IA.",
      image:
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop",
      categories: ["Materiales"],
      createdAt: "",
      features: [
        "Generación de texturas",
        "Materiales PBR",
        "Patrones personalizados",
      ],
      status: "available",
      templateKey: "product-staging",
    },
    {
      id: "wall-master-ai",
      title: "Pared Master IA",
      description:
        "Experimenta con texturas, colores y acabados de paredes para encontrar el estilo perfecto para tu espacio.",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      categories: ["Iluminación"],
      createdAt: "",
      features: [
        "Iluminación dinámica",
        "Análisis de sombras",
        "Estudios de luz por hora del día",
      ],
      status: "available",
      templateKey: "wall-staging",
    },
    {
      id: "floor-master-ai",
      title: "Suelo Master IA",
      description:
        "Experimenta con diferentes planos de suelo, materiales y acabados para encontrar el estilo perfecto.",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      categories: ["Iluminación"],
      createdAt: "",
      features: [
        "Iluminación dinámica",
        "Análisis de sombras",
        "Estudios de luz por hora del día",
      ],
      status: "available",
      templateKey: "floor-ai",
    },
    {
      id: "moodboard-transfer",
      title: "Transferencia de moodboard",
      description:
        "Sube un moodboard y una foto de tu habitación para armonizar instantáneamente los colores — vista previa, ajusta con un deslizador y descarga.",
      image: "/images/moodboard-transfer.jpeg",
      categories: ["Iluminación"],
      createdAt: "",
      features: [
        "Iluminación dinámica",
        "Estudios de hora del día",
        "colores — vista previa",
      ],
      status: "available",
      templateKey: "moodboard-transfer",
    },
  ],
};
