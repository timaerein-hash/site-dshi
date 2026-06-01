// src/app/contests/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, Award, FileText, Search, Filter } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

// ПОЛНЫЙ МАССИВ ДАННЫХ СО ВСЕХ СНИМКОВ АРХИВА КОНКУРСОВ (15.30.23 и 15.31.31)
const CONTESTS_DATA = [
  {
    id: 1,
    title: "XIX региональный онлайн конкурс исполнительского мастерства на народных инструментах среди сельских школ «ЯНВАРСКИЙ СУВЕНИР»",
    date: "30 Января 2022",
    year: "2022",
    level: "Региональный",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop",
    hasImage: true,
    desc: "Традиционный онлайн-конкурс, объединяющий юных исполнителей на народных инструментах из самых отдаленных уголков и сельских школ региона. Демонстрация мастерства игры на баяне, аккордеоне, домре и балалайке."
  },
  {
    id: 2,
    title: "Конкурс детского рисунка «Этих дней не смолкнет слава»",
    date: "17 Июня 2020",
    year: "2020",
    level: "Окружной",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop",
    hasImage: false,
    desc: "Выставка-конкурс художественных работ учащихся, посвященная памятным историческим датам и подвигам героев. Пронзительные детские иллюстрации, выполненные в техниках гуаши, акварели и графики."
  },
  {
    id: 3,
    title: "Четырнадцатый всероссийский художественный пленэр, посвященный 95-летнему юбилею Котласского района",
    date: "09 Июля 2019",
    year: "2019",
    level: "Всероссийский",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop",
    hasImage: false,
    desc: "Масштабное культурное событие. С 9 по 18 июля прошел 14 всероссийский художественный пленэр, собравший мастеров и юных художников со всей страны для запечатления северных пейзажей Котласской земли."
  },
  {
    id: 4,
    title: "XVI региональный конкурс исполнительского мастерства на народных инструментах сельских школ «ЯНВАРСКИЙ СУВЕНИР»",
    date: "26 Января 2019",
    year: "2019",
    level: "Региональный",
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=600&auto=format&fit=crop",
    hasImage: false,
    desc: "Архивная запись шестнадцатого фестиваля сельских музыкальных коллективов. Оценка исполнительского уровня игры на струнных и клавишно-духовых народных инструментах."
  },
  {
    id: 5,
    title: "ПОЛОЖЕНИЕ об открытом творческом конкурсе «Лучший проект гимна и флага муниципального образования «Котласский муниципальный район»",
    date: "14 Октября 2018",
    year: "2018",
    level: "Официальный статус",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
    hasImage: false,
    desc: "Официальный документ и правила приема конкурсных заявок от композиторов, поэтов и геральдистов на разработку торжественной символики (гимна и гербового флага) Котласского района."
  },
  {
    id: 6,
    title: "Конкурс исполнительского мастерства на народных инструментах среди сельских школ искусств",
    date: "27 Января 2018",
    year: "2018",
    level: "Окружной",
    image: "https://images.unsplash.com/photo-1445657358712-e8294a80c04a?q=80&w=600&auto=format&fit=crop",
    hasImage: false,
    desc: "Ранние этапы становления межшкольного музыкального обмена. Оценка сольных выступлений и камерных ансамблей юных талантов."
  },
  {
    id: 7,
    title: "X Межрегиональный открытый фольклорный фестиваль-конкурс «Рождественский перезвон»",
    date: "07 Января 2018",
    year: "2018",
    level: "Межрегиональный",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=600&auto=format&fit=crop",
    hasImage: false,
    desc: "Юбилейный певческий и обрядовый конкурс народных традиций, старинных рождественских песнопений, святочных гуляний и фольклорного театрального искусства."
  }
];

const YEARS = ["Все годы", "2022", "2020", "2019", "2018"];

