// src/app/news/page.js
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

// ПОЛНЫЙ МАССИВ ДАННЫХ СО ВСЕХ СКРИНШОТОВ БЕЗ ИСКЛЮЧЕНИЯ
const ALL_NEWS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?q=80&w=600&auto=format&fit=crop",
    title: "Отчетный концерт «С любовью к музыке и детям»",
    date: "25.05.2026",
    location: "Сольвычегодский культурно-досуговый中心",
    desc: "Главное музыкальное событие года! Юбилейный отчетный концерт, посвященный 50-летию со дня основания Сольвычегодской детской музыкальной школы № 44. В программе выступления лучших творческих коллективов, солистов, выпускников прошлых лет и сводного хора школы."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop",
    title: "Ежегодный внутришкольный конкурс ансамблей «Вместе весело играть!»",
    date: "19.05.2026",
    location: "МБУ ДО «ДШИ Котласского округа»",
    desc: "Состоялся традиционный конкурс среди инструментальных ансамблей. Творческие коллективы нашей школы продемонстрировали высокий уровень синергии, ансамблевого мастерства и артистизма. Поздравляем всех участников, лауреатов и их преподавателей-наставников с заслуженными наградами!"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600&auto=format&fit=crop",
    title: "Пушкинская карта: прекрасная возможность посетить мероприятия ДШИ",
    date: "18.05.2026",
    location: "Онлайн-платформа / Культура.РФ",
    desc: "«Пора, красавица, проснись! Открой сомкнуты негой взоры...» и проверь, что новенького появилось на платформе культура.рф! Напоминаем, что вы можете приобретать билеты на наши концерты, мастер-классы и выставки по программе «Пушкинская карта». Не упустите шанс приобщиться к искусству бесплатно!"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop",
    title: "Пальчиковое рисование: уникальное творчество и польза для самых маленьких воспитанников",
    date: "18.05.2026",
    location: "Художественное отделение ДШИ",
    desc: "На отделении раннего эстетического развития прошли открытые занятия по пальчиковому рисованию. Эта методика не только развивает мелкую моторику и координацию, но и открывает безграничные возможности для самовыражения, цветовосприятия и пространственного мышления у малышей."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1445657358712-e8294a80c04a?q=80&w=600&auto=format&fit=crop",
    title: "Внимание! Объявляется набор учащихся на новый 2026-2027 учебный год",
    date: "16.05.2026",
    location: "Учебная часть ДШИ",
    desc: "Детская школа искусств Котласского муниципального округа объявляет прием заявлений на обучение по предпрофессиональным и общеразвивающим программам в области музыкального, изобразительного и хореографического искусства. Ждем юные таланты в наших классах!"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop",
    title: "Масштабная культурная программа: «ТВОЙ СЕВЕР! ТВОЯ КУЛЬТУРА! ТВОИ ЛЮДИ!»",
    date: "15.05.2026",
    location: "Региональная выставочная площадка",
    desc: "Преподаватели и учащиеся школы приняли активное участие в масштабном областном мероприятии, направленном на сохранение культурного наследия Русского Севера. Были представлены уникальные творческие номера, а также выставка работ декоративно-прикладного искусства."
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop",
    title: "VII Межрегиональный конкурс рисунков «Там, где была война...» к Великому Дню Победы",
    date: "15.05.2026",
    location: "Выставочный зал / Художественная галерея",
    desc: "Подведены итоги престижного межрегионального конкурса. Выставка творческих работ учащихся «Великая Победа великого народа!» открыта для всех посетителей. Рисунки ребят пронизаны глубоким уважением к подвигу советских солдат и ветеранов Великой Отечественной войны."
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=600&auto=format&fit=crop",
    title: "Просветительская выставка детских плакатов и рисунков «Скажем террору - НЕТ!»",
    date: "14.05.2026",
    location: "Фойе школы искусств",
    desc: "В рамках программы по антитеррористическому просвещению и безопасности в школе организована тематическая экспозиция. Ученики выразили через свои художественные работы протест против экстремизма, транслируя идеи мира, дружбы народов, согласия и безопасности."
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=600&auto=format&fit=crop",
    title: "Занятия по инновационной сетевой образовательной программе «Музыкальная грамматика»",
    date: "13.05.2026",
    location: "Межшкольный ресурсный центр",
    desc: "Продолжается успешная реализация сетевого взаимодействия. На уроках используются современные интерактивные методики изучения теоретических дисциплин и сольфеджио, что позволяет сделать сложный процесс освоения музыкальной грамоты увлекательным и доступным."
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop",
    title: "Торжественный хоровой концерт «Гимн России» и праздничный лекторий",
    date: "05.05.2026",
    location: "Большой концертный зал ДШИ",
    desc: "Состоялось праздничное хоровое выступление учащихся, приуроченное к государственным праздникам майского цикла и Дню славянской письменности. В рамках лектория слушателям рассказали об истории создания главных патриотических музыкальных произведений нашей страны."
  }
];

