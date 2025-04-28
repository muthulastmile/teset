export const surfaceLibraryMaterialOptions = [
  "Wood",
  "Title",
  "Vinyl",
  "Wallpaper",
  "Concrete",
];

export const surfaceLibraryFinishOptions = [
  "Matte",
  "Glossy",
  "Brushed",
  "Textured",
  "Polished",
];

export const surfaceLibraryBrandOptions = [
  "Tarkett",
  "Quick-Step",
  "Farrow & Ball",
  "Porcelanosa",
  "Gerflor",
];

export const surfaceLibraryDropdownSubOptions = {
  en: {
    Material: ["Wood", "Title", "Vinyl", "Wallpaper", "Concrete"],
    Finish: ["Matte", "Glossy", "Brushed", "Textured", "Polished"],
    Brand: ["Tarkett", "Quick-Step", "Farrow & Ball", "Porcelanosa", "Gerflor"],
  },
};

export const surfaceLibraryCategories = [
  { id: "All", label: "All Surface", icon: "grid" },
  { id: "Floor", label: "Floor", icon: "layout" },
  { id: "Wall", label: "Wall", icon: "wall" },
];

export const Material = {
  key: "Material",
  dropdownKey: "materialDropdown",
  dropdownItems: ["All", "Wood", "Title", "Vinyl", "Wallpaper", "Concrete"],
  en: {
    label: "Material",
    dropdownItems: ["All", "Wood", "Title", "Vinyl", "Wallpaper", "Concrete"],
  },
  fr: {
    label: "Matériel",
    dropdownItems: ["All", "Bois", "Titre", "Vinyle", "Papier peint", "Béton"],
  },
  es: {
    label: "Material",
    dropdownItems: [
      "All",
      "Madera",
      "Título",
      "Vinilo",
      "Papel pintado",
      "Concreto",
    ],
  },
  ko: {
    label: "재료",
    dropdownItems: ["All", "목재", "제목", "비닐", "벽지", "콘크리트"],
  },
};

export const Finish = {
  key: "Finish",
  dropdownKey: "finishDropdown",
  dropdownItems: ["All", "Matte", "Glossy", "Brushed", "Textured", "Polished"],
  en: {
    label: "Finish",
    dropdownItems: [
      "All",
      "Matte",
      "Glossy",
      "Brushed",
      "Textured",
      "Polished",
    ],
  },
  fr: {
    label: "Finition",
    dropdownItems: ["All", "Mat", "Brillant", "Brossé", "Texturé", "Brillante"],
  },
  es: {
    label: "Finalizar",
    dropdownItems: [
      "All",
      "Mate",
      "Lustroso",
      "Cepillado",
      "Texturizado",
      "Pulido",
    ],
  },
  ko: {
    label: "마치다",
    dropdownItems: ["All", "매트", "광택", "브러시드", "질감이 있는", "우아한"],
  },
};

export const Brand = {
  key: "Brand",
  dropdownKey: "brandDropdown",
  dropdownItems: [
    "All",
    "Tarkett",
    "Quick-Step",
    "Farrow & Ball",
    "Porcelanosa",
    "Gerflor",
  ],
  en: {
    label: "Brand",
    dropdownItems: [
      "All",
      "Tarkett",
      "Quick-Step",
      "Farrow & Ball",
      "Porcelanosa",
      "Gerflor",
    ],
  },
  fr: {
    label: "Marque",
    dropdownItems: [
      "All",
      "Tarkett",
      "Quick-Step",
      "Farrow & Ball",
      "Porcelanosa",
      "Gerflor",
    ],
  },
  es: {
    label: "Marca",
    dropdownItems: [
      "All",
      "Tarkett",
      "Quick-Step",
      "Farrow & Ball",
      "Porcelanosa",
      "Gerflor",
    ],
  },
  ko: {
    label: "상표",
    dropdownItems: [
      "All",
      "타켓",
      "빠른 단계",
      "패로 앤 볼",
      "포르셀라노사",
      "게르플로르",
    ],
  },
};

export const options = [Material, Finish, Brand];
export const filtersHeader = {
  en: "Filters",
  fr: "Filtres",
  es: "Filtros",
  ko: "필터",
};

