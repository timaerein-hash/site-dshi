// src/app/afisha/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, Clock, MapPin, Ticket, CheckCircle } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

// ПОЛНЫЙ МАССИВ ДАННЫХ СО СКРИНШОТА АФИШИ + ДОПОЛНИТЕЛЬНЫЕ КУЛЬТУРНЫЕ СОБЫТИЯ ШКОЛЫ
const EVENTS_DATA = [
  {
    id: 1,
    title: "Концерт «С любовью к музыке и детям»",
    date: "30 Мая 2026",
    time: "14:00",
    rawDate: "2026-05-30",
    location: "Сольвычегодский культурно-досуговый центр",
    address: "г. Сольвычегодск, ул. Ленина, д. 22",
    price: "Вход свободный",
    isPushkinCard: true,
    status: "upcoming", // Предстоящее
    image: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?q=80&w=600&auto=format&fit=crop",
    desc: "Праздничный юбилейный концерт, посвященный 50-летию музыкальной школы в Сольвычегодске. В программе лучшие инструментальные, вокальные номера учащихся и поздравления выдающихся выпускников."
  },
  {
    id: 2,
    title: "Сольный концерт «Русская душа»",
    date: "31 Мая 2026",
    time: "14:00",
    rawDate: "2026-05-31",
    location: "Шипицынский информационно-культурный центр",
    address: "п. Шипицыно, ул. Советская, д. 12",
    price: "250 ₽",
    isPushkinCard: true,
    status: "upcoming", // Предстоящее
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=600&auto=format&fit=crop",
    desc: "Яркое выступление хореографического ансамбля «Арабеск» под руководством П. Ю. Кротовой. Погрузитесь в атмосферу традиционного русского танца, живой грации, фольклорной экспрессии и народных костюмов."
  },
  {
    id: 3,
    title: "Выставка художественных работ «Краски северного лета»",
    date: "15 Мая 2026",
    time: "12:00",
    rawDate: "2026-05-15",
    location: "Выставочный зал ДШИ Котласского округа",
    address: "п. Приводино, ул. Мира, д. 8",
    price: "Бесплатно",
    isPushkinCard: false,
    status: "past", // Прошедшее
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600&auto=format&fit=crop",
    desc: "Отчетная экспозиция учащихся художественного отделения. Пейзажи, натюрморты и декоративно-прикладное творчество, вдохновленное первозданной природой Русского Севера."
  },
  {
    id: 4,
    title: "Музыкальный лекторий «Классика для всех»",
    date: "10 Мая 2026",
    time: "15:30",
    rawDate: "2026-05-10",
    location: "Концертный класс ДШИ",
    address: "п. Шипицыно, ул. Советская, д. 12",
    price: "100 ₽",
    isPushkinCard: true,
    status: "past", // Прошедшее
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop",
    desc: "Интерактивная лекция-концерт, посвященная великим композиторам-классикам XVIII-XIX веков. Шедевры фортепианной и скрипичной музыки в живом исполнении преподавателей."
  }
];