export default function ContestsPage() {
  const [selectedYear, setSelectedYear] = useState("Все годы");
  const [searchQuery, setSearchQuery] = useState("");

  // Фильтрация данных на лету (по году и тексту)
  const filteredContests = CONTESTS_DATA.filter((item) => {
    const matchesYear = selectedYear === "Все годы" || item.year === selectedYear;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesYear && matchesSearch;
  });

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* НАШ СТАБИЛЬНЫЙ САЙДБАР */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ КОНТЕНТНЫЙ БЛОК КОНКУРСОВ */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[85vh]">
          <div>
            {/* Назад на главную */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную страницу
              </Link>
            </div>

            {/* Заголовок */}
            <div className="mb-8 pb-4 border-b border-gray-100">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Архив событий и конкурсов
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-xl">
                История побед, официальные положения конкурсов и художественные достижения учеников Детской школы искусств.
              </p>
            </div>

            {/* ИНСТРУМЕНТЫ: Фильтрация по годам + Удобный Поиск */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-8">
              <div className="flex flex-wrap gap-1.5 bg-[#f7f5f2] p-1.5 rounded-2xl">
                {YEARS.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                      selectedYear === year
                        ? "bg-white text-[#1c1c1c] shadow-2xs"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {year} год
                  </button>
                ))}
              </div>

              {/* Поле быстрого интерактивного поиска */}
              <div className="relative w-full md:w-72">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#f7f5f2] border border-transparent rounded-xl text-xs focus:bg-white focus:border-[#b58b55]/40 outline-none transition"
                />
              </div>
            </div>

            {/* СЕТКА С КАРТОЧКАМИ АРХИВА */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredContests.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    key={item.id}
                    className="group bg-[#f7f5f2]/40 border border-gray-100 rounded-3xl p-6 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all duration-300"
                  >
                    <div>
                      {/* Инфо-строка карточки */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                          <Calendar size={13} />
                          <span>{item.date}</span>
                        </div>
                        <span className="bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#b58b55] rounded-lg border border-gray-100 shadow-3xs">
                          {item.level}
                        </span>
                      </div>

                      {/* Основной контент карточки (сверху картинка, если она была на скрине) */}
                      {item.id === 1 && (
                        <div className="w-full h-36 mb-4 overflow-hidden rounded-xl border border-gray-100">
                          <img 
                            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop" 
                            alt="Январский сувенир"
                            className="w-full h-full object-cover grayscale-30 group-hover:grayscale-0 transition duration-300"
                          />
                        </div>
                      )}

                      <h3 className="text-base font-bold text-[#1c1c1c] leading-snug group-hover:text-[#b58b55] transition duration-200">
                        {item.title}
                      </h3>
                      
                      <p className="text-xs text-gray-400 font-normal mt-3 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Кнопка подробностей / Скачивания положения */}
                    <div className="mt-6 pt-4 border-t border-gray-100/60 flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-400 group-hover:text-[#1c1c1c] transition">
                        Подробнее о событии
                      </span>
                      <button className="w-9 h-9 rounded-xl bg-white group-hover:bg-[#b58b55] border border-gray-100 group-hover:border-transparent flex items-center justify-center text-[#1c1c1c] group-hover:text-white transition-all duration-300 shadow-3xs">
                        <FileText size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Проверка на пустой результат */}
            {filteredContests.length === 0 && (
              <div className="text-center py-16 text-gray-400 text-xs font-medium bg-[#f7f5f2]/20 rounded-3xl border border-dashed border-gray-200">
                Конкурсов по выбранным критериям поиска не найдено.
              </div>
            )}
          </div>

          {/* ДЕКОРАТИВНАЯ ПАГИНАЦИЯ */}
          <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 pointer-events-none select-none">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center border text-gray-300 border-gray-100">
              <ChevronLeft size={16} />
            </button>
            <button className="w-10 h-10 text-xs font-bold rounded-xl bg-[#b58b55] text-white shadow-sm">
              1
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