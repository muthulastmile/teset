import { cn } from '@/lib/utils';

export function FloatingShapes() {
  return (
    <>
      {/* Geometric shapes */}
      <div className={cn(
        "absolute top-1/4 left-1/4",
        "w-64 h-64 rounded-full",
        "bg-gradient-to-br from-[#4120a9]/5 to-transparent",
        "blur-3xl animate-float-slow"
      )} />
      
      <div className={cn(
        "absolute top-1/3 right-1/4",
        "w-96 h-96",
        "bg-gradient-to-bl from-[#FF8138]/5 to-transparent",
        "blur-3xl animate-float-slower"
      )} />
      
      <div className={cn(
        "absolute bottom-1/4 right-1/3",
        "w-72 h-72 rounded-full",
        "bg-gradient-to-tr from-[#4120a9]/3 to-transparent",
        "blur-3xl animate-float"
      )} />
    </>
  );
}