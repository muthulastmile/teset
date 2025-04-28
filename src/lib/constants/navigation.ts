import { Home, Palette, Image, DollarSign, BookOpen, BrickWall, Sofa } from "lucide-react";

// export const navigationItems = [
//   {
//     icon: Home,
//     label: "Home",
//     path: "/",
//   },
//   {
//     icon: Palette,
//     label: "Design Studio",
//     path: "/design-studio",
//   },
//   {
//     icon: Image,
//     label: "My Gallery",
//     path: "/gallery",
//   },
//   {
//     icon: DollarSign,
//     label: "Pricing",
//     path: "/pricing",
//   },
//   {
//     icon: BookOpen,
//     label: "Tutorials",
//     path: "/tutorial",
//   },
// ] as const;

// interface NavigationItem {
//   icon: React.FC;
//   label: {
//     en: string;
//     fr: string;
//     ko: string;
//     es: string;
//   };
//   path: string;
// }

export const navigationItems = [
  {
    icon: Home,
    label: {
      en: "Home",
      fr: "Accueil",
      ko: "홈",
      es: "Inicio",
    },
    path: "/",
  },
  {
    icon: Palette,
    label: {
      en: "Design Studio",
      fr: "Studio de Design",
      ko: "디자인 스튜디오",
      es: "Estudio de Diseño",
    },
    path: "/design-studio",
  },
  {
    icon: Image,
    label: {
      en: "My Gallery",
      fr: "Ma Galerie",
      ko: "내 갤러리",
      es: "Mi Galería",
    },
    path: "/gallery",
  },
  {
    icon: DollarSign,
    label: {
      en: "Pricing",
      fr: "Tarification",
      ko: "가격",
      es: "Precios",
    },
    path: "/pricing",
  },
  {
    icon: BookOpen,
    label: {
      en: "Tutorials",
      fr: "Tutoriels",
      ko: "튜토리얼",
      es: "Tutoriales",
    },
    path: "/tutorial",
  },
  {
    icon: BrickWall,
    label: {
      en: "Surface Library",
      fr: "Bibliothèque de surfaces",
      ko: "표면 라이브러리",
      es: "Biblioteca de superficie",
    },
    path: "/surface-library",
  },
  {
    icon: Sofa,
    label: {
      en: "Product Library",
      fr: "Bibliothèque de produits",
      ko: "제품 라이브러리",
      es: "Biblioteca de productos"
    },
    path: "/product-library"
  }
] as const;
