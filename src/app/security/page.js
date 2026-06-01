// src/app/it-safety/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, ArrowLeft, Search, Users, ShieldAlert, 
  FileText, Baby, BookOpen, AlertCircle, CheckCircle, 
  XCircle, Wifi, Smartphone, Mail, Gamepad2, HeartCrack 
} from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function ItSafetyPage() {
  const [activeTab, setActiveTab] = useState("students");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "students", label: "Обучающимся", icon: Baby },
    { id: "parents", label: "Родителям", icon: Users },
    { id: "teachers", label: "Педагогическому составу", icon: BookOpen },
    { id: "laws", label: "Нормативное регулирование", icon: FileText }
  ];

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* НАШ СТАБИЛЬНЫЙ САЙДБАР ШКОЛЫ */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ ИНТЕРАКТИВНЫЙ БЛОК */}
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

            {/* Шапка раздела */}
            <div className="mb-8 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-[#b58b55] mb-1">
                <ShieldCheck size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Безопасная среда</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Информационная безопасность
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-3xl leading-relaxed">
                Методические рекомендации и памятки по обеспечению информационной безопасности детей, правилам поведения в сети Интернет и защите персональных данных.
              </p>
            </div>

            {/* ИНТЕРФЕЙС ПЕРЕКЛЮЧЕНИЯ ВКЛАДОК */}
            <div className="flex flex-wrap gap-1.5 bg-[#f7f5f2] p-1.5 rounded-2xl mb-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-white text-[#1c1c1c] shadow-2xs"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <Icon size={14} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* КОНТЕНТНАЯ ЗОНА С АНИМАЦИЕЙ ИЗМЕНЕНИЙ */}
            <div className="min-h-[400px]">
              <AnimatePresence mode="wait">
                
                {/* 1. ВКЛАДКА: ОБУЧАЮЩИМСЯ */}
                {activeTab === "students" && (
                  <motion.div
                    key="students"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-8"
                  >
                    {/* Экспресс-памятка (Приложение 1) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-red-50/50 border border-red-100 rounded-2xl p-5">
                        <div className="flex items-center gap-2 text-red-600 font-bold text-sm mb-3">
                          <XCircle size={16} /> Категорически НЕЛЬЗЯ
                        </div>
                        <ul className="space-y-2.5 text-xs text-red-900/80 font-normal list-disc pl-4">
                          <li>Сообщать незнакомцам частную информацию (адрес, школу, телефон, личные фото).</li>
                          <li>Открывать файлы от незнакомых отправителей в почте.</li>
                          <li>Грубить, агрессировать, устраивать травлю в чатах.</li>
                          <li>Тратить деньги семьи в приложениях без разрешения старших.</li>
                          <li>Встречаться с интернет-знакомыми без ведома взрослых.</li>
                        </ul>
                      </div>

                      <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-5">
                        <div className="flex items-center gap-2 text-amber-600 font-bold text-sm mb-3">
                          <AlertCircle size={16} /> Будь ОСТОРОЖЕН
                        </div>
                        <ul className="space-y-2.5 text-xs text-amber-900/80 font-normal list-disc pl-4">
                          <li>Помни: в сети пишут далеко не всю правду. Расскажи родителям о фейках.</li>
                          <li>Проверяй подвох при приглашении в игры или обмены.</li>
                          <li>Незаконное скачивание файлов (пиратство) — это воровство.</li>
                          <li>Используй настройки приватности своих аккаунтов.</li>
                        </ul>
                      </div>

                      <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm mb-3">
                          <CheckCircle size={16} /> Правильно и МОЖНО
                        </div>
                        <ul className="space-y-2.5 text-xs text-emerald-900/80 font-normal list-disc pl-4">
                          <li>Всегда уважай собеседников. Делай ссылки на источники данных.</li>
                          <li>Открывай только проверенные и безопасные веб-ссылки.</li>
                          <li>Проси помощи у родителей и учителей — они всегда защитят.</li>
                          <li>Пройди тесты на портале «Сетевичок.рф» и получи паспорт цифрового гражданина!</li>
                        </ul>
                      </div>
                    </div>

                    {/* Разделы углубленной памятки (Приложение 2) */}
                    <div>
                      <h3 className="text-base font-bold text-[#1c1c1c] mb-4">Тематические навигаторы безопасности в Рунете</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Вирусы */}
                        <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5">
                          <h4 className="text-xs font-bold uppercase text-[#b58b55] flex items-center gap-2 mb-2">
                            🛡️ Компьютерные вирусы
                          </h4>
                          <p className="text-xs text-gray-400 font-normal leading-relaxed">
                            Установи надежный антивирус, работай под правами обычного пользователя (не администратора), включай автоматическое обновление ОС и не запускай файлы из непроверенных источников.
                          </p>
                        </div>

                        {/* Wi-Fi */}
                        <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5">
                          <h4 className="text-xs font-bold uppercase text-[#b58b55] flex items-center gap-2 mb-2">
                            <Wifi size={14} /> Публичные сети Wi-Fi
                          </h4>
                          <p className="text-xs text-gray-400 font-normal leading-relaxed">
                            В кафе и парках не вводи пароли и данные карт. Отключи автоматическое подключение к Wi-Fi в смартфоне. Используй безопасный протокол HTTPS, а не HTTP.
                          </p>
                        </div>

                        {/* Соцсети */}
                        <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5">
                          <h4 className="text-xs font-bold uppercase text-[#b58b55] flex items-center gap-2 mb-2">
                            📱 Социальные сети и репутация
                          </h4>
                          <p className="text-xs text-gray-400 font-normal leading-relaxed">
                            Не добавляй в друзья случайных людей. Используй сложные разные пароли от 8 знаков (буквы, цифры, символы). Помни: удаленный компромат может навсегда остаться в базах данных поисковиков.
                          </p>
                        </div>

                        {/* Кибербуллинг */}
                        <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5">
                          <h4 className="text-xs font-bold uppercase text-[#b58b55] flex items-center gap-2 mb-2">
                            <HeartCrack size={14} /> Кибербуллинг (Травля)
                          </h4>
                          <p className="text-xs text-gray-400 font-normal leading-relaxed">
                            Не отвечай агрессией на агрессию. Сразу добавляй токсичных пользователей в бан-лист. Если стал свидетелем издевательств над одноклассником — поддержи его и сообщи взрослым.
                          </p>
                        </div>

                        {/* Почта и деньги */}
                        <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5">
                          <h4 className="text-xs font-bold uppercase text-[#b58b55] flex items-center gap-2 mb-2">
                            <Mail size={14} /> Почта и Электронные деньги
                          </h4>
                          <p className="text-xs text-gray-400 font-normal leading-relaxed">
                            Включай двухэтапную SMS-авторизацию. Не сохраняй пароли в чужих браузерах, привяжи кошелек к мобильному телефону для быстрого восстановления доступа.
                          </p>
                        </div>

                        {/* Онлайн игры */}
                        <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5">
                          <h4 className="text-xs font-bold uppercase text-[#b58b55] flex items-center gap-2 mb-2">
                            <Gamepad2 size={14} /> Безопасность в Online-играх
                          </h4>
                          <p className="text-xs text-gray-400 font-normal leading-relaxed">
                            Не отключай антивирус во время игры. Не скачивай сомнительные неофициальные моды и патчи — в них часто вшиты скрытые трояны, ворующие игровые аккаунты.
                          </p>
                        </div>

                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. ВКЛАДКА: РОДИТЕЛЯМ */}
                {activeTab === "parents" && (
                  <motion.div
                    key="parents"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-6"
                  >
                    <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex gap-3 text-xs text-blue-950 font-normal leading-relaxed">
                      <ShieldAlert size={18} className="text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block mb-1">Федеральный закон № 436-ФЗ «О защите детей от информации...»</span>
                        Закон запрещает к распространению информацию, призывающую к самоубийству, оправдывающую насилие, отрицающую семейные ценности, содержащую нецензурную брань и порнографию. Внимательно следите за контентом!
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Младший школьный возраст */}
                      <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5 space-y-3">
                        <h4 className="text-sm font-bold text-[#1c1c1c] flex items-center gap-2">
                          👶 Возрастная категория 7 – 8 лет
                        </h4>
                        <p className="text-xs text-gray-400 font-normal leading-relaxed">
                          Дети в этом возрасте доверчивы, любят сетевые игры, но легко могут наткнуться на опасные материалы.
                        </p>
                        <ul className="text-xs text-gray-500 space-y-1.5 list-disc pl-4 font-normal">
                          <li>Компьютер должен находиться только в общей комнате под вашим присмотром.</li>
                          <li>Используйте специальные детские поисковые машины и Родительский контроль.</li>
                          <li>Создайте один семейный email-ящик вместо личного адреса ребенка.</li>
                          <li>Не разрешайте использовать службы мгновенного обмена сообщениями.</li>
                          <li>Научите детей никогда не скачивать файлы без вашего согласия.</li>
                        </ul>
                      </div>

                      {/* Подростки */}
                      <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-2xl p-5 space-y-3">
                        <h4 className="text-sm font-bold text-[#1c1c1c] flex items-center gap-2">
                          👦 Возрастная категория 9 – 12 лет
                        </h4>
                        <p className="text-xs text-gray-400 font-normal leading-relaxed">
                          нормально, что дети хотят увидеть и прочесть всё, о чём слышали. Важно направлять их интерес в безопасное русло.
                        </p>
                        <ul className="text-xs text-gray-500 space-y-1.5 list-disc pl-4 font-normal">
                          <li>Совместно создайте список жестких домашних правил посещения Интернета.</li>
                          <li>Строго контролируйте временные рамки нахождения за монитором.</li>
                          <li>Настаивайте на том, чтобы ребенок никогда не соглашался на реальные встречи с «друзьями из сети».</li>
                          <li>Формируйте белый список разрешенных сайтов вместе.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Золотое правило */}
                    <div className="p-4 bg-[#f7f5f2] rounded-2xl text-xs font-normal text-gray-400 text-center">
                      Ваше личное внимание, доверительное общение и вовлеченность в сетевую жизнь ребенка — главный метод защиты, превосходящий любые программные фильтры.
                    </div>
                  </motion.div>
                )}

                {/* 3. ВКЛАДКА: ПЕДАГОГАМ */}
                {activeTab === "teachers" && (
                  <motion.div
                    key="teachers"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-4 text-xs font-normal text-gray-500 leading-relaxed"
                  >
                    <h3 className="text-base font-bold text-[#1c1c1c]">Методическая поддержка преподавателей ДШИ</h3>
                    <p>В соответствии с рекомендациями парламентских слушаний, педагогическому составу школы искусств рекомендуется:</p>
                    
                    <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-xl p-4 space-y-2">
                      <p className="font-bold text-[#1c1c1c]">1. Информационная интеграция:</p>
                      <p>Регулярно публиковать в школьных медиа, газетах и на стендах обзоры нормативно-правового регулирования сферы ИБ несовершеннолетних.</p>
                    </div>

                    <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-xl p-4 space-y-2">
                      <p className="font-bold text-[#1c1c1c]">2. Проведение Единого Урока:</p>
                      <p>В ходе проведения ежегодного Единого урока по безопасности в сети «Интернет» обеспечивать выпуск специальных тематических серий публикаций и лекций для родителей и законных представителей обучающихся.</p>
                    </div>

                    <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-xl p-4 space-y-2">
                      <p className="font-bold text-[#1c1c1c]">3. Контроль медиа-кабинетов:</p>
                      <p>В классах, оснащенных персональными компьютерами с выходом в глобальную сеть, обязательно размещать печатные информационные памятки (согласно Приложению №1 Минобрнауки РФ).</p>
                    </div>
                  </motion.div>
                )}

                {/* 4. ВКЛАДКА: ЗАКОНОДАТЕЛЬСТВО */}
                {activeTab === "laws" && (
                  <motion.div
                    key="laws"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-3"
                  >
                    <h3 className="text-base font-bold text-[#1c1c1c] mb-3">Официальная нормативно-правовая база</h3>
                    
                    {[
                      { title: "Письмо Минобрнауки России от 14.05.2018 № 08-1184 «О направлении информации»", type: "Методические рекомендации", size: "1.4 МБ" },
                      { title: "Федеральный закон № 436-ФЗ «О защите детей от информации, причиняющей вред их здоровью и развитию»", type: "Федеральный закон", size: "2.8 МБ" },
                      { title: "Рекомендации парламентских слушаний «Актуальные вопросы обеспечения безопасности и развития детей в информационном пространстве»", type: "Постановление Совета Федерации", size: "980 КБ" },
                      { title: "Положение МБУ ДО «ДШИ» об организации работы с персональными данными учащихся и сотрудников", type: "Локальный нормативный акт", size: "640 КБ" },
                      { title: "План организационно-технических мероприятий по обеспечению информационной безопасности на 2025-2026 уч. год", type: "Локальный нормативный акт", size: "510 КБ" }
                    ].map((law, index) => (
                      <div key={index} className="bg-[#f7f5f2]/30 hover:bg-[#f7f5f2]/80 border border-gray-100 rounded-xl p-4 flex items-center justify-between gap-4 transition">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#b58b55] border border-gray-100 shrink-0">
                            <FileText size={14} />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold text-gray-400 block">{law.type}</span>
                            <span className="text-xs font-bold text-[#1c1c1c] leading-tight mt-0.5 block">{law.title}</span>
                          </div>
                        </div>
                        <button className="text-xs font-bold text-white bg-[#b58b55] hover:bg-[#a47a46] px-3 py-1.5 rounded-lg transition shrink-0 shadow-3xs">
                          PDF ({law.size})
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

          </div>

          {/* Информация о портале Сетевичок */}
          <div className="mt-12 p-4 bg-amber-50/40 border border-amber-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="text-[#b58b55] shrink-0 mt-0.5" />
              <p className="text-[11px] text-gray-400 font-normal leading-relaxed max-w-2xl">
                Пройдите увлекательное интерактивное обучение и верификацию знаний на официальном партнерском портале <span className="font-bold text-[#1c1c1c]">Сетевичок.рф</span>. Программа адаптирована под требования Минкомсвязи и Минобрнауки РФ для получения официального паспорта цифрового гражданина.
              </p>
            </div>
            <a 
              href="https://сетевичок.рф" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-black uppercase text-[#b58b55] bg-white border border-gray-100 hover:border-[#b58b55] px-4 py-2.5 rounded-xl shrink-0 transition shadow-3xs"
            >
              Перейти на Сетевичок
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}