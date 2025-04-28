import { useEffect, useState } from "react";
import { GalleryItem } from "./GalleryItem";
import { GalleryFilter } from "./GalleryFilter";
// import { useGalleryImages } from '@/hooks/useGalleryImages';
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { handleFetchHistory } from "@/lib/constants/handler";

export interface HistoryData {
  color: string;
  created_at: string;
  id: string;
  image: string | null;
  input_id: string | null;
  room_type: string;
  roomstyle: string;
  s3_path: string;
  type: string;
}

export function GalleryGrid() {
  const [historyData, setHistoryData] = useState<HistoryData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const filteredImages = selectedCategory
    ? historyData.filter((history) =>
        history.roomstyle.includes(selectedCategory)
      )
    : historyData;

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem("accessToken"); // Example check for token

      if (token) {
        setIsLoading(true);
        const { success, data } = await handleFetchHistory(token);
        if (data && success) {
          setHistoryData(data);
        }
        setIsLoading(false);
      } else {
        // navigate('/signin');
      }
    };

    fetchHistory();
  }, [navigate, dispatch]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="aspect-[3/2] bg-[#d6d8ff]/20 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <GalleryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 relative">
        {filteredImages.length === 0 ? (
          <p className="absolute top-1/2 left-1/2 -translate-x-1/2 text-sm text-zinc-700">
            No image generated with this type
          </p>
        ) : (
          filteredImages.map((history) => (
            <GalleryItem key={history.id} {...history} />
          ))
        )}
      </div>
    </div>
  );
}
