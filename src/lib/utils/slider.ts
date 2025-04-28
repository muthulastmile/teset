export function getGradientColor(percentage: number) {
  const startColor = [149, 9, 212];
  const endColor = [248, 154, 58];

  const midColor = startColor.map((start, i) => {
    const end = endColor[i];
    const delta = end - start;
    return (start + delta * percentage).toFixed(0);
  });

  return `rgb(${midColor.join(",")})`;
}

// File'ı Base64 string'e çeviren yardımcı fonksiyon
export const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

const getMimeTypeFromBase64 = (base64: string) => {
  const match = base64.match(/^data:(.*?);base64,/);
  return match ? match[1] : null;
};

export const base64ToBlob = (base64: string) => {
  const byteCharacters = atob(base64.split(",")[1]); // Base64 başlığını kaldır
  const byteArrays = [];

  for (let i = 0; i < byteCharacters.length; i++) {
    byteArrays.push(byteCharacters.charCodeAt(i));
  }

  return new Blob([new Uint8Array(byteArrays)], {
    type: getMimeTypeFromBase64(base64) ?? "",
  });
};
