import Link from "next/link";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function Footersection() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#050505] py-12 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* SHOP */}
          <div>
            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37] text-sm font-black text-black shadow-lg shadow-[#D4AF37]/20">
                F
              </div>

              <div>
                <h2 className="text-xl font-black text-white">
                  F SHOP
                </h2>

                <p className="text-[10px] font-medium uppercase tracking-widest text-[#D4AF37]/70">
                  E-Commerce
                </p>
              </div>

            </div>

            <p className="text-sm leading-relaxed text-gray-400">
              แหล่งรวมสินค้าไอทีและแก็ดเจ็ตที่ทันสมัยที่สุด
              คัดสรรสินค้าคุณภาพเพื่อตอบโจทย์ทุกไลฟ์สไตล์ของคุณ
              พร้อมบริการจัดส่งทั่วประเทศ
            </p>

            <div className="mt-6 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-3">
              <p className="text-sm font-medium text-[#D4AF37]">
                ✦ สินค้าคุณภาพ ราคาดี ส่งไว
              </p>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              เมนูลัด
            </h3>

            <ul className="space-y-3 text-sm">

              <li>
                <Link
                  href="/"
                  className="text-gray-400 transition-all duration-200 hover:translate-x-1 hover:text-[#D4AF37]"
                >
                  หน้าแรก
                </Link>
              </li>

              <li>
                <Link
                  href="/products"
                  className="text-gray-400 transition-all duration-200 hover:translate-x-1 hover:text-[#D4AF37]"
                >
                  สินค้าทั้งหมด
                </Link>
              </li>

              <li>
                <Link
                  href="/promotion"
                  className="text-gray-400 transition-all duration-200 hover:translate-x-1 hover:text-[#D4AF37]"
                >
                  โปรโมชั่น
                </Link>
              </li>

              <li>
                <Link
                  href="/review"
                  className="text-gray-400 transition-all duration-200 hover:translate-x-1 hover:text-[#D4AF37]"
                >
                  บทความ / รีวิว
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="text-gray-400 transition-all duration-200 hover:translate-x-1 hover:text-[#D4AF37]"
                >
                  เกี่ยวกับเรา
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 transition-all duration-200 hover:translate-x-1 hover:text-[#D4AF37]"
                >
                  ติดต่อเรา
                </Link>
              </li>

            </ul>
          </div>

          {/* CONTACT */}
          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              ติดต่อเรา
            </h3>

            <ul className="space-y-4 text-sm">

              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37]/10">
                  📍
                </span>

                <span className="leading-relaxed text-gray-400">
                  9 ถ.เวียงแก้ว ต.ศรีภูมิ
                  <br />
                  อ.เมืองเชียงใหม่ จ.เชียงใหม่ 50200
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]/10">
                  📞
                </span>

                <span className="text-gray-400">
                  02-123-4567
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]/10">
                  ✉️
                </span>

                <span className="text-gray-400">
                  support@nextshop.com
                </span>
              </li>

              <li className="text-xs text-gray-500">
                จันทร์ - ศุกร์ 09:00 - 18:00 น.
              </li>

            </ul>

            {/* SOCIAL */}
            <div className="mt-6">

              <p className="mb-3 text-sm font-semibold text-white">
                ติดตามเรา
              </p>

              <div className="flex gap-3">

                {["FB", "TW", "IG"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    aria-label={social}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/20 bg-[#0d0d0d] text-xs font-bold text-[#D4AF37] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-black"
                  >
                    {social}
                  </a>
                ))}

              </div>

            </div>

          </div>

        </div>

        {/* DARK MODE */}
        <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#0d0d0d] px-5 py-3">

          <span className="text-sm font-medium text-gray-300">
            🌙 โหมดการแสดงผล
          </span>

          <DarkModeToggle />

        </div>

        {/* DIVIDER */}
        <div className="mt-10 border-t border-[#D4AF37]/20 pt-7">

          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} F SHOP. All rights reserved.
            </p>

            <div className="flex gap-5 text-sm">

              <Link
                href="/privacy"
                className="text-gray-500 transition-colors hover:text-[#D4AF37]"
              >
                นโยบายความเป็นส่วนตัว
              </Link>

              <Link
                href="/terms"
                className="text-gray-500 transition-colors hover:text-[#D4AF37]"
              >
                เงื่อนไขการใช้งาน
              </Link>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}