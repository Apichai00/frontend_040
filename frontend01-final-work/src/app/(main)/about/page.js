"use client";

import Link from "next/link";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-4 pb-20 pt-32 text-white transition-colors duration-300">

      <div className="mx-auto max-w-6xl">

        {/* ================================================= */}
        {/* HERO */}
        {/* ================================================= */}

        <section className="mb-20 text-center">

          <span className="mb-4 inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1 text-xs font-semibold text-[#D4AF37]">
            ABOUT FANG
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            เกี่ยวกับเรา
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-gray-400 md:text-lg">
            FANG คือร้านค้าออนไลน์ที่รวบรวมสินค้าไอที
            แก็ดเจ็ต และอุปกรณ์อิเล็กทรอนิกส์ที่น่าสนใจ
            คัดสรรสินค้าที่มีคุณภาพ พร้อมนำเสนอข้อมูลที่เข้าใจง่าย
            เพื่อให้ทุกคนสามารถเลือกซื้อสินค้าได้อย่างมั่นใจ
          </p>

        </section>

        {/* ================================================= */}
        {/* INTRO */}
        {/* ================================================= */}

        <section className="mb-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <span className="text-sm font-semibold text-[#D4AF37]">
              OUR STORY
            </span>

            <h2 className="mt-3 text-3xl font-bold text-white">
              เราอยากให้การซื้อสินค้าไอที
              <br />
              เป็นเรื่องง่ายสำหรับทุกคน
            </h2>

            <p className="mt-5 leading-relaxed text-gray-400">
              เราเข้าใจว่าการเลือกซื้อสินค้าไอทีในปัจจุบัน
              มีตัวเลือกมากมายและบางครั้งข้อมูลก็มีความซับซ้อน
              FANG จึงเกิดขึ้นจากแนวคิดที่ต้องการสร้างร้านค้าออนไลน์
              ที่ใช้งานง่าย สินค้าหลากหลาย และให้ข้อมูลที่ชัดเจน
            </p>

            <p className="mt-4 leading-relaxed text-gray-400">
              เราให้ความสำคัญกับประสบการณ์ของลูกค้า
              ตั้งแต่การค้นหาสินค้า การตัดสินใจซื้อ
              ไปจนถึงการบริการหลังการขาย
            </p>

          </div>

          {/* RIGHT */}

          <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#171717] via-[#0b0b0b] to-[#1a1405] p-8 shadow-2xl shadow-[#D4AF37]/10">

            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D4AF37]/10" />

            <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#D4AF37]/10" />

            <div className="relative">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-xl font-bold text-[#D4AF37] backdrop-blur">
                FANG
              </div>

              <h3 className="mt-8 text-3xl font-bold text-white">
                FANG SHOP
              </h3>

              <p className="mt-4 leading-relaxed text-[#D4AF37]">
                Technology made simple.
                <br />
                <span className="text-gray-300">
                  เลือกง่าย ใช้งานง่าย และมั่นใจได้มากขึ้น
                </span>
              </p>

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* VALUES */}
        {/* ================================================= */}

        <section className="mb-20">

          <div className="mb-10 text-center">

            <span className="text-sm font-semibold text-[#D4AF37]">
              OUR VALUES
            </span>

            <h2 className="mt-2 text-3xl font-bold text-white">
              สิ่งที่เราให้ความสำคัญ
            </h2>

            <p className="mt-3 text-gray-400">
              เราต้องการสร้างประสบการณ์ที่ดีให้กับลูกค้าในทุกขั้นตอน
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {/* Card 1 */}

            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0d0d0d] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-xl hover:shadow-[#D4AF37]/10">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-xl">
                ⭐
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                คุณภาพ
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                เราคัดเลือกสินค้าโดยคำนึงถึงคุณภาพ
                ความคุ้มค่า และประโยชน์ในการใช้งานของลูกค้า
              </p>

            </div>

            {/* Card 2 */}

            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0d0d0d] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-xl hover:shadow-[#D4AF37]/10">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-xl">
                💬
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                บริการ
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                พร้อมให้คำแนะนำและช่วยเหลือลูกค้า
                ตั้งแต่ก่อนซื้อไปจนถึงหลังการขาย
              </p>

            </div>

            {/* Card 3 */}

            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0d0d0d] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-xl hover:shadow-[#D4AF37]/10">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-xl">
                🚀
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                นวัตกรรม
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                เรามองหาเทคโนโลยีและสินค้าที่ช่วยให้ชีวิต
                สะดวกและมีประสิทธิภาพมากขึ้น
              </p>

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* VISION */}
        {/* ================================================= */}

        <section className="mb-20 overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#151515] to-[#090909] p-8 shadow-xl shadow-[#D4AF37]/5 md:p-12">

          <div className="mx-auto max-w-4xl text-center">

            <span className="text-sm font-semibold text-[#D4AF37]">
              OUR VISION
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white">
              “เทคโนโลยีที่ดี ควรเข้าถึงได้ง่าย”
            </h2>

            <p className="mt-5 leading-relaxed text-gray-400">
              เราต้องการให้ FANG เป็นมากกว่าร้านค้าออนไลน์
              แต่เป็นพื้นที่ที่ช่วยให้ผู้คนค้นพบเทคโนโลยีใหม่ ๆ
              เข้าใจสินค้าได้ง่าย และสามารถเลือกสิ่งที่เหมาะกับตัวเองได้
            </p>

          </div>

        </section>

        {/* ================================================= */}
        {/* WHY US */}
        {/* ================================================= */}

        <section className="mb-20">

          <div className="mb-8">

            <span className="text-sm font-semibold text-[#D4AF37]">
              WHY FANG
            </span>

            <h2 className="mt-2 text-3xl font-bold text-white">
              ทำไมต้อง FANG?
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {[
              "สินค้าหลากหลายสำหรับสายไอทีและแก็ดเจ็ต",
              "ข้อมูลสินค้าอ่านง่ายและเข้าใจได้",
              "ออกแบบเว็บไซต์ให้ใช้งานง่าย",
              "มีช่องทางติดต่อและบริการลูกค้า",
              "ให้ความสำคัญกับประสบการณ์ของผู้ซื้อ",
              "พัฒนาร้านค้าอย่างต่อเนื่อง",
            ].map((item, index) => (

              <div
                key={index}
                className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#0d0d0d] p-5 transition-all duration-300 hover:border-[#D4AF37]/50 hover:bg-[#111111]"
              >

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-sm font-bold text-[#D4AF37]">
                  ✓
                </div>

                <p className="text-sm font-medium text-gray-300">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </section>

        {/* ================================================= */}
        {/* CTA */}
        {/* ================================================= */}

        <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#151515] via-[#0a0a0a] to-[#1a1405] px-6 py-12 text-center shadow-xl shadow-[#D4AF37]/10 md:px-12">

          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D4AF37]/10" />

          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#D4AF37]/5" />

          <div className="relative">

            <h2 className="text-3xl font-bold text-white">
              พร้อมค้นหาสินค้าที่ใช่สำหรับคุณหรือยัง?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-400">
              เลือกชมสินค้าและค้นหาอุปกรณ์ที่ตอบโจทย์การใช้งานของคุณ
              ได้ที่ FANG
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">

              <Link
                href="/"
                className="rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-black transition hover:bg-[#E5C158] hover:shadow-lg hover:shadow-[#D4AF37]/20"
              >
                ดูสินค้าทั้งหมด
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-7 py-3 text-sm font-semibold text-[#D4AF37] backdrop-blur transition hover:bg-[#D4AF37]/20"
              >
                ติดต่อเรา
              </Link>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}