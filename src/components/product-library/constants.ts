export const Material = {
  key: "Material",
  dropdownKey: "materialDropdown",
  en: {
    label: "Material",
    dropdownItems: ["All", "Wood", "Fabric", "Metal", "Ceramic", "Glass"],
  },
  fr: {
    label: "Matériel",
    dropdownItems: ["All", "Bois", "Tissu", "Métal", "Céramique", " Verre"],
  },
  es: {
    label: "Material",
    dropdownItems: ["All", "Madera", "Tela", "Metal", "Cerámica", "Vidrio"],
  },
  ko: {
    label: "재료",
    dropdownItems: ["All", "나무", "직물", "금속", "도자기", "유리"],
  },
};

export const Style = {
  key: "Style",
  dropdownKey: "styleDropdown",
  en: {
    label: "Style",
    dropdownItems: [
      "All",
      "Modern",
      "Minimal",
      "Boho",
      "Scandinavian",
      "Classic",
    ],
  },
  fr: {
    label: "Style",
    dropdownItems: [
      "All",
      "Moderne",
      "Minimal",
      "Boho",
      "Scandinave",
      "Classique",
    ],
  },
  es: {
    label: "Estilo",
    dropdownItems: [
      "All",
      "Moderno",
      "Mínimo",
      "Bohemio",
      "Escandinavo",
      "Clásico",
    ],
  },
  ko: {
    label: "스타일",
    dropdownItems: [
      "All",
      "현대적인",
      "미니멀",
      "보헤미안",
      "스칸디나비아의",
      "클래식",
    ],
  },
};

export const Brand = {
  key: "Brand",
  dropdownKey: "brandDropdown",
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

export const Type = {
  key: "Type",
  dropdownKey: "typeDropdown",
  en: {
    label: "Type",
    dropdownItems: ["All", "Chair", "Sofa", "Mirror", "Vase", "Table Lamp"],
  },
  fr: {
    label: "Type",
    dropdownItems: [
      "All",
      "Chaise",
      "Canapé",
      "Miroir",
      "Vase",
      "Lampe de table",
    ],
  },
  es: {
    label: "Tipo",
    dropdownItems: [
      "All",
      "Silla",
      "Sofá",
      "Espejo",
      "Jarrón",
      "Lámpara de mesa",
    ],
  },
  ko: {
    label: "형태",
    dropdownItems: ["All", "의자", "소파", "거울", "꽃병", "탁상 램프"],
  },
};

export const options = [Material, Style, Brand, Type];

export const filtersHeader = {
  en: "Filters",
  fr: "Filtres",
  es: "Filtros",
  ko: "필터",
};

export const productLibraryCategories = [
  { id: "All", label: "All Products", icon: "grid" },
  { id: "Seating", label: "Seating", icon: "seat" },
  { id: "Wall Decor", label: "Wall Decor", icon: "wall" },
  { id: "Accessories", label: "Accessiories", icon: "accessiories" },
  { id: "Plants", label: "Plants", icon: "plants" },
  { id: "Lighting", label: "Lighting", icon: "lighting" },
  { id: "Furniture", label: "Small Furniture", icon: "furniture" },
];

export const productLibraries = [
  {
    id: 1,
    en: {
      title: "Wingback Chair",
      description: "Wingback Chair",
      material: "Wood",
      type: "Chair",
      style: "Minimal",
      brand: "Porcelanosa",
      category: "Seating",
      img_thumbnail: "wingback-chair.jpeg",
    },
    fr: {
      title: "Fauteuil à Oreilles",
      description: "Fauteuil à Oreilles",
      material: "Bois",
      type: "Chaise",
      style: "Minimaliste",
      brand: "Porcelanosa",
      category: "Seating",
      img_thumbnail: "wingback-chair.jpeg",
    },
    es: {
      title: "Sillón Orejero",
      description: "Sillón Orejero",
      material: "Madera",
      type: "Silla",
      style: "Minimalista",
      brand: "Porcelanosa",
      category: "Seating",
      img_thumbnail: "wingback-chair.jpeg",
    },
    ko: {
      title: "윙백 의자",
      description: "윙백 의자",
      material: "나무",
      type: "의자",
      style: "미니멀",
      brand: "포르셀라노사",
      category: "Seating",
      img_thumbnail: "wingback-chair.jpeg",
    },
  },
  {
    id: 2,
    en: {
      title: "Recliner Chair",
      description: "Recliner",
      material: "Wood",
      style: "Modern",
      brand: "Quick-Step",
      type: "Sofa",
      category: "Seating",
      img_thumbnail: "recliner.webp",
    },
    fr: {
      title: "Fauteuil Inclinable",
      description: "Inclinable",
      material: "Bois",
      style: "Moderne",
      brand: "Quick-Step",
      type: "Canapé",
      category: "Seating",
      img_thumbnail: "recliner.webp",
    },
    es: {
      title: "Sillón Reclinable",
      description: "Reclinable",
      material: "Madera",
      style: "Moderno",
      brand: "Quick-Step",
      type: "Sofá",
      category: "Seating",
      img_thumbnail: "recliner.webp",
    },
    ko: {
      title: "리클라이너 의자",
      description: "뒤로 젖혀지는",
      material: "나무",
      style: "현대적인",
      type: "소파",
      brand: "퀵스텝",
      category: "Seating",
      img_thumbnail: "recliner.webp",
    },
  },
  {
    id: 3,
    en: {
      title: "Wall Mirror",
      description: "Wall Mirror",
      material: "Glass",
      style: "Boho",
      type: "Mirror",
      brand: "Gerflor",
      category: "Wall Decor",
      img_thumbnail: "wall-mirror.jpeg",
    },
    fr: {
      title: "Miroir mural",
      description: "Miroir mural",
      material: "Verre",
      style: "Boho",
      type: "Miroir",
      brand: "Gerflor",
      category: "Wall Decor",
      img_thumbnail: "wall-mirror.jpeg",
    },
    es: {
      title: "Espejo de pared",
      description: "Espejo de pared",
      material: "Vidrio",
      style: "Bohemio",
      type: "Espejo",
      brand: "Gerflor",
      category: "Wall Decor",
      img_thumbnail: "wall-mirror.jpeg",
    },
    ko: {
      title: "벽걸이 거울",
      description: "벽걸이 거울",
      material: "유리",
      style: "보헤미안",
      type: "거울",
      brand: "제르플로르",
      category: "Wall Decor",
      img_thumbnail: "wall-mirror.jpeg",
    },
  },
];
