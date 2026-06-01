// src/app/components/TopHeader.js
"use client";

import { useState } from "react";
import { Eye, Globe, Map, UserCheck, Smartphone } from "lucide-react";

export default function TopHeader() {
  const [isAccessibilityMode, setIsAccessibilityMode] = useState(false);

  const toggleAccessibility = () => {
    setIsAccessibilityMode(!isAccessibilityMode);
    // Логика переключения стилей для слабовидящих (черно-белый режим, крупный шрифт)
    if (!isAccessibilityMode) {
      document.documentElement.classList.add("accessibility-contrast");
    } else {
      document.documentElement.classList.remove("accessibility-contrast");
    }
  };

  return (
    <div className="w-full bg-[#1c1c1c] text-gray-400 border-b border-white/[0.06] text-[11px] font-medium tracking-wide">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 h-10 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
        
        {/* ЛЕВАЯ ЧАСТЬ: ВЕРСИЯ ДЛЯ СЛАБОВИДЯЩИХ */}
        <button
          onClick={toggleAccessibility}
          className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all h-7 ${
            isAccessibilityMode 
              ? "bg-amber-500 text-black font-bold" 
              : "hover:text-white hover:bg-white/[0.04]"
          }`}
        >
          <Eye size={13} className={isAccessibilityMode ? "animate-pulse" : ""} />
          <span>{isAccessibilityMode ? "Обычная версия сайта" : "Версия для слабовидящих"}</span>
        </button>

        {/* ПРАВАЯ ЧАСТЬ: ССЫЛКИ ИЗ СНИМКА ЭКРАНА */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full no-scrollbar pb-1 sm:pb-0">
          <a 
            href="https://muzkult.ru" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:text-white hover:bg-white/[0.04] transition whitespace-nowrap"
          >
            <Globe size={12} className="opacity-60" />
            <span>На главную - muzkult.ru</span>
          </a>
          
          <span className="text-white/10 hidden sm:inline">|</span>
          
          <a 
            href="#region" 
            className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:text-white hover:bg-white/[0.04] transition whitespace-nowrap"
          >
            <Map size={12} className="opacity-60" />
            <span>На страницу региона</span>
          </a>
          
          <span className="text-white/10 hidden sm:inline">|</span>
          
          <a 
            href="#lk" 
            className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:text-white hover:bg-white/[0.04] transition whitespace-nowrap"
          >
            <UserCheck size={12} className="opacity-60" />
            <span className="text-gray-300 font-semibold">Личный кабинет</span>
          </a>
          
          <span className="text-white/10 hidden sm:inline">|</span>
          
          <a 
            href="#mobile" 
            className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:text-white hover:bg-white/[0.04] transition whitespace-nowrap"
          >
            <Smartphone size={12} className="opacity-60" />
            <span>Мобильная версия</span>
          </a>
        </div>

      </div>
    </div>
  );
}