import Link from "next/link";
import {
  ArrowRight,
  Mail,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Herosection() {
  return (
    <section className="relative min-h-[720px] overflow-hidden bg-[#050505] text-white">

      {/* ================================================= */}
      {/* BACKGROUND */}
      {/* ================================================= */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.12),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(212,175,55,0.08),transparent_30%)]" />

      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      {/* Decorative Lines */}
      <div className="absolute left-0 top-1/4 h-px w-32 bg-gradient-to-r from-transparent to-[#D4AF37]/40" />

      <div className="absolute bottom-1/4 right-0 h-px w-40 bg-gradient-to-l from-transparent to-[#D4AF37]/40" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* ================================================= */}
      {/* MAIN */}
      {/* ================================================= */}

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

          {/* ================================================= */}
          {/* LEFT */}
          {/* ================================================= */}

          <div className="relative z-10 text-center lg:text-left">

            {/* Badge */}

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-[#D4AF37] backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              PREMIUM TECHNOLOGY
            </div>

            {/* Heading */}

            <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">

              <span className="block text-white">
                เทคโนโลยี
              </span>

              <span className="mt-2 block bg-gradient-to-r from-[#B8860B] via-[#F5D76E] to-[#D4AF37] bg-clip-text text-transparent">
                ที่สร้างความแตกต่าง
              </span>

            </h1>

            {/* Description */}

            <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0">
              เราพัฒนาเว็บไซต์ แอปพลิเคชัน และระบบดิจิทัล
              ด้วยเทคโนโลยีสมัยใหม่ เพื่อเปลี่ยนไอเดียของคุณ
              ให้กลายเป็นผลงานที่ใช้งานได้จริง
            </p>

            {/* Buttons */}

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#D4AF37] px-7 py-3.5 font-bold text-black shadow-xl shadow-[#D4AF37]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0CF55] hover:shadow-[#D4AF37]/25"
              >
                ดูสินค้าของเรา

                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-xl border border-[#D4AF37]/40 bg-white/[0.02] px-7 py-3.5 font-semibold text-gray-200 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
              >
                <Mail className="h-5 w-5 text-[#D4AF37]" />

                ติดต่อเรา
              </Link>

            </div>

            {/* ================================================= */}
            {/* STATS */}
            {/* ================================================= */}

            <div className="mt-14 grid grid-cols-3 border-y border-white/10 py-6">

              <div className="border-r border-white/10 px-3 text-center lg:text-left">
                <div className="mb-1 flex items-center justify-center gap-2 lg:justify-start">
                  <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-2xl font-black text-white">
                    99%
                  </span>
                </div>

                <p className="text-[11px] uppercase tracking-wider text-gray-500">
                  Customer Satisfaction
                </p>
              </div>

              <div className="border-r border-white/10 px-3 text-center lg:text-left">
                <div className="mb-1 flex items-center justify-center gap-2 lg:justify-start">
                  <Zap className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-2xl font-black text-white">
                    100+
                  </span>
                </div>

                <p className="text-[11px] uppercase tracking-wider text-gray-500">
                  Projects
                </p>
              </div>

              <div className="px-3 text-center lg:text-left">
                <div className="mb-1 flex items-center justify-center gap-2 lg:justify-start">
                  <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-2xl font-black text-white">
                    24/7
                  </span>
                </div>

                <p className="text-[11px] uppercase tracking-wider text-gray-500">
                  Support
                </p>
              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* RIGHT VISUAL */}
          {/* ================================================= */}

          <div className="relative mx-auto flex w-full max-w-xl justify-center">

            {/* Outer Glow */}

            <div className="absolute inset-0 rounded-[2.5rem] bg-[#D4AF37]/10 blur-3xl" />

            {/* Decorative Circle */}

            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#D4AF37]/20" />

            <div className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full border border-[#D4AF37]/10" />

            {/* Main Frame */}

            <div className="relative w-full rounded-[2rem] border border-[#D4AF37]/30 bg-[#0b0b0b] p-3 shadow-2xl shadow-black">

              {/* Gold Top Line */}

              <div className="absolute left-10 right-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

              <div className="relative overflow-hidden rounded-[1.5rem]">

                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85"
                  alt="Technology"
                  className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Image Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Floating Label */}

                <div className="absolute bottom-6 left-6 right-6">

                  <div className="rounded-2xl border border-white/10 bg-black/70 p-5 backdrop-blur-xl">

                    <div className="mb-2 flex items-center gap-2">

                      <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-lg shadow-[#D4AF37]" />

                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                        Innovation
                      </span>

                    </div>

                    <h3 className="text-xl font-bold text-white">
                      Future starts here.
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      Technology • Design • Experience
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Small Gold Badge */}

            <div className="absolute -bottom-5 -right-5 hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0b0b0b] px-5 py-4 shadow-xl sm:block">

              <p className="text-[10px] uppercase tracking-widest text-gray-500">
                F SHOP
              </p>

              <p className="mt-1 text-lg font-black text-[#D4AF37]">
                EST. 2026
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Gold Accent */}

      <div className="absolute bottom-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

    </section>
  );
}