// src/app/page.js

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import NewsCard from "./components/NewsCard";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#f5f3ef] min-h-screen text-[#1c1c1c]">

      <div className="max-w-[1800px] mx-auto px-6 py-6 flex gap-8">

        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT CONTENT */}
        <div className="flex-1">

          {/* HERO */}
          <Header />

          {/* NAVIGATION */}
          <Navbar />

          {/* NEWS */}
          <section className="mt-10">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-4xl font-bold tracking-tight">
                Новости
              </h2>

              <button className="text-[#b58b55] hover:translate-x-1 transition">
                Все новости →
              </button>

            </div>

            <div className="grid grid-cols-4 gap-6">

              <NewsCard
                image="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop"
                title="Концерт «С любовью к музыке и детям»"
              />

              <NewsCard
                image="https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=1200&auto=format&fit=crop"
                title="Ежегодный конкурс ансамблей"
              />

              <NewsCard
                image="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop"
                title="Пушкинская карта"
              />

              <NewsCard
                image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                title="Творческое развитие детей"
              />

            </div>

          </section>

          {/* MAIN TEXT */}
          <section
            className="
              mt-10
              bg-white
              rounded-[40px]
              p-12
              shadow-sm
            "
          >

            <h2 className="text-5xl font-bold mb-10">
              Главная
            </h2>

            <div
              className="
                space-y-8
                text-[19px]
                leading-[42px]
                text-gray-700
              "
            >

              <p>
                Муниципальное бюджетное учреждение
                дополнительного образования
                «Детская школа искусств Котласского
                муниципального округа» (МБУ ДО ДШИ КМО)
                образовалось 11 марта 2025 года путем
                присоединения к МБУ ДО «Шипицынская
                ДШИ № 26» МБУ ДОУ «Приводинская
                ДШИ № 32» и МБУ ДО «Сольвычегодская
                ДМШ № 44».
              </p>

              <p>
                Объединение школ – дань времени,
                школы осуществляют образовательную
                деятельность по тем же адресам,
                но уже под одной вывеской.
              </p>

              <p>
                За годы работы каждая из школ накопила
                бесценный опыт в эстетическом образовании
                детей, сформировались устойчивые,
                добрые традиции.
              </p>

              <p>
                Вся история школ – это неутомимый труд
                творческого коллектива, и главная задача
                нового учреждения – сохранение этих
                традиций, что является главным ориентиром
                на будущее школы.
              </p>

              <p>
                Объединение школ Котласского района —
                очередной поворот, за которым будут
                и обычные школьные будни, и неожиданные
                открытия новых дарований, интересные
                поездки и встречи, концерты и выступления.
              </p>

              <p className="font-semibold text-black text-2xl pt-4">
                Талантливые дети – будущее
                Котласского округа!
              </p>

            </div>

          </section>

          {/* FOOTER */}
          <Footer />

        </div>

      </div>

    </main>
  );
}