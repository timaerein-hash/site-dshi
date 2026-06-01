"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
// ДОБАВИЛИ ИМПОРТ LINK ИЗ NEXT.JS
import Link from "next/link"; 
import {
  Home,
  Shield,
  Image,
  Newspaper,
  Trophy,
  Calendar,
  Folder,
  Lock,
  ChevronDown,
  ArrowUpRight
} from "lucide-react";

const items = [
  { title: "Главная", icon: Home, path: "/" },
  { title: "Сведения об образовательной организации", icon: Folder, isDropdown: true },
  { title: "Новости", icon: Newspaper, path: "/news" }, // Добавили пути
  { title: "Галерея", icon: Image, path: "/gallerey" },
  { title: "Афиша", icon: Calendar, path: "/afisha" },
  { title: "Конкурсы", icon: Trophy, path: "/contests" },
  { title: "План работы школы", icon: Folder, path: "/documents" },
  { title: "ГОиЧС", icon: Shield, path: "/goichs" },
  { title: "Антикоррупционное образование", icon: Shield, path: "/anti-corruption" },
  { title: "Информационная безопасность", icon: Lock, path: "/security" },
  { title: "Противодействие терроризму", icon: Shield, path: "/anti" },
  { title: "Независимая оценка", icon: Shield, path: "/noko" },
  { title: "Электронное портфолио", icon: Folder, path: "portf" },
  { title: "Объявляется набор", icon: Newspaper, path: "/nabor" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Список подразделов для "Сведений"
  const subItems = [
    { title: "Основные сведения", path: "/about" },
    { title: "Структура и органы управления", path: "/about/structure" },
    { title: "Документы", path: "/about/documents" },
    { title: "Образование", path: "/about/education" },
    { title: "Руководство. Педагогический состав", path: "/about/management" },
    { title: "Материально-техническое обеспечение", path: "/about/facilities" },
    { title: "Платные образовательные услуги", path: "/about/paid-services" },
    { title: "Финансово-хозяйственная деятельность", path: "/about/finance" },
    { title: "Вакантные места для приема (перевода)", path: "/about/vacancies" },
    { title: "Стипендии и меры поддержки", path: "/about/scholarships" },
    { title: "Международное сотрудничество", path: "/about/international" },
    { title: "Организация питания в ОО", path: "/about/catering" },
    { title: "Образовательные стандарты и требования", path: "/about/standards" },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative mt-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-3 xl:grid-cols-5 gap-4 items-start"
      >
        {items.map((item, index) => {
          const Icon = item.icon;

          // Контент самой плитки меню
          const CardContent = (
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              onClick={() => item.isDropdown && setIsOpen(!isOpen)}
              className={`
                bg-white rounded-[28px] p-6 shadow-sm hover:shadow-md
                transition-all duration-300 cursor-pointer border h-[175px] flex flex-col justify-between w-full
                ${item.isDropdown && isOpen ? "border-[#b58b55] bg-[#fdfcfb]" : "border-transparent hover:border-[#d6c2a3]"}
              `}
            >
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 rounded-xl bg-[#f8f5ef] flex items-center justify-center">
                  <Icon size={22} className="text-[#b58b55]" />
                </div>
                {item.isDropdown && (
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className="text-gray-400 bg-[#f7f5f2] w-7 h-7 rounded-full flex items-center justify-center"
                  >
                    <ChevronDown size={14} />
                  </motion.div>
                )}
              </div>

              <h3 className="font-semibold leading-5 text-[14px] text-[#1c1c1c] tracking-tight">
                {item.title}
              </h3>
            </motion.div>
          );

          // Если это плашка сведений, возвращаем её просто так (у неё клик открывает меню)
          if (item.isDropdown) {
            return <div key={index}>{CardContent}</div>;
          }

          // Для всех остальных плиток (включая Новости) оборачиваем в компонент Link для перехода
          return (
            <Link href={item.path || "#"} key={index} className="block w-full">
              {CardContent}
            </Link>
          );
        })}
      </motion.div>

      {/* АБСОЛЮТНАЯ ПЛАШКА СВЕДЕНИЙ (ОСТАЕТСЯ БЕЗ ИЗМЕНЕНИЙ) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="absolute left-0 right-0 top-[190px] z-30 bg-white/95 backdrop-blur-xl rounded-[35px] p-8 shadow-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1"
          >
            <div className="col-span-full mb-4 pb-3 border-b border-gray-100 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b58b55]">
                Разделы сведений об организации
              </span>
              <button onClick={() => setIsOpen(false)} className="text-xs text-gray-400 hover:text-black transition">
                Закрыть ✕
              </button>
            </div>

            {subItems.map((subItem, subIdx) => (
              <Link
                key={subIdx}
                href={subItem.path}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between py-2.5 px-4 rounded-xl hover:bg-[#b58b55]/5 text-[13px] text-gray-600 hover:text-[#b58b55] font-medium transition duration-200"
              >
                <span className="truncate pr-2">{subItem.title}</span>
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 text-[#b58b55] transition duration-200 shrink-0" />
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}