export default function NewsPage() {
  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* НАШ СТАБИЛЬНЫЙ САЙДБАР */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНАЯ ПОЛНОЦЕННАЯ ЛЕНТА */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[85vh]">
          <div>
            {/* Кнопка навигации назад */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную страницу
              </Link>
            </div>

            {/* Шапка ленты */}
            <div className="mb-10 pb-6 border-b border-gray-100">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Новости и события школы
              </h1>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed max-w-2xl">
                Следите за нашими концертами, выставками, победами в конкурсах и официальными объявлениями учебной части МБУ ДО «ДШИ Котласского округа».
              </p>
            </div>

            {/* Сетка ВСЕХ новостей одной лентой */}
            <div className="space-y-6">
              {ALL_NEWS.map((news) => (
                <motion.div 
                  key={news.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: news.id * 0.05 }}
                  className="group flex flex-col md:flex-row gap-6 p-5 rounded-3xl bg-[#f7f5f2]/50 hover:bg-[#f7f5f2] border border-transparent hover:border-gray-200/40 transition-all duration-300"
                >
                  {/* Изображение */}
                  <div className="w-full md:w-64 h-44 shrink-0 overflow-hidden rounded-2xl relative bg-gray-100">
                    <img 
                      src={news.image} 
                      alt={news.title}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-103"
                    />
                  </div>

                  {/* Текстовый контент */}
                  <div className="flex flex-col justify-between flex-1 py-1">
                    <div>
                      {/* Дата и локация */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#b58b55] mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={13} />
                          <span>{news.date}</span>
                        </div>
                        {news.location && (
                          <div className="flex items-center gap-1.5 text-gray-400 font-normal">
                            <MapPin size={13} className="text-gray-300" />
                            <span>{news.location}</span>
                          </div>
                        )}
                      </div>

                      {/* Заголовок */}
                      <h2 className="text-lg md:text-xl font-bold text-[#1c1c1c] leading-snug group-hover:text-[#b58b55] transition duration-200">
                        {news.title}
                      </h2>

                      {/* Полное описание */}
                      <p className="text-[13px] text-gray-500 mt-2.5 leading-relaxed font-normal">
                        {news.desc}
                      </p>
                    </div>

                    {/* Кнопка "Читать полностью" */}
                    <div className="mt-4 pt-2 flex justify-end">
                      <button className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b58b55] bg-white group-hover:bg-[#b58b55] group-hover:text-white px-4 py-2.5 rounded-xl border border-gray-200/50 shadow-sm transition-all duration-300">
                        Читать полностью
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ДЕКОРАТИВНАЯ ПАГИНАЦИЯ (Просто красивый элемент интерфейса для вида) */}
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
            <button className="w-10 h-10 text-xs font-bold rounded-xl bg-[#f7f5f2] text-gray-400">
              3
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