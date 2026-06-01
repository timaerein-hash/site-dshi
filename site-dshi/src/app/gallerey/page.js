// src/app/gallery/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, Image as ImageIcon, LayoutGrid } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

// ПОЛНЫЙ МАССИВ АЛЬБОМОВ СО ВСЕХ СКРИНШОТОВ (14.56.44, 14.56.47, 14.56.49)
const GALLERY_ALBUMS = [
  {
    id: 1,
    title: "Ежегодный конкурс ансамблей «Вместе весело играть!»",
    date: "19.05.2026",
    count: 9,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "День открытых дверей в ДШИ",
    date: "16.05.2026",
    count: 6,
    category: "Жизнь школы",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "VII Межрегиональный конкурс рисунков «Там, где была война...», посвященный Победе в Великой Отечественной войне",
    date: "15.05.2026",
    count: 14,
    category: "Выставки",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Выставка «Скажем террору - НЕТ!»",
    date: "14.05.2026",
    count: 5,
    category: "Выставки",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Занятия по сетевой программе «Музыкальная грамматика для школьников»",
    date: "13.05.2026",
    count: 6,
    category: "Жизнь школы",
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Концерт «Гимн России»",
    date: "06.05.2026",
    count: 10,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "В Детской школе искусств пос. Шипицыно стартовала акция «Георгиевская ленточка»",
    date: "30.04.2026",
    count: 7,
    category: "Жизнь школы",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Итоги V межрегионального фестиваля «Серебряные кружева» подведены!",
    date: "27.04.2026",
    count: 5,
    category: "Выставки",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 9,
    title: "Концерт «Что мы Родиной зовём»",
    date: "22.04.2026",
    count: 8,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 10,
    title: "Лекция-концерт «Перезвоны дивных струн»",
    date: "17.04.2026",
    count: 10,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 11,
    title: "Поздравляем наших юных талантов художественного отделения",
    date: "16.04.2026",
    count: 5,
    category: "Выставки",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 12,
    title: "Концерт «Песни Родины моей»",
    date: "16.04.2026",
    count: 14,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1445657358712-e8294a80c04a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 13,
    title: "🚀 Космические мечты юных талантов!",
    date: "16.04.2026",
    count: 5,
    category: "Выставки",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 14,
    title: "Концерт «Сердце Родины моей»",
    date: "15.04.2026",
    count: 12,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 15,
    title: "✨ Музыка объединяет ✨",
    date: "13.04.2026",
    count: 5,
    category: "Концерты",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=600&auto=format&fit=crop"
  }
];

const CATEGORIES = ["Все медиа", "Концерты", "Выставки", "Жизнь школы"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("Все медиа");

  // Фильтрация элементов на лету для удобства
  const filteredAlbums = activeCategory === "Все медиа"
    ? GALLERY_ALBUMS
    : GALLERY_ALBUMS.filter(album => album.category === activeCategory);

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* САЙДБАР ОСТАЕТСЯ НА МЕСТЕ */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ БЛОК ГАЛЕРЕИ */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[85vh]">
          <div>
            {/* Кнопка Назад */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную страницу
              </Link>
            </div>

            {/* Шапка страницы галереи */}
            <div className="mb-8 pb-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                  Фотогалерея ДШИ
                </h1>
                <p className="text-gray-400 text-sm mt-2 max-w-xl">
                  Яркие моменты из жизни школы искусств Котласского округа: наши выставки, отчетные выступления и классные часы.
                </p>
              </div>
            </div>

            {/* СОВРЕМЕННЫЙ ИНСТРУМЕНТ: Фильтры по категориям альбомов */}
            <div className="flex flex-wrap gap-2 mb-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#b58b55] text-white shadow-sm"
                      : "bg-[#f7f5f2] text-gray-500 hover:bg-gray-200/60"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* СЕТКА АЛЬБОМОВ (Красивый Grid вместо скучного вертикального списка) */}
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredAlbums.map((album) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={album.id}
                    className="group relative bg-[#f7f5f2]/40 border border-gray-100 rounded-3xl overflow-hidden shadow-2xs hover:shadow-md hover:bg-white transition-all duration-300 flex flex-col h-full cursor-pointer"
                  >
                    {/* Обложка альбома с бейджем количества фото */}
                    <div className="w-full h-52 overflow-hidden relative bg-gray-100 shrink-0">
                      <img 
                        src={album.image} 
                        alt={album.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                      />
                      
                      {/* Количество файлов */}
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                        <ImageIcon size={12} />
                        <span>{album.count} фото</span>
                      </div>

                      {/* Категория */}
                      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md text-[#b58b55] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-2xs">
                        {album.category}
                      </div>
                    </div>

                    {/* Текстовая плашка альбома */}
                    <div className="p-5 flex flex-col justify-between flex-1">
                      <div>
                        {/* Дата */}
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2 font-medium">
                          <Calendar size={13} className="text-gray-300" />
                          <span>{album.date}</span>
                        </div>

                        {/* Название */}
                        <h3 className="text-sm md:text-base font-bold text-[#1c1c1c] leading-snug group-hover:text-[#b58b55] transition duration-200">
                          {album.title}
                        </h3>
                      </div>

                      {/* Интерактивный низ карточки */}
                      <div className="mt-4 pt-3 border-t border-gray-100/60 flex items-center justify-between text-xs font-bold text-[#b58b55]">
                        <span>Смотреть альбом</span>
                        <LayoutGrid size={14} className="transform group-hover:rotate-45 transition duration-300" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* ДЕКОРАТИВНАЯ ПАГИНАЦИЯ (Как на новостной, для целостности дизайна вашего шаблона) */}
          <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 pointer-events-none select-none">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center border text-gray-300 border-gray-100">
              <ChevronLeft size={16} />
            </button>
            <button className="w-10 h-10 text-xs font-bold rounded-xl bg-[#b58b55] text-white shadow-sm">
              1
            </button>
            <button className="w-10 h-10 text-xs font-bold rounded-xl bg-[#f7f5f2] text-gray-400">
              2
            </button>
            <button className="w-10 h-10 rounded-xl flex items-center justify-center border bg-white border-transparent text-[#1c1c1c] shadow-sm">
              <ChevronRight size={16} />
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}