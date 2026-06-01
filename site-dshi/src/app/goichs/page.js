// src/app/goichs/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, Phone, Info, Landmark, HelpCircle, 
  MapPin, HeartPulse, HardHat, Radio, AlertTriangle, ArrowLeft 
} from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function GoIchsPage() {
  const [activeTab, setActiveTab] = useState("evacuation");

  // Телефоны доверия и горячие линии из бокового меню скриншотов
  const emergencyPhones = [
    { title: "Единый телефон доверия (Горячая линия)", numbers: ["8 (8182) 216-555", "8 (8182) 216-428"] },
    { title: "Телефон доверия Архангельской области", numbers: ["8 (8182) 21-65-55"] },
    { title: "Единый антинаркотический номер", numbers: ["8-800-345-67-89"] },
    { title: "Горячая линия (пн-пт, 9:30-13:00)", numbers: ["8 800 200-15-09"] },
    { title: "Дежурный Котлас", numbers: ["+7 (81837) 3-16-99"] }
  ];

  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* САЙДБАР ШКОЛЫ */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* ОСНОВНОЙ БЛОК ГОиЧС */}
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-between">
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

            {/* Заголовок */}
            <div className="mb-8 pb-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#b58b55] mb-1">
                  <ShieldAlert size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">Безопасность</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                  Гражданская оборона и ЧС
                </h1>
              </div>

              {/* ЭКСТРЕННЫЙ ВЫЗОВ */}
              <div className="flex items-center gap-3 bg-red-50 border border-red-100 px-5 py-3 rounded-2xl animate-pulse">
                <div className="w-9 h-9 rounded-xl bg-red-500 flex items-center justify-center text-white">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-red-500 tracking-wider">Единый номер спасения</p>
                  <p className="text-xl font-black text-red-600">112 / 101</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-4xl mb-8 font-normal">
              Гражданская оборона — система мероприятий по подготовке к защите и по защите населения, материальных и культурных ценностей на территории Российской Федерации от опасностей, возникающих при военных конфликтах или вследствие этих конфликтов, а также при чрезвычайных ситуациях природного и техногенного характера.
            </p>

            {/* ТАБЫ-ВКЛАДКИ ДЛЯ КАТЕГОРИЙ ПЛАКАТОВ */}
            <div className="flex flex-wrap gap-2 mb-8 bg-[#f7f5f2] p-1.5 rounded-2xl">
              <button
                onClick={() => setActiveTab("evacuation")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "evacuation" ? "bg-white text-[#1c1c1c] shadow-2xs" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Эвакуация населения
              </button>
              <button
                onClick={() => setActiveTab("firstaid")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "firstaid" ? "bg-white text-[#1c1c1c] shadow-2xs" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Первая помощь
              </button>
              <button
                onClick={() => setActiveTab("structures")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "structures" ? "bg-white text-[#1c1c1c] shadow-2xs" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Защитные сооружения
              </button>
              <button
                onClick={() => setActiveTab("signals")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "signals" ? "bg-white text-[#1c1c1c] shadow-2xs" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Действия при ЧС и АЭС
              </button>
            </div>

            {/* ИНТЕРАКТИВНЫЙ КОНТЕНТ ВКЛАДОК */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
              
              <div className="xl:col-span-2 bg-[#f7f5f2]/40 border border-gray-100 rounded-3xl p-6 md:p-8">
                <AnimatePresence mode="wait">
                  
                  {/* ВКЛАДКА 1: ЭВАКУАЦИЯ */}
                  {activeTab === "evacuation" && (
                    <motion.div
                      key="evacuation"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <h3 className="text-lg font-bold text-amber-600 flex items-center gap-2">
                        <MapPin size={20} /> Порядок эвакуации населения
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-white p-4 rounded-xl border border-gray-100">
                          <h4 className="font-bold text-[#1c1c1c] mb-2">Где узнать адрес СЭП?</h4>
                          <p className="text-gray-400 leading-relaxed font-normal">
                            Органы местного самоуправления, отделы и службы ЖКХ, ТСЖ и ваши управляющие компании обязаны предоставить адрес Сборного эвакуационного пункта.
                          </p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-gray-100">
                          <h4 className="font-bold text-[#1c1c1c] mb-2">Что взять с собой?</h4>
                          <p className="text-gray-400 leading-relaxed font-normal">
                            Документы, деньги, комплект одежды, аптечку, запас еды и питьевой воды на 3 суток, средства гигиены, фонарик, спички, индивидуальную посуду.
                          </p>
                        </div>
                      </div>
                      
                      <div className="border-t border-gray-200/60 pt-4">
                        <h4 className="text-xs font-bold mb-3">Основные шаги при объявлении эвакуации:</h4>
                        <ol className="space-y-2 text-xs text-gray-500 font-normal list-decimal pl-4">
                          <li>Взять документы, необходимые вещи, аптечку и трехдневный запас продуктов.</li>
                          <li>Выключить газ, электроприборы, воду, закрыть окна и заблокировать входную дверь.</li>
                          <li>Прибыть на сборный эвакуационный пункт (СЭП) для регистрации и организации отправки.</li>
                          <li>Убыть в безопасный район указанным способом (пешим порядком или транспортом).</li>
                        </ol>
                      </div>
                    </motion.div>
                  )}

                  {/* ВКЛАДКА 2: ПЕРВАЯ ПОМОЩЬ */}
                  {activeTab === "firstaid" && (
                    <motion.div
                      key="firstaid"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <h3 className="text-lg font-bold text-emerald-600 flex items-center gap-2">
                        <HeartPulse size={20} /> Мероприятия по оказанию первой помощи
                      </h3>
                      <p className="text-xs text-gray-400 font-normal leading-relaxed">
                        Оказание первой помощи определено Основами охраны здоровья граждан РФ. Перечни состояний и мероприятий утверждены приказами Минздравсоцразвития России.
                      </p>
                      
                      <div className="bg-white p-5 rounded-2xl border border-gray-100 space-y-3 text-xs font-normal text-gray-500">
                        <h4 className="font-bold text-[#1c1c1c]">Общие принципы:</h4>
                        <p>• Первая помощь должна быть оказана своевременно (в первые минуты после происшествия).</p>
                        <p>• Оценить обстановку и обеспечить безопасные условия для оказания помощи.</p>
                        <p>• Определить наличие сознания, дыхания и признаков жизни у пострадавшего.</p>
                        <p>• Вызвать скорую медицинскую помощь по телефону 103 или 112.</p>
                        <p>• Остановить наружное кровотечение и поддерживать проходимость дыхательных путей.</p>
                      </div>
                    </motion.div>
                  )}

                  {/* ВКЛАДКА 3: ЗАЩИТНЫЕ СООРУЖЕНИЯ */}
                  {activeTab === "structures" && (
                    <motion.div
                      key="structures"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <h3 className="text-lg font-bold text-blue-600 flex items-center gap-2">
                        <HardHat size={20} /> Защитные сооружения гражданской обороны
                      </h3>
                      <div className="space-y-4 text-xs font-normal text-gray-500">
                        <div className="bg-white p-4 rounded-xl border border-gray-100">
                          <span className="font-bold text-blue-600 block mb-1">Убежище</span>
                          Защитное сооружение для герметичной защиты укрываемых от факторов ядерного, химического оружия, биологических средств, высоких температур и продуктов горения.
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-gray-100">
                          <span className="font-bold text-indigo-600 block mb-1">Противорадиационное укрытие (ПРУ)</span>
                          Защищает людей от воздействия ионизирующих излучений при радиоактивном заражении местности и допускает непрерывное пребывание в нем людей.
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-gray-100">
                          <span className="font-bold text-purple-600 block mb-1">Укрытие</span>
                          Сооружение открытого или закрытого типа, обеспечивающее защиту от фугасного и осколочного действия обычных средств поражения и падения обломков.
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ВКЛАДКА 4: СИГНАЛЫ И АЭС */}
                  {activeTab === "signals" && (
                    <motion.div
                      key="signals"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <h3 className="text-lg font-bold text-red-500 flex items-center gap-2">
                        <AlertTriangle size={20} /> Действия при сигнале «ВНИМАНИЕ ВСЕМ!»
                      </h3>
                      
                      <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex gap-3 text-xs font-normal text-orange-800">
                        <Radio size={18} className="shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block mb-1">Услышав сирену прерывистого гудка:</span>
                          Включите телевизор, радиоприемник и прослушайте официальное экстренное сообщение о сложившейся ситуации и порядке действий. Передайте информацию соседям.
                        </div>
                      </div>

                      <div className="border-t border-gray-200/60 pt-4 space-y-4 text-xs font-normal">
                        <h4 className="font-bold text-[#1c1c1c]">При аварии на атомной электростанции (АЭС):</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-500">
                          <div className="bg-white p-3 rounded-xl border border-gray-100">
                            • Находясь дома, немедленно отключите электричество, газ, воду и вентиляцию.
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-gray-100">
                            • Закройте окна, форточки, двери и тщательно загерметизируйте их подручными средствами.
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-gray-100">
                            • Подготовьте ватно-марлевые повязки, респираторы или противогазы для защиты органов дыхания.
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-gray-100">
                            • Соберите вещи и следуйте указаниям в сторону Сборного эвакуационного пункта.
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* БОКОВАЯ КАРТ БЛОК И ТЕЛЕФОНЫ С АДМИНИСТРАЦИИ */}
              <div className="space-y-6">
                
                {/* Номера ведомств */}
                <div className="bg-[#f7f5f2]/50 border border-gray-100 rounded-3xl p-5">
                  <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-4 flex items-center gap-2">
                    <Landmark size={14} /> Горячие линии области
                  </h4>
                  <div className="space-y-4">
                    {emergencyPhones.map((phone, idx) => (
                      <div key={idx} className="border-b border-gray-200/50 pb-2 last:border-0 last:pb-0">
                        <p className="text-[11px] text-gray-400 font-medium leading-tight">{phone.title}</p>
                        {phone.numbers.map((num, nIdx) => (
                          <p key={nIdx} className="text-sm font-black text-[#1c1c1c] mt-0.5">{num}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Инфо-дисклеймер */}
                <div className="p-4 bg-blue-50/50 border border-blue-100/60 rounded-2xl flex items-start gap-2 text-[11px] text-gray-400 leading-relaxed font-normal">
                  <Info size={14} className="text-blue-500 shrink-0 mt-0.5" />
                  <span>
                    Материалы подготовлены в соответствии с Комплексным планом основных мероприятий МБУ ДО «ДШИ Котласского муниципального округа» в области ГО, предупреждения ЧС и пожарной безопасности.
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </main>
  );
}