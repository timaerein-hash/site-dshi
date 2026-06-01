// src/app/documents/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, FileText, Download, Eye, Search, Calendar, CheckCircle, Info } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

// КОНТЕНТ ПОЛНОСТЬЮ ПЕРЕНЕСЕН СО СКРИНШОТА "ПЛАН РАБОТЫ ШКОЛЫ"
const DOCUMENTS_DATA = [
  {
    id: 1,
    title: "Годовой календарный учебный график на 2025-2026 учебный год",
    category: "Графики",
    size: "1.2 МБ",
    date: "Август 2025",
    url: "#",
    desc: "Официальный регламент распределения учебного времени, периодов проведения четвертей, экзаменационных сессий и каникулярных дней для всех отделений школы искусств."
  },
  {
    id: 2,
    title: "План работы на 2025-2026 учебный год",
    category: "Планы",
    size: "2.4 МБ",
    date: "Сентябрь 2025",
    url: "#",
    desc: "Комплексный план творческих, образовательных, концертных и методических мероприятий ДШИ Котласского муниципального округа на текущий академический период."
  },
  {
    id: 3,
    title: "Табель-календарь на 2025-2026 учебный год",
    category: "Табели",
    size: "850 КБ",
    date: "Август 2025",
    url: "#",
    desc: "Наглядное производственное расписание рабочих, праздничных и выходных дней для преподавательского состава и администрации МБУ ДО «ДШИ»."
  }
];

const CATEGORIES = ["Все документы", "Планы", "Графики", "Табели"];

export default function DocumentsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Все документы");
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);

  // Фильтрация документов по категории и тексту
  const filteredDocs = DOCUMENTS_DATA.filter((doc) => {
    const matchesCategory = selectedCategory === "Все документы" || doc.category === selectedCategory;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = (id) => {
    setDownloadingId(id);
    setTimeout(() => setDownloadingId(null), 2000); // Имитация успешного скачивания файла
  };

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* САЙДБАР */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ БЛОК ДОКУМЕНТОВ */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 min-h-[85vh] flex flex-col justify-between">
          <div>
            {/* Кнопка возврата */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную
              </Link>
            </div>

            {/* Заголовок секции */}
            <div className="mb-8 pb-4 border-b border-gray-100">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                План работы и графики школы
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-2xl">
                Ознакомьтесь с утвержденными локальными нормативными актами, организационными планами и графиками МБУ ДО «ДШИ Котласского округа».
              </p>
            </div>

            {/* Фильтры и строка поиска */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-8">
              <div className="flex flex-wrap gap-1.5 bg-[#f7f5f2] p-1.5 rounded-2xl">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                      selectedCategory === cat
                        ? "bg-white text-[#1c1c1c] shadow-2xs"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Поиск документов */}
              <div className="relative w-full md:w-72">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск документа..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#f7f5f2] border border-transparent rounded-xl text-xs focus:bg-white focus:border-[#b58b55]/40 outline-none transition"
                />
              </div>
            </div>

            {/* СПИСОК ДОКУМЕНТОВ В ВИДЕ СТИЛЬНЫХ ЭЛЕМЕНТОВ */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredDocs.map((doc) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    key={doc.id}
                    className="group bg-[#f7f5f2]/40 hover:bg-[#f7f5f2]/90 border border-gray-100 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300"
                  >
                    {/* Слева: Иконка файла и название */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#b58b55] shrink-0 shadow-3xs group-hover:scale-105 transition-transform duration-300">
                        <FileText size={22} />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#b58b55] bg-white px-2 py-0.5 rounded-md border border-gray-100">
                          {doc.category}
                        </span>
                        <h3 className="text-sm font-bold text-[#1c1c1c] mt-2 leading-snug max-w-xl group-hover:text-[#b58b55] transition-colors">
                          {doc.title}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1 font-normal leading-relaxed max-w-2xl hidden md:block">
                          {doc.desc}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[11px] text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            Утвержден: {doc.date}
                          </span>
                          <span>•</span>
                          <span>Размер: {doc.size}</span>
                        </div>
                      </div>
                    </div>

                    {/* Справа: Интерактивные кнопки действий */}
                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-200/50">
                      <button 
                        title="Просмотреть документ"
                        className="p-2.5 bg-white border border-gray-100 text-gray-500 hover:text-[#b58b55] rounded-xl transition shadow-3xs"
                      >
                        <Eye size={15} />
                      </button>

                      <button
                        onClick={() => handleDownload(doc.id)}
                        className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl shadow-3xs transition-all duration-300 ${
                          downloadingId === doc.id
                            ? "bg-emerald-600 text-white"
                            : "bg-[#b58b55] hover:bg-[#a47a46] text-white"
                        }`}
                      >
                        {downloadingId === doc.id ? (
                          <>
                            <CheckCircle size={14} />
                            <span>Скачано</span>
                          </>
                        ) : (
                          <>
                            <Download size={14} />
                            <span>Скачать PDF</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredDocs.length === 0 && (
                <div className="text-center py-12 text-gray-400 text-xs bg-[#f7f5f2]/20 rounded-2xl border border-dashed border-gray-200">
                  Документов в данной категории не обнаружено.
                </div>
              )}
            </div>
          </div>

          {/* Информационный блок внизу страницы */}
          <div className="mt-8 p-4 bg-[#f7f5f2]/60 rounded-2xl border border-gray-100/50 flex items-start gap-3">
            <Info size={16} className="text-[#b58b55] shrink-0 mt-0.5" />
            <p className="text-[11px] text-gray-400 leading-relaxed font-normal">
              Все размещенные электронные документы заверены цифровой подписью администрации МБУ ДО «ДШИ Котласского муниципального округа» и полностью соответствуют бумажным оригиналам.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}