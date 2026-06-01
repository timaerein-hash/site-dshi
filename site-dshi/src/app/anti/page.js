// src/app/anti-terror/page.js
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, ArrowLeft, Phone, Eye, Bomb, PhoneCall, 
  UserX, DoorOpen, HelpCircle, Flame, Siren, Stethoscope, AlertTriangle, CheckCircle2
} from "lucide-react";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

export default function AntiTerrorPage() {
  const [activeScenario, setActiveScenario] = useState("suspicious");

  // Сценарии безопасности на основе предоставленного текста
  const SCENARIOS = [
    { id: "suspicious", label: "Подозрительные предметы", icon: Bomb },
    { id: "phone", label: "Угроза по телефону", icon: PhoneCall },
    { id: "hostage", label: "Если взяли в заложники", icon: UserX },
    { id: "evacuation", label: "План эвакуации", icon: DoorOpen },
    { id: "witness", label: "Если произошел взрыв", icon: AlertTriangle }
  ];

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
              <div className="flex items-center gap-2 text-red-600 mb-1">
                <ShieldAlert size={18} />
                <span className="text-xs font-bold uppercase tracking-wider text-red-500">Безопасность учреждения</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1c1c1c]">
                Противодействие терроризму и экстремизму
              </h1>
              <p className="text-gray-400 text-sm mt-2 max-w-3xl leading-relaxed">
                Информационные памятки по антитеррористической безопасности для обучающихся ДШИ. Умей сказать «НЕТ!» преступности. Будьте бдительны!
              </p>
            </div>

            {/* ВИДЖЕТ ЭКСТРЕННЫХ СЛУЖБ (МГНОВЕННЫЙ ДОСТУП) */}
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Телефоны экстренного вызова</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: "Пожарная служба", num: "101", old: "01", icon: Flame, color: "bg-red-50 text-red-600 border-red-100" },
                  { name: "Полиция", num: "102", old: "02", icon: Siren, color: "bg-blue-50 text-blue-600 border-blue-100" },
                  { name: "Скорая помощь", num: "103", old: "03", icon: Stethoscope, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
                  { name: "Служба спасения", num: "112", old: "112", icon: Phone, color: "bg-amber-50 text-amber-600 border-amber-100" }
                ].map((phone, i) => {
                  const Icon = phone.icon;
                  return (
                    <div key={i} className={`p-4 border rounded-2xl flex flex-col justify-between ${phone.color} shadow-3xs`}>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold leading-tight max-w-[80px]">{phone.name}</span>
                        <Icon size={14} className="opacity-80" />
                      </div>
                      <div className="mt-3">
                        <span className="text-xl font-black tracking-tight block">{phone.num}</span>
                        <span className="text-[9px] opacity-60 font-medium block">с мобильного (или {phone.old})</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ВВОДНОЕ СЛОВО К УЧАЩИМСЯ */}
            <div className="p-5 bg-[#f7f5f2]/60 border border-gray-100 rounded-2xl mb-8 text-xs leading-relaxed text-gray-500 font-normal">
              <span className="font-bold text-[#1c1c1c] block mb-1">Уважаемые ребята!</span>
              Терроризм — это одно из самых страшных преступлений. Бандиты совершают его, чтобы добиться своих злых целей, нагнетая страх в обществе и совершая насилие над людьми. Все террористы — преступники, их неизбежно судят и сажают в тюрьмы. Скорее всего, вам не придется столкнуться с этим злом, но угроза терактов существует, и лучше всего быть к ней готовыми. Всегда контролируйте ситуацию вокруг себя, особенно в транспорте, культурно-развлекательных, спортивных и торговых центрах.
            </div>

            {/* ИНТЕРФЕЙС ПЕРЕКЛЮЧЕНИЯ ИНСТРУКЦИЙ */}
            <div className="flex flex-wrap gap-1.5 bg-[#f7f5f2] p-1.5 rounded-2xl mb-8">
              {SCENARIOS.map((scen) => {
                const Icon = scen.icon;
                return (
                  <button
                    key={scen.id}
                    onClick={() => setActiveScenario(scen.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                      activeScenario === scen.id
                        ? "bg-white text-[#1c1c1c] shadow-2xs"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <Icon size={14} />
                    {scen.label}
                  </button>
                );
              })}
            </div>

            {/* КОНТЕНТНЫЙ БЛОК АЛГОРИТМОВ ДЕЙСТВИЯ */}
            <div className="min-h-[350px]">
              <AnimatePresence mode="wait">
                
                {/* 1. ПОДОЗРИТЕЛЬНЫЕ ПРЕДМЕТЫ */}
                {activeScenario === "suspicious" && (
                  <motion.div
                    key="suspicious"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-[#1c1c1c] mb-2 flex items-center gap-2">
                        🕵️‍♂️ Признаки взрывного устройства и правила поведения
                      </h3>
                      <p className="text-xs text-gray-400 font-normal leading-relaxed mb-4">
                        Взрывное устройство в местах скопления людей, в общественном транспорте или жилом доме может быть замаскировано под обычный предмет — сумку, портфель, сверток, банку из-под пива или сотовый телефон. Не подбирайте бесхозных вещей, как бы привлекательно они ни выглядели! Не пинайте на улице предметы, лежащие на земле.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border border-red-100 bg-red-50/30 rounded-xl p-4">
                          <span className="text-xs font-bold text-red-700 block mb-2">Характерные признаки:</span>
                          <ul className="text-xs font-normal text-red-950/80 space-y-1.5 list-disc pl-4">
                            <li>Натянутая проволока, шнур, леска;</li>
                            <li>Провода или изоляционная лента неизвестного назначения;</li>
                            <li>Бесхозный предмет, обнаруженный в машине, подъезде, у дверей квартиры, в транспорте.</li>
                          </ul>
                        </div>

                        <div className="border border-emerald-100 bg-emerald-50/30 rounded-xl p-4">
                          <span className="text-xs font-bold text-emerald-700 block mb-2">Ваши действия при обнаружении:</span>
                          <ul className="text-xs font-normal text-emerald-950/80 space-y-1.5 list-disc pl-4">
                            <li>Не подходите близко, не позволяйте другим людям прикасаться к предмету;</li>
                            <li>Не трогайте, не вскрывайте и не перемещайте находку самостоятельно;</li>
                            <li>Запомните все подробности, связанные с моментом обнаружения предмета;</li>
                            <li>Немедленно сообщите в полицию (102) или водителю (если в транспорте);</li>
                            <li>Обязательно дождитесь прибытия оперативных служб.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. ЗВОНОК С УГРОЗОЙ */}
                {activeScenario === "phone" && (
                  <motion.div
                    key="phone"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="space-y-4 text-xs text-gray-500 font-normal leading-relaxed"
                  >
                    <h3 className="text-sm font-bold text-[#1c1c1c]">Действия при получении угрозы теракта по телефону</h3>
                    <p>Правоохранительным органам значительно помогут для предотвращения совершения преступлений следующие ваши действия во время и после разговора:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div className="bg-[#f7f5f2]/50 p-4 rounded-xl border border-gray-100">
                        <span className="font-bold text-[#1c1c1c] block mb-1.5">1. Фиксация деталей</span>
                        Постарайтесь дословно запомнить разговор и немедленно зафиксировать его на бумаге. Отметьте точное время звонка и его продолжительность. Запишите номер телефона.
                      </div>
                      <div className="bg-[#f7f5f2]/50 p-4 rounded-xl border border-gray-100">
                        <span className="font-bold text-[#1c1c1c] block mb-1.5">2. Анализ голоса и фона</span>
                        Отметьте пол, возраст, темп речи (быстрая/медленная), произношение (акцент, заикание), манеру (нецензурные выражения). Зафиксируйте звуковой фон (шум машин, поездов, ТВ, радио).
                      </div>
                      <div className="bg-[#f7f5f2]/50 p-4 rounded-xl border border-gray-100">
                        <span className="font-bold text-[#1c1c1c] block mb-1.5">3. Вопросы звонящему</span>
                        Постарайтесь узнать: куда и кому звонят? Какие требования выдвигают? На каких условиях согласны отказаться от задуманного? Как и когда связаться? Добивайтесь максимального времени для принятия решений.
                      </div>
                    </div>

                    <div className="p-3 bg-amber-50/50 border border-amber-100 text-amber-900/80 rounded-xl">
                      <strong>Важно:</strong> Если возможно, еще в процессе разговора сообщите о нем руководству объекта. После разговора не распространяйтесь о факте его совершения. Максимально ограничьте число людей, владеющих этой информацией.
                    </div>
                  </motion.div>
                )}

                {/* 3. ЗАХВАТ В ЗАЛОЖНИКИ */}
                {activeScenario === "hostage" && (
                  <motion.div
                    key="hostage"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="space-y-4 text-xs text-gray-500 font-normal leading-relaxed"
                  >
                    <h3 className="text-sm font-bold text-[#1c1c1c]">Правила поведения при захвате и удержании заложников</h3>
                    <p>Помните: главная цель — сохранить жизнь. Выполняйте следующие правила психологической и физической самообороны:</p>
                    
                    <ul className="space-y-2 list-none pl-0">
                      {[
                        "Беспрекословно выполняйте требования террористов, если они не несут прямой угрозы вашей жизни и здоровью.",
                        "Старайтесь не выделяться в группе заложников. Отдайте личные вещи, которые требуют преступники.",
                        "Если необходимо встать, пересесть или перейти на другое место — обязательно спрашивайте разрешения.",
                        "Осмотрите место нахождения, отметьте пути отступления и возможные укрытия. Постарайтесь отвлечься от неприятных мыслей, займите себя чем-то (читать, писать про себя).",
                        "При начале стрельбы немедленно ложитесь на пол или укройтесь за преградой, ни в коем случае никуда не бегите.",
                        "При силовом методе освобождения здания спецслужбами четко выполняйте все распоряжения штурмующих бойцов.",
                        "Если вас освободили в первой группе: передайте спецслужбам число захватчиков, их расположение, вооружение, число оставшихся людей и их моральное состояние."
                      ].map((text, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <CheckCircle2 size={14} className="text-[#b58b55] shrink-0 mt-0.5" />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {/* 4. ПЛАН ЭВАКУАЦИИ */}
                {activeScenario === "evacuation" && (
                  <motion.div
                    key="evacuation"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="space-y-4 text-xs text-gray-500 font-normal leading-relaxed"
                  >
                    <h3 className="text-sm font-bold text-[#1c1c1c]">Получение информации об эвакуации</h3>
                    <p>Сообщение может поступить не только при обнаружении СВУ, но и при пожаре или стихийном бедствии. Соблюдайте спокойствие и четко выполняйте команды представителей властей.</p>
                    
                    <div className="bg-[#f7f5f2]/40 border border-gray-100 rounded-xl p-5 space-y-3">
                      <span className="font-bold text-[#1c1c1c] block">Алгоритм действий, если вы находитесь в помещении/квартире:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex gap-2"><span className="text-[#b58b55] font-black">01.</span> Возьмите личные документы, деньги и ценности.</div>
                        <div className="flex gap-2"><span className="text-[#b58b55] font-black">02.</span> Полностью отключите электричество, воду и газ.</div>
                        <div className="flex gap-2"><span className="text-[#b58b55] font-black">03.</span> Окажите помощь в эвакуации пожилых и тяжелобольных людей.</div>
                        <div className="flex gap-2"><span className="text-[#b58b55] font-black">04.</span> Обязательно закройте входную дверь на замок от мародеров.</div>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400">Не допускайте паники, истерики и спешки. Покидайте здание организованно. Возвращайтесь назад только после официального разрешения ответственных лиц.</p>
                  </motion.div>
                )}

                {/* 5. ЕСЛИ СТАЛ СВИДЕТЕЛЕМ ВЗРЫВА */}
                {activeScenario === "witness" && (
                  <motion.div
                    key="witness"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="space-y-4"
                  >
                    <h3 className="text-sm font-bold text-[#1c1c1c]">Если вы стали непосредственным свидетелем теракта (взрыва)</h3>
                    <div className="space-y-2.5 text-xs text-gray-500 font-normal">
                      <p>1. **Главное — успокоиться** самому и по возможности успокоить людей, находящихся рядом.</p>
                      <p>2. **Передвигайтесь осторожно**, ни в коем случае не трогайте поврежденные строительные конструкции и оголенные провода.</p>
                      <p>3. Находясь внутри задымленного или разрушенного помещения, **не пользуйтесь открытым огнем** (спичками, зажигалками) во избежание взрыва скопившегося газа.</p>
                      <p>4. По возможности немедленно **окажите первую помощь** пострадавшим.</p>
                      <p>5. Прибытии спасателей беспрекословно **выполняйте указания сотрудников спецслужб**.</p>
                    </div>

                    <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-xs text-red-900/80 font-normal">
                      Если началась активизация сил безопасности у здания, не проявляйте любопытства, идите в противоположную сторону, но медленно (не бегом), чтобы вас по ошибке не приняли за противника. При взрыве или стрельбе на улице — немедленно падайте на землю под прикрытие бордюра, машины или торговой палатки и накройте голову руками.
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* БЛОК ДОКУМЕНТОВ ДЛЯ СКАЧИВАНИЯ */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Официальные памятки для скачивания (PDF)</h3>
              <div className="space-y-2">
                {[
                  "Памятка по антитеррористической безопасности ДШИ",
                  "Памятка при обнаружении подозрительных предметов",
                  "Антитеррор: «Если ты дома один»",
                  "Памятка учащимся школы: Умей сказать — НЕТ!"
                ].map((docName, idx) => (
                  <div key={idx} className="bg-[#f7f5f2]/40 hover:bg-[#f7f5f2]/90 p-3.5 rounded-xl flex justify-between items-center border border-gray-50 transition group">
                    <span className="text-xs font-bold text-gray-600 group-hover:text-[#b58b55] transition">{docName}</span>
                    <button className="text-[10px] font-bold text-[#b58b55] bg-white border border-gray-100 px-3 py-1.5 rounded-lg group-hover:bg-[#b58b55] group-hover:text-white transition shadow-3xs">
                      Скачать
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Информационная плашка бдительности в самом низу */}
          <div className="mt-12 p-4 bg-red-50/40 border border-red-100 rounded-2xl flex items-start gap-3">
            <HelpCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
            <div className="text-[11px] text-gray-400 font-normal leading-relaxed">
              Случайно узнав о готовящемся террористическом акте, экстремистских действиях или подозрительных лицах, незамедлительно сообщите об этом руководству школы искусств или дежурным сотрудникам правоохранительных органов по телефону <span className="font-bold text-[#1c1c1c]">102 / 112</span>. Помните, от согласованности и четкости ваших действий зависит жизнь и здоровье многих людей! Ребята, будьте бдительны!
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}