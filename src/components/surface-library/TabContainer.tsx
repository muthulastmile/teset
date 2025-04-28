import { Card } from '../common/Card';
import { Library } from '@/types/surfaceLibrary';
import { Product } from '@/types/productLibrary';
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

import { useSelector } from "react-redux";
interface TabContentProps {
  libraries: Library[] | Product[];
}

export function TabContent({ libraries, }: TabContentProps) {
//   if (isLoading) {
//     return (
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {[...Array(6)].map((_, i) => (
//           <div 
//             key={i}
//             className="aspect-video bg-[#d6d8ff]/20 rounded-lg animate-pulse"
//           />
//         ))}
//       </div>
//     );
//   }
  const language = useSelector((state: RootState) => state.languageState);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {libraries.map((library) => (
        <Card 
          key={library.id} 
          library={library[language as Language]}
          thumbnailWidth="100%"
          thumbnailHeight="150px"
          width="100%"
          height="300px"
          showFullDescription={true}
        />
      ))}
    </div>
  );
}