export default function AfishaPage() {
  const [activeTab, setActiveTab] = useState("upcoming"); // 'upcoming' или 'past'
  const [bookedEventId, setBookedEventId] = useState(null);

  // Фильтрация событий по вкладкам
  const filteredEvents = EVENTS_DATA.filter(event => event.status === activeTab);

  const handleBookTicket = (id) => {
    setBookedEventId(id);
    setTimeout(() => setBookedEventId(null), 3000); // Сброс статуса успеха через 3 сек
  };

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* НАШ СТАБИЛЬНЫЙ САЙДБАР */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ БЛОК АФИШИ */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[85vh]">
          <div>
            {/* Кнопка навигации На главную */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную страницу
              </Link>
            </div>

            {/* Шапка раздела */}
            <div className="mb-8 pb-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                  События и Афиша ДШИ
                </h1>
                <p className="text-gray-400 text-sm mt-2 max-w-xl">
                  Планируйте культурный досуг: отчетные концерты, открытые выставки и мастер-классы МБУ ДО «ДШИ Котласского округа».
                </p>
              </div>

              {/* СОВРЕМЕННЫЕ ВКЛАДКИ (ФИЛЬТРЫ ТЕКУЩИХ / ПРОШЕДШИХ СОБЫТИЙ) */}
              <div className="flex bg-[#f7f5f2] p-1.5 rounded-2xl shrink-0 self-start md:self-center">
                <button
                  onClick={() => setActiveTab("upcoming")}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                    activeTab === "upcoming"
                      ? "bg-white text-[#1c1c1c] shadow-xs"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Предстоящие
                </button>
                <button
                  onClick={() => setActiveTab("past")}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                    activeTab === "past"
                      ? "bg-white text-[#1c1c1c] shadow-xs"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Прошедшие события
                </button>
              </div>
            </div>

            {/* СПИСОК АФИШ С СОВРЕМЕННЫМ ИНТЕРФЕЙСОМ */}
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                {filteredEvents.length > 0 ? (
                  filteredEvents.map((event) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                      className="group flex flex-col xl:flex-row gap-6 p-6 rounded-[32px] bg-[#f7f5f2]/40 hover:bg-[#f7f5f2] border border-gray-100/60 hover:border-gray-200/60 transition-all duration-300"
                    >
                      {/* Календарный блок слева (Акцент на время и дату) */}
                      <div className="flex xl:flex-col justify-between xl:justify-center items-start xl:items-center xl:text-center p-4 bg-white rounded-2xl xl:w-44 border border-gray-100 shadow-3xs shrink-0 gap-2">
                        <div className="flex items-center xl:flex-col gap-2">
                          <Calendar size={16} className="text-[#b58b55] xl:hidden" />
                          <span className="text-sm xl:text-xs font-bold uppercase tracking-wide text-gray-400">
                            {event.date.split(" ").slice(1).join(" ")}
                          </span>
                          <span className="text-2xl xl:text-4xl font-black text-[#1c1c1c] block xl:mt-1">
                            {event.date.split(" ")[0]}
                          </span>
                        </div>
                        <div className="w-full xl:border-t border-gray-100 xl:pt-3 flex items-center xl:justify-center gap-1.5 text-xs font-bold text-[#b58b55]">
                          <Clock size={13} />
                          <span>{event.time}</span>
                        </div>
                      </div>

                      {/* Изображение-превью */}
                      <div className="w-full xl:w-56 h-48 xl:h-auto shrink-0 overflow-hidden rounded-2xl relative bg-gray-100">
                        <img 
                          src={event.image} 
                          alt={event.title}
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-103"
                        />
                        {event.isPushkinCard && (
                          <div className="absolute top-3 left-3 bg-[#b58b55] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm">
                            Пушкинская карта
                          </div>
                        )}
                      </div>

                      {/* Текстовая информация */}
                      <div className="flex flex-col justify-between flex-1 py-1">
                        <div>
                          <h2 className="text-xl font-bold text-[#1c1c1c] leading-snug group-hover:text-[#b58b55] transition duration-200">
                            {event.title}
                          </h2>
                          
                          <p className="text-xs text-gray-500 mt-3 leading-relaxed max-w-3xl">
                            {event.desc}
                          </p>

                          {/* Место проведения */}
                          <div className="mt-4 space-y-1.5 text-xs text-gray-500">
                            <div className="flex items-center gap-2 font-semibold text-[#1c1c1c]">
                              <MapPin size={14} className="text-[#b58b55]" />
                              <span>{event.location}</span>
                            </div>
                            <div className="pl-5 text-gray-400 font-normal">
                              {event.address}
                            </div>
                          </div>
                        </div>

                        {/* Интерактивные кнопки действий */}
                        <div className="mt-6 pt-4 border-t border-gray-200/30 flex flex-wrap items-center justify-between gap-4">
                          <div className="text-sm font-bold text-[#1c1c1c]">
                            Стоимость: <span className="text-[#b58b55] font-black">{event.price}</span>
                          </div>

                          {event.status === "upcoming" ? (
                            <button
                              onClick={() => handleBookTicket(event.id)}
                              className={`inline-flex items-center gap-2 text-xs font-bold px-5 py-3 rounded-xl shadow-xs transition-all duration-300 ${
                                bookedEventId === event.id
                                  ? "bg-emerald-600 text-white"
                                  : "bg-[#b58b55] hover:bg-[#a47a46] text-white"
                              }`}
                            >
                              {bookedEventId === event.id ? (
                                <>
                                  <CheckCircle size={14} />
                                  Место забронировано
                                </>
                              ) : (
                                <>
                                  <Ticket size={14} />
                                  Забронировать билет
                                </>
                              )}
                            </button>
                          ) : (
                            <div className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1.5 rounded-lg">
                              Мероприятие завершено
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-[#f7f5f2]/30 rounded-3xl border border-dashed border-gray-200">
                    <p className="text-sm text-gray-400 font-medium">Нет запланированных мероприятий в этой категории.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ДЕКОРАТИВНАЯ ПАГИНАЦИЯ (Для визуальной гармонии с Лентой новостей и Галереей) */}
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