export const librariesList = [
  {
    id: 1,
    en: {
      title: "Common Bond Wall",
      description:
        "A common bond wall is a shared structural wall between two adjoining properties, typically in multi-unit buildings, that provides support and stability while acting as a barrier for sound and heat transfer.",
      thumbnail: "",
      material: "Wallpaper",
      finish: "Textured",
      brand: "Farrow & Ball",
      category: "Wall",
      img_thumbnail: "common_bond.jpg",
    },
    fr: {
      title: "Mur de liaison commun",
      description:
        "Un mur de liaison commun est un mur structurel partagé entre deux propriétés adjacentes, généralement dans des immeubles à plusieurs unités, qui fournit un soutien et une stabilité tout en agissant comme une barrière pour le transfert de son et de chaleur.",
      thumbnail: "",
      material: "Papier peint",
      finish: "Texturé",
      brand: "Farrow & Ball",
      category: "Wall",
      img_thumbnail: "common_bond.jpg",
    },
    es: {
      title: "Muro de bonos comunes",
      description:
        "Un muro de unión común es un muro estructural compartido entre dos propiedades contiguas, generalmente en edificios de varias unidades, que brinda soporte y estabilidad al tiempo que actúa como barrera para la transferencia de sonido y calor.",
      thumbnail: "",
      material: "Papel pintado",
      finish: "Texturizado",
      brand: "Farrow & Ball",
      category: "Wall",
      img_thumbnail: "common_bond.jpg",
    },
    ko: {
      title: "공통 본드 벽",
      description:
        "공통 접합벽은 일반적으로 다세대 건물에서 서로 인접한 두 건물 사이에 설치하는 공유 구조적 벽으로, 소리와 열 전달을 차단하는 동시에 지지력과 안정성을 제공합니다.",
      thumbnail: "",
      material: "벽지",
      finish: "질감이 있는",
      brand: "패로 앤 볼",
      category: "Wall",
      img_thumbnail: "common_bond.jpg",
    },
  },
  {
    id: 2,
    en: {
      title: "Solid Hardwood",
      description: "Solid Hardwood Flooring",
      thumbnail: "",
      material: "Concrete",
      finish: "Textured",
      brand: "Quick-Step",
      category: "Floor",
      img_thumbnail: "solid-hardwood.jpeg",
    },
    fr: {
      title: "Bois dur massif",
      description: "Parquet en bois massif",
      thumbnail: "",
      material: "Béton",
      finish: "Texturé",
      brand: "Quick-Step",
      category: "Floor",
      img_thumbnail: "solid-hardwood.jpeg",
    },
    es: {
      title: "Madera maciza",
      description: "Pisos de madera maciza",
      thumbnail: "",
      material: "Concreto",
      finish: "Texturé",
      brand: "Quick-Step",
      category: "Floor",
      img_thumbnail: "solid-hardwood.jpeg",
    },
    ko: {
      title: "단단한 나무",
      description: "견고한 단단한 나무 바닥",
      thumbnail: "",
      material: "콘크리트",
      finish: "질감이 있는",
      brand: "질감이 있는",
      category: "Floor",
      img_thumbnail: "solid-hardwood.jpeg",
    },
  },
  {
    id: 3,
    en: {
      title: "Engineered Hardwood",
      description: "Engineered Hardwood Flooring",
      thumbnail: "",
      material: "Wood",
      finish: "Glossy",
      brand: "Tarkett",
      category: "Floor",
      img_thumbnail: "engineered_hardwood.webp",
    },
    fr: {
      title: "Bois dur d'ingénierie",
      description: "Parquet contrecollé",
      thumbnail: "",
      material: "Bois",
      finish: "Brillant",
      brand: "Tarkett",
      category: "Floor",
      img_thumbnail: "engineered_hardwood.webp",
    },
    es: {
      title: "Madera dura diseñada",
      description: "Pisos de madera de ingeniería",
      thumbnail: "",
      material: "Madera",
      finish: "Lustroso",
      brand: "Tarkett",
      category: "Floor",
      img_thumbnail: "engineered_hardwood.webp",
    },
    ko: {
      title: "엔지니어드 하드우드",
      description: "엔지니어링 하드우드 바닥재",
      thumbnail: "",
      material: "목재",
      finish: "광택",
      brand: "타켓",
      category: "Floor",
      img_thumbnail: "engineered_hardwood.webp",
    },
  },
  {
    id: 4,
    en: {
      title: "Soldier Course",
      description: "Soldier Course Wall",
      thumbnail: "",
      material: "Concrete",
      finish: "Polished",
      brand: "Gerflor",
      category: "Wall",
      img_thumbnail: "soldier_course.jpg",
    },
    fr: {
      title: "Cours de soldat",
      description: "Mur de cours de soldat",
      thumbnail: "",
      material: "Béton",
      finish: "Brillante",
      brand: "Gerflor",
      category: "Wall",
      img_thumbnail: "soldier_course.jpg",
    },
    es: {
      title: "Curso de soldado",
      description: "Muro del curso de soldado",
      thumbnail: "",
      material: "Concreto",
      finish: "Pulido",
      brand: "Gerflor",
      category: "Wall",
      img_thumbnail: "soldier_course.jpg",
    },
    ko: {
      title: "군인 코스",
      description: "군인 코스 벽",
      thumbnail: "",
      material: "콘크리트",
      finish: "우아한",
      brand: "게르플로르",
      category: "Wall",
      img_thumbnail: "soldier_course.jpg",
    },
  },
  {
    id: 5,
    en: {
      title: "Stacked Bond",
      description: "Stacked Bond Wall",
      thumbnail: "",
      material: "Vinyl",
      finish: "Textured",
      brand: "Quick-Step",
      category: "Wall",
      img_thumbnail: "stacked_bond.jpg",
    },
    fr: {
      title: "Obligation empilée",
      description: "Mur de liaison empilé",
      thumbnail: "",
      material: "Vinyle",
      finish: "Texturé",
      brand: "Quick-Step",
      category: "Wall",
      img_thumbnail: "stacked_bond.jpg",
    },
    es: {
      title: "Bono apilado",
      description: "Muro de enlace apilado",
      thumbnail: "",
      material: "Vinilo",
      finish: "Textura",
      brand: "Quick-Step",
      category: "Wall",
      img_thumbnail: "stacked_bond.jpg",
    },
    ko: {
      title: "누적채권",
      description: "적층형 본드 월",
      thumbnail: "",
      material: "비닐",
      finish: "조직",
      brand: "빠른 단계",
      category: "Wall",
      img_thumbnail: "stacked_bond.jpg",
    },
  },
];
