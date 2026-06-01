// src/app/layout.js
import TopHeader from "./components/TopHeader";
import "./globals.css";

export const metadata = {
  title: "ДШИ Котласского муниципального округа",
  description: "Официальный сайт Детской Школы Искусств",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="antialiased">
        {/* Вот здесь мы жестко заставляем Next.js рендерить топ-бар над всеми страницами */}
        <TopHeader />
        
        {/* А здесь выводится сам контент текущих страниц */}
        {children}
      </body>
    </html>
  );
}