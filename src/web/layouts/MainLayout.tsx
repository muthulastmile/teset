// ```typescript
// import { Header } from '../components/layout/Header';
// import { MobileHeader } from '../components/layout/MobileHeader';
// import { Footer } from '../components/layout/footer/Footer';

// interface MainLayoutProps {
//   children: React.ReactNode;
//   showFooter?: boolean;
// }

// export function MainLayout({ children, showFooter = true }: MainLayoutProps) {
//   return (
//     <div className="min-h-screen bg-[#ffffff] flex flex-col">
//       <MobileHeader onMenuClick={() => {}} />
//       <Header className="hidden md:flex" onMenuClick={() => {}} />

//       <main className="pt-24 px-4 md:px-8 pb-8 flex-grow">
//         <div className="max-w-7xl mx-auto">
//           {children}
//         </div>
//       </main>

//       {showFooter && <Footer />}
//     </div>
//   );
// }
// ```
