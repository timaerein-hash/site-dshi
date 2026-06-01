// src/app/enrollment/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, ArrowLeft, Calendar, Clock, MapPin, FileText, 
  Mail, Phone, Download, HelpCircle, CheckCircle2, Building 
} from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function EnrollmentPage() {
  // Активный филиал для отображения плана приема
  const [activeBranch, setActiveBranch] = useState("shipicyno");

  // Данные по филиалам и программам из текста приемной кампании
  const BRANCHES = {
    shipicyno: {
      name: "пос. Шипицыно",
      address: "пос. Шипицыно, ул. Советская, д.12, кор. 2",
      phone: "(818) 37 3-49-17",
      programs: [
        { name: "Предпрофессиональная «Фортепиано»", period: "8 (9) лет", age: "6,5 - 9 лет", budget: 4, paid: 0 },
        { name: "Общеразвивающая «Фортепиано»", period: "4 года", age: "6,5 – 10 лет", budget: 2, paid: 0 },
        { name: "Предпрофессиональная «Баян»", period: "8 (9) лет", age: "6,5 - 9 лет", budget: 3, paid: 0 },
        { name: "Общеразвивающая «Баян»", period: "4 года", age: "6,5 – 10 лет", budget: 3, paid: 0 },
        { name: "Общеразвивающая «Вокал»", period: "7 лет", age: "12 - 17 лет", budget: 0, paid: 3 },
        { name: "Общеразвивающая «Вокальный ансамбль»", period: "10 лет", age: "5 - 7 лет", budget: 0, paid: 5 },
        { name: "Предпрофессиональная «Хореографическое творчество»", period: "5 лет", age: "10 – 12 лет", budget: 8, paid: 0 },
        { name: "Общеразвивающая «Азы хореографии»", period: "2 года", age: "5 - 9 лет", budget: 0, paid: 8 }
      ]
    },
    privodino: {
      name: "пос. Приводино",
      address: "пос. Приводино (обращаться в местный филиал)",
      phone: "(818) 37 7-36-20",
      programs: [
        { name: "Предпрофессиональная «Фортепиано»", period: "8 (9) лет", age: "6,5 – 9 лет", budget: 1, paid: 0 },
        { name: "Предпрофессиональная «Народные инструменты. Баян»", period: "8 (9) лет", age: "6,5 – 9 лет", budget: 3, paid: 0 },
        { name: "Предпрофессиональная «Живопись»", period: "8 (9) лет", age: "6,5 – 9 лет", budget: 8, paid: 0 },
        { name: "Общеразвивающая «Театральная азбука»", period: "3 года", age: "7 - 9 лет", budget: 5, paid: 0 },
        { name: "Общеразвивающая «Театральное творчество»", period: "3 года", age: "9 - 12 лет", budget: 5, paid: 0 },
        { name: "Общеразвивающая «Три ступеньки творчества»", period: "3 года", age: "3 - 6 лет", budget: 0, paid: 8 }
      ]
    },
    solvychegodsk: {
      name: "гор. Сольвычегодск",
      address: "гор. Сольвычегодск (обращаться в местный филиал)",
      phone: "(818) 37 3-30-07",
      programs: [
        { name: "Предпрофессиональная «Фортепиано»", period: "8 лет", age: "6,5 - 9 лет", budget: 2, paid: 0 },
        { name: "Общеразвивающая «Фортепиано»", period: "4 года", age: "6,5 – 10 лет", budget: 2, paid: 0 },
        { name: "Предпрофессиональная «Инструментальное исполнительство. Баян»", period: "8 лет", age: "6,5 – 9 лет", budget: 1, paid: 0 },
        { name: "Общеразвивающая «Инструментальное исполнительство. Баян»", period: "4 года", age: "6,5 - 10 лет", budget: 2, paid: 0 },
        { name: "Общеразвивающая «Хоровое пение»", period: "7 лет", age: "7 - 11 лет", budget: 2, paid: 0 }
      ]
    },
    udimsky: {
      name: "пос. Удимский",
      address: "пос. Удимский (обращаться в местный филиал)",
      phone: "Справочная ДШИ",
      programs: [
        { name: "Общеразвивающая «Инструментальное исполнительство. Баян»", period: "4 года", age: "6,5 - 10 лет", budget: 2, paid: 0 }
      ]
    },
    fedotovskaya: {
      name: "дер. Федотовская",
      address: "дер. Федотовская (обращаться в местный филиал)",
      phone: "Справочная ДШИ",
      programs: [
        { name: "Общеразвивающая «Декоративно-прикладное творчество»", period: "3 года", age: "6,5 - 10 лет", budget: 4, paid: 0 }
      ]
    }
  };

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
            
            {/* Кнопка возврата */}
            <div className="mb-6">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#b58b55] transition"
              >
                <ArrowLeft size={14} />
                На главную страницу
              </Link>
            </div>

            {/* Шапка приемной кампании */}
            <div className="mb-8 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-emerald-600 mb-1">
                <UserPlus size={18} />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Приемная кампания 2026</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Объявляется набор на 2026-2027 учебный год!
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-3xl leading-relaxed">
                Уважаемые родители и дети! МБУ ДО «Детская школа искусств Котласского муниципального округа» объявляет приём заявлений на обучение в первый класс с 15 апреля 2026 года.
              </p>
            </div>

            {/* КЛЮЧЕВАЯ ИНФОРМАЦИЯ О СРОКАХ И АДРЕСЕ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex gap-3 items-start">
                <Calendar className="text-emerald-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 block">Старт приема</span>
                  <span className="text-xs font-bold text-[#1c1c1c]">С 15 апреля 2026 года</span>
                </div>
              </div>

              <div className="p-4 bg-[#f7f5f2] border border-gray-100 rounded-2xl flex gap-3 items-start">
                <Clock className="text-gray-500 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">График работы комиссии</span>
                  <span className="text-xs font-medium text-gray-600 block">Пн – Чт: 09:00 - 17:00</span>
                  <span className="text-xs font-medium text-gray-600 block">Пт: 09:00 - 15:30</span>
                  <span className="text-[10px] text-gray-400 italic block mt-0.5">(Обед с 12:00 до 13:00)</span>
                </div>
              </div>

              <div className="p-4 bg-[#f7f5f2] border border-gray-100 rounded-2xl flex gap-3 items-start">
                <MapPin className="text-gray-500 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">Прием заявлений (Канцелярия)</span>
                  <span className="text-xs font-medium text-gray-600 block">Архангельская обл., Котласский р-н, пос. Шипицыно, ул. Советская, д.12, кор. 2</span>
                </div>
              </div>
            </div>

            {/* ИНТЕРФЕЙС ПЕРЕКЛЮЧЕНИЯ ФИЛИАЛОВ */}
            <div className="mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5 flex items-center gap-1.5">
                <Building size={13} /> Выберите ваш населенный пункт или филиал:
              </h3>
              <div className="flex flex-wrap gap-1.5 bg-[#f7f5f2] p-1.5 rounded-2xl">
                {Object.keys(BRANCHES).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveBranch(key)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeBranch === key
                        ? "bg-white text-[#1c1c1c] shadow-2xs"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {BRANCHES[key].name}
                  </button>
                ))}
              </div>
            </div>

            {/* ТАБЛИЦА МЕСТ ВЫБРАННОГО ФИЛИАЛА */}
            <div className="mb-8 overflow-hidden border border-gray-100 rounded-2xl shadow-3xs bg-white">
              <div className="p-4 bg-[#f7f5f2]/50 border-b border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div>
                  <span className="text-xs font-bold text-[#1c1c1c]">План приема обучающихся на 2026-2027 уч. год</span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">Лицензированные предпрофессиональные и общеразвивающие программы</span>
                </div>
                <span className="text-xs font-bold text-[#b58b55] bg-white px-3 py-1 rounded-lg border border-gray-100 self-start sm:self-auto">
                  Тел: {BRANCHES[activeBranch].phone}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#f7f5f2]/20 border-b border-gray-100 text-gray-400 font-bold text-[10px] uppercase tracking-wider">
                      <th className="p-4 font-bold">Наименование образовательной программы</th>
                      <th className="p-4 font-bold">Срок обучения</th>
                      <th className="p-4 font-bold">Возраст (на 01.09.2026)</th>
                      <th className="p-4 font-bold text-center">Бюджетные места</th>
                      <th className="p-4 font-bold text-center">Платные места (Договор)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-gray-600">
                    <AnimatePresence mode="wait">
                      {BRANCHES[activeBranch].programs.map((prog, idx) => (
                        <motion.tr 
                          key={idx}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-gray-50/50 transition font-normal"
                        >
                          <td className="p-4 font-bold text-[#1c1c1c] max-w-xs">{prog.name}</td>
                          <td className="p-4 text-gray-500">{prog.period}</td>
                          <td className="p-4 text-gray-500">{prog.age}</td>
                          <td className="p-4 text-center">
                            {prog.budget > 0 ? (
                              <span className="inline-block bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-md border border-emerald-100">
                                {prog.budget}
                              </span>
                            ) : "—"}
                          </td>
                          <td className="p-4 text-center">
                            {prog.paid > 0 ? (
                              <span className="inline-block bg-amber-50 text-amber-700 font-bold px-2.5 py-1 rounded-md border border-amber-100">
                                {prog.paid}
                              </span>
                            ) : "—"}
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>

            {/* СПОСОБЫ ПОДАЧИ ДОКУМЕНТОВ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="p-5 border border-gray-100 bg-white rounded-2xl shadow-3xs">
                <h4 className="text-xs font-bold text-[#1c1c1c] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#b58b55]" /> Вариант 1: Личная подача
                </h4>
                <p className="text-xs text-gray-400 font-normal leading-relaxed">
                  Приносите документы в канцелярию школы в пос. Шипицыно. С собой необходимо иметь копии паспорта родителя, свидетельства о рождении ребенка (или подтверждения родства/опеки). Бланки заявлений можно заполнить на месте.
                </p>
              </div>

              <div className="p-5 border border-gray-100 bg-white rounded-2xl shadow-3xs">
                <h4 className="text-xs font-bold text-[#1c1c1c] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Mail size={14} className="text-[#b58b55]" /> Вариант 2: Дистанционно (Email)
                </h4>
                <p className="text-xs text-gray-400 font-normal leading-relaxed">
                  Отправьте скан-копии или электронные образцы заполненных документов по официальной электронной почте школы: <a href="mailto:DSI26@yandex.ru" className="font-bold text-[#b58b55] underline">DSI26@yandex.ru</a>. Личное присутствие при этом не требуется.
                </p>
              </div>
            </div>

            {/* БЛОК ДОКУМЕНТОВ ДЛЯ СКАЧИВАНИЯ */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Бланки заявлений, согласий и регламенты</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { name: "Образец заявления о приеме (Общеразвивающие программы)", type: "DOCX" },
                  { name: "Образец заявления о приеме (Предпрофессиональные программы)", type: "DOCX" },
                  { name: "Согласие на обработку персональных данных обучающихся", type: "PDF" },
                  { name: "Согласие на распространение персональных данных", type: "PDF" },
                  { name: "Формы проведения индивидуального отбора поступающих", type: "PDF" },
                  { name: "Правила подачи и рассмотрения апелляций по результатам набора", type: "PDF" },
                  { name: "Образец подачи заявления на апелляцию", type: "DOCX" },
                  { name: "График проведения индивидуального отбора по программам", type: "PDF" }
                ].map((doc, idx) => (
                  <div key={idx} className="bg-[#f7f5f2]/40 hover:bg-[#f7f5f2]/90 p-3.5 rounded-xl flex justify-between items-center border border-gray-50 transition group">
                    <div className="flex items-center gap-2.5 max-w-[80%]">
                      <FileText size={14} className="text-gray-400 group-hover:text-[#b58b55] transition shrink-0" />
                      <span className="text-xs font-bold text-gray-600 truncate">{doc.name}</span>
                    </div>
                    <button className="text-[10px] font-bold text-[#b58b55] bg-white border border-gray-100 px-3 py-1.5 rounded-lg group-hover:bg-[#b58b55] group-hover:text-white transition shadow-3xs flex items-center gap-1">
                      <Download size={10} /> {doc.type}
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Важная юридическая сноска в самом низу */}
          <div className="mt-12 p-4 bg-amber-50/40 border border-amber-100 rounded-2xl flex items-start gap-3">
            <HelpCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="text-[11px] text-gray-400 font-normal leading-relaxed">
              С Уставом учреждения, лицензией на осуществление образовательной деятельности, порядком приема, регламентом работы комиссий по приему, отбору и апелляциям, а также другими документами, регулирующими права и обязанности обучающихся в МБУ ДО ДШИ КМО, родители могут ознакомиться на нашем сайте в основном разделе <Link href="/documents" className="font-bold text-[#1c1c1c] underline">«Документы»</Link>.
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}