// src/app/portfolio/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trophy, Award, Medal, Star, ArrowLeft, 
  User, GraduationCap, Search, Filter 
} from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  // База данных достижений, собранная со старого сайта (скриншотов)
  const AWARDS = [
    {
      id: 1,
      type: "ansambl",
      title: "Специальный диплом «За сохранение культурного наследия народов России»",
      competition: "Открытый Всероссийский фестиваль-конкурс «Щелкунчик»",
      winner: "Хореографический ансамбль «Арабеск»",
      teacher: "Ершова Людмила Юрьевна",
      date: "14 мая 2022 г.",
      location: "г. Котлас",
      org: "Фестивальный центр «АРТ-ЛАЙН» при поддержке Министерства культуры РФ",
      icon: Trophy,
      color: "from-amber-500/10 to-yellow-600/5 border-amber-200/40 text-amber-700"
    },
    {
      id: 2,
      type: "ansambl",
      title: "Благодарственное письмо Главы Котласского муниципального района",
      competition: "За радость творчества, яркие эмоции, позитив и вклад в развитие искусств",
      winner: "Коллектив хореографического ансамбля «АРАБЕСК»",
      teacher: "Руководитель: Л.Ю. Ершова",
      date: "Архив",
      location: "Архангельская область",
      org: "Администрация Котласского муниципального района",
      icon: Award,
      color: "from-blue-500/10 to-indigo-600/5 border-blue-200/40 text-blue-700"
    },
    {
      id: 3,
      type: "teacher",
      title: "Грамота за участие в конкурсе «А ну-ка, девочки!»",
      competition: "Творческий конкурс КМО",
      winner: "Горбунова Лариса Анатольевна",
      teacher: "Преподаватель ДШИ №26",
      date: "2022 г.",
      location: "п. Удимский",
      org: "Оргкомитет конкурса",
      icon: Medal,
      color: "from-rose-500/10 to-pink-600/5 border-rose-200/40 text-rose-700"
    },
    {
      id: 4,
      type: "teacher",
      title: "Благодарственное письмо «ПРИЗВАНИЕ»",
      competition: "Международный фестиваль-конкурс «Призвание»",
      winner: "Горбунова Лариса Анатольевна",
      teacher: "За участие в подготовке победителя конкурса и вклад в развитие проекта",
      date: "Февраль 2022 г.",
      location: "г. Санкт-Петербург",
      org: "Концертно-продюсерский центр «MusicMedia», МА «Палитра», ТО «Премьера»",
      icon: Star,
      color: "from-amber-500/10 to-yellow-600/5 border-amber-200/40 text-amber-700"
    },
    {
      id: 5,
      type: "cert",
      title: "Сертификат докладчика конференции «Новый формат»",
      competition: "XIV Всероссийская научно-практическая конференция преподавателей и концертмейстеров",
      winner: "Антонова Валентина Львовна",
      teacher: "Тема: Выступление ансамбля «Тёплый дом» с песней",
      date: "20 ноября 2025 г.",
      location: "г. Сольвычегодск",
      org: "Творческое объединение «Октава», поддержка Департамента культуры г. Москвы, PRO Культура.РФ",
      icon: GraduationCap,
      color: "from-emerald-500/10 to-teal-600/5 border-emerald-200/40 text-emerald-700"
    },
    {
      id: 6,
      type: "cert",
      title: "Сертификат докладчика конференции «Новый формат»",
      competition: "XIV Всероссийская научно-практическая конференция преподавателей и концертмейстеров",
      winner: "Елфимова Арина Николаевна",
      teacher: "Тема: Технологическая карта урока «Развитие слухового восприятия»",
      date: "20 ноября 2025 г.",
      location: "г. Сольвычегодск",
      org: "Творческое объединение «Октава», поддержка Департамента культуры г. Москвы, PRO Культура.РФ",
      icon: GraduationCap,
      color: "from-emerald-500/10 to-teal-600/5 border-emerald-200/40 text-emerald-700"
    }
  ];

  const filteredAwards = filter === "all" ? AWARDS : AWARDS.filter(a => a.type === filter);

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* НАШ СТАБИЛЬНЫЙ САЙДБАР */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ КОНТЕНТНЫЙ БЛОК */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 min-h-[85vh]">
          
          {/* Назад */}
          <div className="mb-6">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
            >
              <ArrowLeft size={14} />
              На главную страницу
            </Link>
          </div>

          {/* Заголовок страницы */}
          <div className="mb-8 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-2 text-[#b58b55] mb-1">
              <Trophy size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">Гордость нашей школы</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
              Электронное портфолио достижений
            </h1>
            <p className="text-gray-400 text-sm mt-2 max-w-3xl leading-relaxed">
              Официально зарегистрированные награды, дипломы и профессиональные сертификаты преподавательского состава и творческих коллективов МБУ ДО ДШИ КМО.
            </p>
          </div>

          {/* СТИЛЬНЫЙ ФИЛЬТР КАТЕГОРИЙ */}
          <div className="flex flex-wrap gap-2 mb-8 bg-[#f7f5f2] p-1.5 rounded-2xl w-fit">
            {[
              { id: "all", label: "Все достижения", count: AWARDS.length },
              { id: "ansambl", label: "Коллективы (Ансамбли)", count: AWARDS.filter(a=>a.type==="ansambl").length },
              { id: "teacher", label: "Личные награды", count: AWARDS.filter(a=>a.type==="teacher").length },
              { id: "cert", label: "Сертификаты и наука", count: AWARDS.filter(a=>a.type==="cert").length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                  filter === tab.id
                    ? "bg-white text-[#1c1c1c] shadow-2xs"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab.label}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${filter === tab.id ? 'bg-[#f7f5f2] text-gray-600' : 'bg-gray-200/50 text-gray-400'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* ИНТЕРАКТИВНАЯ СТЕНА НАГРАД (БЕЗ НЕОБХОДИМОСТИ КАРТИНОК) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredAwards.map((award) => {
                const IconComponent = award.icon;
                return (
                  <motion.div
                    layout
                    key={award.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                    className={`p-6 rounded-3xl border bg-gradient-to-br ${award.color} flex flex-col justify-between space-y-4 hover:shadow-xs transition-all duration-300 group`}
                  >
                    <div className="space-y-3">
                      {/* Верхняя строка: Иконка награды и дата */}
                      <div className="flex justify-between items-start">
                        <div className="p-2.5 bg-white rounded-xl shadow-3xs border border-gray-100 group-hover:scale-110 transition duration-300">
                          <IconComponent size={20} className="stroke-[1.8]" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 bg-white/60 px-2.5 py-1 rounded-full border border-black/[0.03]">
                          {award.date}
                        </span>
                      </div>

                      {/* Текстовая начинка из документов */}
                      <div className="space-y-1">
                        <h3 className="text-sm font-black tracking-tight text-[#1c1c1c] leading-snug">
                          {award.title}
                        </h3>
                        <p className="text-xs font-medium text-gray-500 leading-normal">
                          {award.competition}
                        </p>
                      </div>
                    </div>

                    {/* Нижняя часть карточки: Кому выдано */}
                    <div className="pt-3 border-t border-black/[0.04] space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <User size={12} className="opacity-70" />
                        <span>Кому: <strong className="text-[#1c1c1c]">{award.winner}</strong></span>
                      </div>
                      {award.teacher && (
                        <div className="text-gray-400 font-normal pl-4.5">
                          {award.teacher}
                        </div>
                      )}
                      <div className="text-gray-400 font-normal text-[10px] pt-1 flex justify-between">
                        <span>{award.org}</span>
                        <span className="italic">{award.location}</span>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Дисклеймер для проверяющих органов внизу */}
          <div className="mt-12 p-4 bg-[#f7f5f2] rounded-2xl text-[10px] text-gray-400 font-normal leading-normal">
            * Бумажные оригиналы наградных документов, дипломов и сертификатов находятся на хранении в архиве учебной части МБУ ДО «ДШИ КМО» и могут быть предоставлены по официальному запросу контролирующих органов государственной аттестации.
          </div>

        </div>
      </div>
    </main>
  );
}