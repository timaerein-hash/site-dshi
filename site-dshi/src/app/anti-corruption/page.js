// src/app/anti-corruption/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, FileCheck, ShieldCheck, BalanceWord, Search, Download, ExternalLink, HelpCircle, Eye } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

// ПОЛНЫЙ ПЕРЕЧЕНЬ ДОКУМЕНТОВ СО СКРИНШОТА С КАТЕГОРИЗАЦИЕЙ
const CORRUPTION_DOCS = [
  // Локальные нормативные акты
  { id: 1, title: "Меры по предупреждению коррупции в организациях", group: "Локальные акты", size: "940 КБ" },
  { id: 2, title: "Об утверждении порядка уведомлений", group: "Локальные акты", size: "420 КБ" },
  { id: 3, title: "Об утверждении положения о порядке предотвращения и урегулирования конфликта интересов", group: "Локальные акты", size: "1.1 МБ" },
  { id: 4, title: "Кодекс этики и служебного поведения", group: "Кодексы и планы", size: "680 КБ" },
  { id: 5, title: "План по противодействию коррупции", group: "Кодексы и планы", size: "1.3 МБ" },
  { id: 6, title: "Кодекс этики и служебного поведения (архив/копия)", group: "Кодексы и планы", size: "520 КБ" },
  { id: 7, title: "Порядок предотвращения и урегулирования конфликта интересов", group: "Локальные акты", size: "890 КБ" },
  { id: 8, title: "Об утверждении порядка уведомления работодателя о фактах обращения в целях склонения работника к совершению коррупционных правонарушений", group: "Локальные акты", size: "1.5 МБ" },
  { id: 9, title: "План по противодействию коррупции (вариант/изменения)", group: "Кодексы и планы", size: "1.1 МБ" },
  { id: 10, title: "Оценка коррупционных рисков", group: "Локальные акты", size: "310 КБ" },
  
  // Федеральное законодательство
  { id: 11, title: "Указ президента РФ о национальной стратегии противодействия коррупции", group: "Законодательство", size: "1.8 МБ" },
  { id: 12, title: "Указ президента РФ о мерах по реализации отдельных положений ФЗ о противодействии коррупции", group: "Законодательство", size: "1.4 МБ" },
  { id: 13, title: "ФЗ о противодействии коррупции", group: "Законодательство", size: "2.1 МБ" },
  
  // Документы 2022 года
  { id: 14, title: "Положение о комиссиях по урегулированию конфликта интересов 2022", group: "Документы 2022", size: "750 КБ" },
  { id: 15, title: "Положение о порядке уведомления директора 2022", group: "Документы 2022", size: "480 КБ" },
  { id: 16, title: "Приказ об утверждении локальных актов по противодействию коррупции 2022", group: "Документы 2022", size: "620 КБ" },
  
  // Отчетность
  { id: 17, title: "Среднемесячная заработная плата руководителя, главного бухгалтера за 2023г.", group: "Отчетность", size: "380 КБ" }
];

const GROUPS = ["Все разделы", "Локальные акты", "Кодексы и планы", "Законодательство", "Документы 2022", "Отчетность"];

export default function AntiCorruptionPage() {
  const [activeGroup, setActiveGroup] = useState("Все разделы");
  const [searchQuery, setSearchQuery] = useState("");

  // Мгновенная фильтрация по категориям и по буквам
  const filteredDocs = CORRUPTION_DOCS.filter((doc) => {
    const matchesGroup = activeGroup === "Все разделы" || doc.group === activeGroup;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* САЙДБАР ШКОЛЫ */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ БЛОК */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 min-h-[85vh] flex flex-col justify-between">
          <div>
            {/* Кнопка назад */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную
              </Link>
            </div>

            {/* Заголовок страницы */}
            <div className="mb-8 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2 text-[#b58b55] mb-1">
                <ShieldCheck size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Противодействие коррупции</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Антикоррупционное образование
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-3xl">
                Официальные нормативно-правовые акты, планы мероприятий, внутренние положения и отчетность ДШИ Котласского муниципального округа.
              </p>
            </div>

            {/* ИНСТРУМЕНТЫ УПРАВЛЕНИЯ: Группировка + Поиск */}
            <div className="flex flex-col xl:flex-row gap-4 justify-between items-start xl:items-center mb-8">
              <div className="flex flex-wrap gap-1.5 bg-[#f7f5f2] p-1.5 rounded-2xl">
                {GROUPS.map((group) => (
                  <button
                    key={group}
                    onClick={() => setActiveGroup(group)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                      activeGroup === group
                        ? "bg-white text-[#1c1c1c] shadow-2xs"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>

              {/* Умный интерактивный поиск файлов */}
              <div className="relative w-full xl:w-80">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию документа..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#f7f5f2] border border-transparent rounded-xl text-xs focus:bg-white focus:border-[#b58b55]/40 outline-none transition"
                />
              </div>
            </div>

            {/* СЕТКА ТАБЛИЧНОГО СПИСКА ДОКУМЕНТОВ */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredDocs.map((doc) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    key={doc.id}
                    className="group bg-[#f7f5f2]/30 hover:bg-[#f7f5f2]/80 border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200"
                  >
                    <div className="flex items-start gap-3.5 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#b58b55] group-hover:bg-[#b58b55] group-hover:text-white transition-all shrink-0 shadow-3xs">
                        <FileCheck size={18} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-gray-100 text-gray-400 group-hover:border-transparent group-hover:text-[#b58b55] transition">
                            {doc.group}
                          </span>
                          <span className="text-[10px] text-gray-300">PDF • {doc.size}</span>
                        </div>
                        <h3 className="text-xs md:text-sm font-bold text-[#1c1c1c] mt-1.5 leading-snug group-hover:text-[#b58b55] transition-colors max-w-3xl">
                          {doc.title}
                        </h3>
                      </div>
                    </div>

                    {/* Кнопки управления справа */}
                    <div className="flex items-center gap-2 shrink-0 justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-gray-100">
                      <button 
                        title="Открыть в браузере" 
                        className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-[#b58b55] hover:border-gray-200 transition shadow-3xs"
                      >
                        <Eye size={14} />
                      </button>
                      <button 
                        title="Скачать файл"
                        className="p-2 bg-[#b58b55] text-white rounded-lg hover:bg-[#a47a46] transition shadow-3xs flex items-center gap-1.5 text-xs font-bold px-3"
                      >
                        <Download size={13} />
                        <span className="hidden md:inline">Скачать</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredDocs.length === 0 && (
                <div className="text-center py-12 text-gray-400 text-xs font-medium bg-[#f7f5f2]/20 rounded-2xl border border-dashed border-gray-200">
                  Совпадений в базе нормативных документов не найдено.
                </div>
              )}
            </div>

          </div>

          {/* Официальная информационная плашка Минкульта внизу страницы */}
          <div className="mt-12 p-4 bg-amber-50/40 border border-amber-100 rounded-2xl flex items-start gap-3">
            <HelpCircle size={16} className="text-[#b58b55] shrink-0 mt-0.5" />
            <div className="text-[11px] text-gray-400 font-normal leading-relaxed">
              Если вам стало известно о фактах коррупции, неисполнения или ненадлежащего исполнения должностных обязанностей сотрудниками МБУ ДО «ДШИ Котласского муниципального округа», вы можете сообщить об этом администрации школы по официальным контактам в боковом меню или через специализированную форму обратной связи на главной странице.
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}