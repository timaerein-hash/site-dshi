"use client";

import { FileText } from "lucide-react";
import Link from "next/link";
import Sidebar from "../../components/Sidebar";

export default function StructurePage() {
  return (
    <main className="bg-[#f7f5f2] min-h-screen text-[#1c1c1c] antialiased">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        <div className="shrink-0">
          <Sidebar />
        </div>
        <div className="flex-1 bg-white rounded-[40px] p-6 md:p-10 shadow-sm border border-gray-100 min-h-[85vh] flex flex-col justify-between">
          <div>
            <div className="mb-8 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-[#b58b55] mb-1">
                <FileText size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Сведения об организации</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1c1c1c]">
                Структура и органы управления
              </h1>
            </div>
            <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
              <p>Раздел находится в разработке. Информация о структуре и органах управления образовательной организацией будет размещена в ближайшее время.</p>
            </div>
            <div className="mt-8">
              <Link href="/about" className="text-[#b58b55] hover:underline text-sm font-medium">← Назад к сведениям об организации</Link>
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
