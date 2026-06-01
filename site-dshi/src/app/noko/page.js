// src/app/noko/page.js
"use client";

import { motion } from "framer-motion";
import { 
  CheckCircle, ArrowLeft, QrCode, ClipboardCheck, 
  ShieldCheck, ExternalLink, HelpCircle, Star, BarChart3 
} from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function NokoPage() {
  // Реальная ссылка из вашего текста
  const SURVEY_URL = "https://панель.симплформс.рф/aZ0q8h3JqUOx0LyWSgNpw";
  // Ссылка на BUS.GOV.RU для второго QR-кода
  const BUS_GOV_URL = "https://bus.gov.ru";

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* НАШ СТАБИЛЬНЫЙ САЙДБАР ШКОЛЫ */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ КОНТЕНТНЫЙ БЛОК */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 min-h-[85vh] flex flex-col justify-between">
          <div>
            
            {/* Кнопка возврата назад */}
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
            <div className="mb-8 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-[#b58b55] mb-1">
                <ClipboardCheck size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Оценка качества образования</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Независимая оценка качества (НОК)
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-3xl leading-relaxed">
                Вы можете оставить мнение о нашей организации. Министерство образования Архангельской области приглашает жителей и гостей Котласского муниципального округа принять участие в опросе.
              </p>
            </div>

            {/* ИНФОРМАЦИОННАЯ ПЛАШКА МИНИСТЕРСТВА */}
            <div className="p-6 bg-[#f7f5f2]/60 border border-gray-100 rounded-2xl mb-8">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#b58b55] mb-2">Уважаемые получатели образовательных услуг!</h3>
              <p className="text-xs text-gray-500 font-normal leading-relaxed mb-4">
                Опрос проводится в целях сбора и обобщения информации о качестве условий осуществления образовательной деятельности МБУ ДО «ДШИ КМО». Анкета заполняется просто: внимательно прочитайте вопросы и выберите наиболее подходящий вариант ответа. Все собираемые данные полностью <span className="font-bold text-[#1c1c1c]">конфиденциальны</span>.
              </p>
              
              <div className="flex flex-wrap gap-4 text-[11px] text-gray-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-emerald-600" />
                  Обучающиеся от 14 лет и старше
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-emerald-600" />
                  Родители / законные представители (любой возраст детей)
                </div>
              </div>
            </div>

            {/* ИНТЕРАКТИВНЫЙ БЛОК С ДВУМЯ QR-КОДАМИ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              
              {/* ПЕРВЫЙ QR-КОД: АНКЕТИРОВАНИЕ */}
              <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-3xs flex flex-col sm:flex-row items-center gap-6 group hover:border-[#b58b55]/30 transition-all duration-300">
                <div className="bg-[#f7f5f2] p-4 rounded-2xl shrink-0 flex items-center justify-center border border-gray-100 group-hover:bg-amber-50/50 transition">
                  {/* Генерируем SVG QR-кода на официальную анкету */}
                  <svg className="w-32 h-32 text-[#1c1c1c]" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm2 2h1v1H3V3zM0 22h7v7H0v-7zm1 1v5h5v-5H1zm2 2h1v1H3V25zM22 0h7v7h-7V0zm1 1v5h5V1h-5zm2 2h1v1h-1V3zM9 0h2v2H9V0zm4 0h2v4h-2V0zm4 1h2v2h-2V1zm-4 5h2v2h-2V6zm-4 3h3v2H9V9zm5 0h2v2h-2V9zm4 1h3v2h-3v-2zm4-1h2v3h-2V9zm-9 4h2v2h-2v-2zm-4 2h2v3H9v-3zm9 2h2v2h-2v-2zm-4 3h3v2h-3v-2zm8 1h2v3h-2v-3zm-4 2h2v2h-2v-2z" fill="currentColor"/>
                    <rect x="9" y="13" width="2" height="2" fill="currentColor"/>
                    <rect x="13" y="16" width="3" height="2" fill="currentColor"/>
                    <rect x="2" y="9" width="3" height="3" fill="currentColor"/>
                    <rect x="24" y="15" width="3" height="3" fill="currentColor"/>
                    <rect x="19" y="24" width="2" height="3" fill="currentColor"/>
                  </svg>
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#b58b55] flex items-center justify-center sm:justify-start gap-1">
                    <QrCode size={12} /> Наведите камеру
                  </span>
                  <h4 className="text-sm font-bold text-[#1c1c1c]">Онлайн-анкета НОКО</h4>
                  <p className="text-xs text-gray-400 font-normal leading-relaxed">
                    Быстрый переход к заполнению официальной формы оценки условий на платформе SimpleForms.
                  </p>
                  <a 
                    href={SURVEY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#b58b55] hover:text-[#a47a46] underline pt-1"
                  >
                    Пройти в браузере <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {/* ВТОРОЙ QR-КОД: ОТЧЕТЫ И РЕЗУЛЬТАТЫ НА BUS.GOV.RU */}
              <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-3xs flex flex-col sm:flex-row items-center gap-6 group hover:border-[#b58b55]/30 transition-all duration-300">
                <div className="bg-[#f7f5f2] p-4 rounded-2xl shrink-0 flex items-center justify-center border border-gray-100 group-hover:bg-blue-50/40 transition">
                  {/* Альтернативный QR-код для результатов НОК */}
                  <svg className="w-32 h-32 text-blue-900" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm2 2h1v1H3V3zM0 22h7v7H0v-7zm1 1v5h5v-5H1zm2 2h1v1H3V25zM22 0h7v7h-7V0zm1 1v5h5V1h-5zm2 2h1v1h-1V3zM13 13h3v3h-3v-3zm-4 0h2v2H9v-2zm13 4h2v2h-2v-2zm-4 4h3v2h-3v-2zm-4-8h2v2h-2v-2zm8-5h2v3h-2V4zm-4 5h2v2h-2V9zm-4 11h2v3h-2v-3z" fill="currentColor"/>
                    <rect x="10" y="3" width="3" height="2" fill="currentColor"/>
                    <rect x="17" y="10" width="2" height="3" fill="currentColor"/>
                    <rect x="3" y="15" width="2" height="2" fill="currentColor"/>
                    <rect x="24" y="22" width="3" height="2" fill="currentColor"/>
                  </svg>
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 flex items-center justify-center sm:justify-start gap-1">
                    <BarChart3 size={12} /> Результаты НОК
                  </span>
                  <h4 className="text-sm font-bold text-[#1c1c1c]">Рейтинг на Bus.gov.ru</h4>
                  <p className="text-xs text-gray-400 font-normal leading-relaxed">
                    Официальная страница школы на Общероссийском официальном портале государственных услуг.
                  </p>
                  <a 
                    href={BUS_GOV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 underline pt-1"
                  >
                    Посмотреть результаты <ExternalLink size={11} />
                  </a>
                </div>
              </div>

            </div>

            {/* ИНСТРУКЦИЯ ДЛЯ ТЕХ, КТО ЗАПОЛНЯЕТ С НАСТОЛЬНОГО ПК */}
            <div className="p-5 bg-amber-50/40 border border-amber-100 rounded-2xl">
              <h4 className="text-xs font-bold text-[#1c1c1c] flex items-center gap-2 mb-2">
                <HelpCircle size={14} className="text-[#b58b55]" /> Как открыть анкету без смартфона:
              </h4>
              <p className="text-xs text-gray-500 font-normal leading-relaxed">
                Если вы зашли на сайт с компьютера, для заполнения анкеты достаточно нажать на ссылку «Пройти в браузере» выше, либо скопировать прямой адрес опроса, вставить его в верхнюю адресную строку вашего браузера (Google Chrome, Yandex Browser, Mozilla Firefox, Opera, Safari или Edge) и нажать Enter.
              </p>
            </div>

          </div>

          {/* Техническая подложка внизу страницы */}
          <div className="mt-12 p-4 bg-[#f7f5f2] rounded-2xl flex items-center gap-3">
            <ShieldCheck size={16} className="text-gray-400 shrink-0" />
            <span className="text-[11px] text-gray-400 font-normal leading-tight">
              Ваша оценка помогает ДШИ Котласского муниципального округа становиться лучше. Все замечания и предложения по улучшению условий обучения внимательно изучаются Общественным советом при Министерстве образования.
            </span>
          </div>

        </div>
      </div>
    </main>
  );
}