"use client";

import { FileText, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function AboutPage() {
  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* ЛЕВАЯ КОЛОНКА — САЙДБАР ШКОЛЫ */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ПРАВАЯ КОЛОНКА — ОСНОВНОЙ КОНТЕНТ С КНОПКАМИ */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 min-h-[85vh] flex flex-col justify-between">
          <div>
            
            {/* Заголовок страницы */}
            <div className="mb-8 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-[#b58b55] mb-1">
                <FileText size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Сведения об организации</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1c1c1c]">
                Основные сведения
              </h1>
            </div>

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

            {/* Текст или описание раздела */}
            <div className="prose prose-sm max-w-none text-gray-600 mb-8 leading-relaxed">
              <p>
                Добро пожаловать в раздел сведений об образовательной организации МБУ ДО ДШИ КМО. 
                Здесь опубликована вся официальная информация, структура, документы и стандарты учреждения.
              </p>
            </div>

            {/* БЛОК С ПЛИТКАМИ-ССЫЛКАМИ НА НАШИ НОВЫЕ ПАПКИ */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                Выберите интересующий подраздел:
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: "Структура и органы управления", path: "/about/structure" },
                  { name: "Документы учреждения", path: "/about/documents" },
                  { name: "Образование", path: "/about/education" },
                  { name: "Руководство и пед. состав", path: "/about/management" },
                  { name: "Материально-техническое обеспечение", path: "/about/facilities" },
                  { name: "Платные образовательные услуги", path: "/about/paid-services" },
                  { name: "Финансово-хозяйственная деятельность", path: "/about/finance" },
                  { name: "Вакантные места для приема", path: "/about/vacancies" },
                  { name: "Стипендии и меры поддержки", path: "/about/scholarships" },
                  { name: "Международное сотрудничество", path: "/about/international" },
                  { name: "Организация питания в ОО", path: "/about/catering" },
                  { name: "Образовательные стандарты", path: "/about/standards" }
                ].map((subPage, idx) => (
                  <Link 
                    key={idx} 
                    href={subPage.path}
                    prefetch={false}
                    className="p-4 bg-[#f7f5f2]/60 hover:bg-[#b58b55]/10 border border-gray-100 rounded-2xl flex items-center justify-between transition group cursor-pointer"
                  >
                    <span className="text-xs font-bold text-gray-700 group-hover:text-[#b58b55] transition">
                      {subPage.name}
                    </span>
                    <ArrowRight size={14} className="text-gray-300 group-hover:text-[#b58b55] transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-12 p-4 bg-gray-50 border border-gray-100 rounded-2xl text-[11px] text-gray-400">
            Информация обновляется по мере изменения официальных данных МБУ ДО ДШИ КМО.
          </div>

        </div>
      </div>
    </main>
  );
}
