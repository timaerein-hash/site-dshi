// src/app/layout.js
import TopHeader from "./components/TopHeader";
import "./globals.css"; // Ваши стили Tailwind

export const metadata = {
  title: "ДШИ Котласского муниципального округа",
  description: "Официальный сайт Детской Школы Искусств",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        {/* Кнопка для слабовидящих и старые системные ссылки будут на самом верху всегда */}
        <TopHeader />
        
        {/* Основной контент страниц */}
        {children}
      </body>
    </html>
  );
}