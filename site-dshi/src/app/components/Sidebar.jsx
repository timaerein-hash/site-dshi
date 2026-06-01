// src/app/components/Sidebar.jsx

"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Sidebar() {
  // --- СОСТОЯНИЕ ДЛЯ КАЛЕНДАРЯ ---
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Симуляция дней с мероприятиями (например: 15, 20 и 28 число)
  const eventDays = [15, 20, 28]; 
  const daysOfWeek = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const monthNames = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Сдвиг для корректного отображения (чтобы неделя начиналась с Пн)
  let startDayOfWeek = new Date(year, month, 1).getDay();
  startDayOfWeek = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

  const calendarCells = [];
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
  }

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const isToday = (day) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  // --- СОСТОЯНИЕ ДЛЯ ФОРМЫ ОБРАТНОЙ СВЯЗИ ---
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    captcha: "",
    agree: false,
  });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback data submitted:", formData);
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="w-[340px] space-y-6"
    >
      {/* РОДИТЕЛЬСКИЙ БЛОК: НАВИГАЦИЯ, ПОИСК И КАЛЕНДАРЬ */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm">
        
        {/* SEARCH */}
        <div>
          <h3 className="text-2xl font-bold mb-5 text-[#1c1c1c]">Навигация</h3>
          <input
            placeholder="Поиск по сайту..."
            className="w-full bg-[#f7f5f2] rounded-2xl px-5 py-4 outline-none text-[#1c1c1c] placeholder-gray-400 focus:ring-1 focus:ring-[#b58b55] transition"
          />
        </div>

        {/* СОВРЕМЕННЫЙ ИНТЕРАКТИВНЫЙ КАЛЕНДАРЬ */}
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-5 text-[#1c1c1c]">Календарь</h3>
          
          <div className="bg-[#f7f5f2] rounded-3xl p-5 shadow-inner">
            
            {/* Переключение месяцев */}
            <div className="flex justify-between items-center mb-5 px-1">
              <span className="font-bold text-lg text-[#1c1c1c]">
                {monthNames[month]} <span className="text-gray-400 font-normal">{year}</span>
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={prevMonth}
                  className="w-8 h-8 rounded-xl bg-white hover:bg-[#b58b55] hover:text-white flex items-center justify-center text-sm font-bold transition shadow-sm"
                >
                  ←
                </button>
                <button 
                  onClick={nextMonth}
                  className="w-8 h-8 rounded-xl bg-white hover:bg-[#b58b55] hover:text-white flex items-center justify-center text-sm font-bold transition shadow-sm"
                >
                  →
                </button>
              </div>
            </div>

            {/* Дни недели */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {daysOfWeek.map((day, idx) => (
                <span 
                  key={idx} 
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    idx > 4 ? "text-red-400" : "text-gray-400"
                  }`}
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Сетка дней */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <div key={idx} className="h-9" />;
                }

                const hasEvent = eventDays.includes(day);
                const current = isToday(day);

                return (
                  <div
                    key={idx}
                    className={`
                      h-9 relative flex flex-col items-center justify-center text-sm font-medium rounded-xl cursor-pointer transition-all duration-200
                      ${current ? "bg-[#b58b55] text-white font-bold shadow-md" : "bg-white/50 hover:bg-white text-[#1c1c1c] shadow-sm"}
                    `}
                  >
                    <span>{day}</span>
                    {hasEvent && (
                      <span 
                        className={`absolute bottom-1 w-1 h-1 rounded-full ${current ? "bg-white" : "bg-[#b58b55]"}`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Легенда дней мероприятий */}
            <div className="mt-5 pt-4 border-t border-gray-200/60 flex items-center gap-3 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-[#b58b55]" />
              <span>Дни проведения школьных мероприятий</span>
            </div>

          </div>
        </div>

        {/* POSTER (ГОД ЕДИНСТВА НАРОДОВ) */}
        <div className="mt-10">
          <a
            href="https://dshi26.arkh.muzkult.ru/media/2026/01/27/1102139495/Ukaz_Prezidenta_RF_o_provedenii_Goda_edinstva_narodov_Rossii.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-[35px] relative group"
          >
            <img
              src="https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1200&auto=format&fit=crop"
              alt="Год единства"
              className="h-[280px] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <p className="opacity-80 text-xs">Официальный документ</p>
              <h3 className="text-xl font-bold leading-7 mt-2">
                Год единства народов России
              </h3>
            </div>
          </a>
        </div>
      </div>

      {/* ТЕЛЕФОНЫ ДОВЕРИЯ И ГОРЯЧИЕ ЛИНИИ */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-[#1c1c1c] leading-7 border-b border-gray-100 pb-3">
            Горячие линии и телефоны доверия
          </h3>
          <p className="text-xs text-gray-400 mt-1">Архангельская область</p>
        </div>

        <div className="space-y-4 text-sm text-gray-700">
          <div className="bg-[#f7f5f2] rounded-2xl p-4">
            <span className="block font-medium text-[#1c1c1c] mb-1">Телефон доверия (горячая линия):</span>
            <span className="text-[#b58b55] font-semibold block">8 (8182) 216-555</span>
            <span className="text-[#b58b55] font-semibold block">8 (8182) 216-428</span>
          </div>

          <div className="bg-[#f7f5f2] rounded-2xl p-4">
            <span className="block font-medium text-[#1c1c1c] mb-1">Телефон доверия:</span>
            <span className="text-[#b58b55] font-semibold">8 (8182) 21-65-55</span>
          </div>

          <div className="bg-[#f7f5f2] rounded-2xl p-4">
            <span className="block font-medium text-[#1c1c1c] mb-1">Горячая линия:</span>
            <span className="text-[#b58b55] font-semibold block">8 800 200-15-09</span>
            <span className="text-xs text-gray-400">(пн.–пт. 9:30–13:00)</span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Единый антинаркотический номер
          </h4>
          <div className="bg-[#b58b55]/10 rounded-2xl p-4 border border-[#b58b55]/20 text-center">
            <span className="text-lg font-bold text-[#b58b55]">8-800-345-67-89</span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <h4 className="text-sm font-bold text-[#1c1c1c] mb-3">
            Региональное управление наркоконтроля
          </h4>
          <ul className="space-y-2 text-xs text-gray-600 pl-1">
            <li className="flex justify-between"><span>Архангельск</span> <span className="font-medium text-[#1c1c1c]">(8182) 42-16-16</span></li>
            <li className="flex justify-between"><span>Северодвинск</span> <span className="font-medium text-[#1c1c1c]">(8184) 56-87-50</span></li>
            <li className="flex justify-between"><span>Котлас</span> <span className="font-medium text-[#1c1c1c]">(81837) 3-16-99</span></li>
            <li className="flex justify-between"><span>Вельск</span> <span className="font-medium text-[#1c1c1c]">(81836) 6-09-63</span></li>
            <li className="flex justify-between"><span>Плесецк</span> <span className="font-medium text-[#1c1c1c]">(81832) 7-18-74</span></li>
          </ul>
        </div>
      </div>

      {/* БАННЕР ЗАГС ОНЛАЙН */}
      <div className="bg-white rounded-[40px] p-5 shadow-sm border border-gray-100">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-[30px] p-6 text-center relative overflow-hidden border border-amber-200/40">
          <h4 className="text-lg font-bold text-[#9c7448] mb-1">ЗАГС ОНЛАЙН</h4>
          <p className="text-xs text-gray-600 mb-4 px-2">
            Заполните заявление на портале и оплатите госпошлину <strong className="text-black font-semibold">со скидкой 30%</strong>
          </p>
          <div className="bg-white rounded-xl py-2 px-4 inline-block text-xs font-semibold text-[#b58b55] shadow-sm">
            gosuslugi.ru
          </div>
        </div>
      </div>

      {/* ОФИЦИАЛЬНЫЕ РЕСУРСЫ И МИНИСТЕРСТВА */}
      <div className="bg-[#f7f5f2] rounded-[40px] p-6 space-y-2 shadow-inner">
        <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          Официальные ресурсы
        </p>
        
        {[
          "Министерство образования и науки РФ",
          "Министерство культуры РФ",
          "КУЛЬТУРА.РФ",
          "Памятные даты военной истории России",
          "Российское образование (Федеральный портал)",
          "Единое окно доступа к образовательным ресурсам",
          "РОСКИ (Институт развития образования)",
          "Культура Архангельской области",
          "Правительство Архангельской области"
        ].map((item, idx) => (
          <a
            key={idx}
            href="#"
            className="flex items-center justify-center text-center p-3.5 bg-white hover:bg-[#b58b55]/5 text-xs font-medium rounded-2xl border border-gray-200/60 shadow-sm transition-all duration-200 text-[#1c1c1c] hover:text-[#b58b55] hover:border-[#b58b55]/30"
          >
            {item}
          </a>
        ))}
      </div>

      {/* НЕЗАВИСИМАЯ ОЦЕНКА КАЧЕСТВА (QR) */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm border-2 border-[#b58b55]/20 text-center space-y-5">
        <div>
          <span className="inline-block bg-[#b58b55]/10 text-[#b58b55] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
            Оценка организации
          </span>
          <h3 className="text-sm font-bold text-[#1c1c1c] leading-5">
            МБУ ДО «Шипицынская ДШИ № 26»
          </h3>
        </div>

        {/* Плейсхолдер под QR код */}
        <div className="w-36 h-36 bg-[#f7f5f2] border-2 border-dashed border-gray-300 rounded-2xl mx-auto flex flex-col items-center justify-center p-4">
          <div className="grid grid-cols-2 gap-1 w-10 h-10 opacity-30 mb-2">
            <div className="bg-black"></div><div className="bg-black"></div>
            <div className="bg-black"></div><div className="bg-transparent"></div>
          </div>
          <span className="text-[10px] text-gray-400 font-medium tracking-tight">Наведите камеру</span>
        </div>

        <p className="text-xs text-gray-500 leading-5 text-left bg-[#f7f5f2] p-4 rounded-2xl">
          Ваше мнение очень важно для нас и Министерства культуры РФ. Пройдите по ссылке, чтобы оставить независимый отзыв.
        </p>

        <a
          href="https://forms.mkrf.ru/e/2579/xTPLeBU7/?ap_orgcode=30340009"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-[#b58b55] hover:bg-[#9c7448] text-white text-xs py-3.5 rounded-2xl transition duration-300 font-medium shadow-sm"
        >
          Оценить работу на mkrf.ru
        </a>
      </div>

      {/* ФОРМА ОБРАТНОЙ СВЯЗИ */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm">
        <h3 className="text-xl font-bold text-[#1c1c1c] mb-6 pb-2 border-b border-gray-100">
          Обратная связь
        </h3>

        <form onSubmit={handleFeedbackSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2">
              Представьтесь *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#f7f5f2] rounded-xl px-4 py-3 outline-none text-sm text-[#1c1c1c]"
              placeholder="Ваше имя"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2">
              E-mail *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#f7f5f2] rounded-xl px-4 py-3 outline-none text-sm text-[#1c1c1c]"
              placeholder="example@mail.ru"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2">
              Сообщение *
            </label>
            <textarea
              rows={3}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-[#f7f5f2] rounded-xl px-4 py-3 outline-none text-sm text-[#1c1c1c] resize-none"
              placeholder="Текст вашего сообщения..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2">
              Код проверки *
            </label>
            <div className="flex gap-3">
              <div className="flex-1 bg-gradient-to-r from-gray-200 to-gray-100 rounded-xl flex items-center justify-center font-mono tracking-widest text-gray-500 text-xs select-none line-through decoration-wavy">
                K X 7 R
              </div>
              <input
                type="text"
                required
                value={formData.captcha}
                onChange={(e) => setFormData({ ...formData, captcha: e.target.value })}
                className="w-24 bg-[#f7f5f2] rounded-xl px-3 py-3 text-center font-mono outline-none text-sm"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 pt-2 cursor-pointer select-none">
            <input
              type="checkbox"
              required
              checked={formData.agree}
              onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
              className="mt-1 accent-[#b58b55] rounded"
            />
            <span className="text-[11px] text-gray-400 leading-4">
              Я согласен(а) на обработку моих персональных данных *
            </span>
          </label>

          <button
            type="submit"
            className="w-full mt-2 bg-[#1c1c1c] hover:bg-[#b58b55] text-white py-3.5 rounded-2xl transition duration-300 font-medium text-xs shadow-sm"
          >
            ОТПРАВИТЬ
          </button>
        </form>
      </div>

      {/* ПРАЗДНИЧНЫЙ БАННЕР 9 МАЯ */}
      <div className="overflow-hidden rounded-[35px] relative shadow-sm bg-amber-50/60 border border-amber-200/40 p-6 text-center">
        <h4 className="font-serif text-2xl font-bold text-red-700 tracking-wide">9 Мая</h4>
        <p className="font-serif text-base text-amber-950 mt-1 italic">С Праздником Победы!</p>
        <div className="mt-3 flex justify-center gap-1.5 opacity-40">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
        </div>
      </div>

    </motion.div>
  );
}