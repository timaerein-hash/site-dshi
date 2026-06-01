// src/components/Header.jsx
"use client";

import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative overflow-hidden rounded-[50px] min-h-[520px] shadow-sm"
    >

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop')",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f5f3ef] via-[#f5f3ef]/95 to-[#f5f3ef]/10" />

      {/* CONTENT */}
      <div className="relative z-10 p-16 flex flex-col h-full justify-between">

        <div>
          <p className="text-[#8d8d8d] text-lg tracking-wide uppercase">
            Муниципальное бюджетное учреждение дополнительного образования
          </p>

          <h1 className="text-6xl leading-tight font-bold max-w-[950px] mt-8 tracking-tight">
            Детская школа искусств Котласского муниципального округа
          </h1>
        </div>

        {/* BOTTOM BLOCKS */}
        <div className="flex items-center gap-6 mt-12">

          {/* PHONE */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl px-8 py-5 shadow-lg">
            <p className="text-gray-500 text-sm">Телефон</p>
            <h3 className="text-2xl font-bold mt-1">+7 (81837) 3-49-17</h3>
          </div>

          {/* PDF LINK */}
          <a
            href="https://dshi26.arkh.muzkult.ru/media/2026/01/27/1102139495/Ukaz_Prezidenta_RF_o_provedenii_Goda_edinstva_narodov_Rossii.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#b58b55] hover:bg-[#a47a46] transition text-white rounded-3xl px-8 py-5 shadow-lg"
          >
            <p className="text-sm opacity-80">Официальный документ</p>
            <h3 className="text-xl font-semibold mt-1">Год единства народов России →</h3>
          </a>

        </div>

      </div>

    </motion.header>
  );
}