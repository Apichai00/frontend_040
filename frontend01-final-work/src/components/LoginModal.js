"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LOGIN_ENDPOINTS,
  apiMessage,
  extractToken,
  extractUser,
  saveToken,
  saveUser,
} from "../lib/auth";
import Swal from "sweetalert2";

export default function LoginModal({ isOpen, onClose }) {
  const [username, setUsername] = useState("fang");
  const [password, setPassword] = useState("12345678");
  const [rememberMe, setRememberMe] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setUsername("");
      setPassword("");
      setShowSuccess(false);
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      await Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูลให้ครบ",
        confirmButtonColor: "#D4AF37",
        background: "#0b0b0b",
        color: "#fff",
      });
      return;
    }

    setLoading(true);

    try {
      // บัญชีทดสอบ ไม่ต้องใช้ API
      if (username.trim() === "fang" && password === "12345678") {
        saveToken("local-demo-token-fang");

        saveUser({
          username: "fang",
          firstname: "Fang",
          lastname: "",
          name: "Fang",
        });

        setShowSuccess(true);

        setTimeout(() => {
          setShowSuccess(false);
          onClose();
          window.location.href = "/User";
        }, 1200);

        return;
      }

      // Login ผ่าน API สำหรับบัญชีอื่น
      for (const url of LOGIN_ENDPOINTS) {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        });

        const contentType = response.headers.get("content-type") || "";

        const data = contentType.includes("application/json")
          ? await response.json().catch(() => ({}))
          : {
              message: await response.text().catch(() => ""),
            };

        if (response.ok) {
          const token = extractToken(data);

          if (!token) {
            throw new Error("ไม่พบ Token จากเซิร์ฟเวอร์");
          }

          saveToken(token);
          saveUser(extractUser(data, username.trim()));

          setShowSuccess(true);

          setTimeout(() => {
            setShowSuccess(false);
            onClose();
            window.location.href = "/User";
          }, 1200);

          return;
        }

        if (response.status === 404 || response.status === 405) {
          continue;
        }

        throw new Error(
          apiMessage(data, `HTTP ${response.status}`)
        );
      }

      throw new Error("ไม่พบ Login API ที่ใช้งานได้");

    } catch (error) {
      console.error("LOGIN MODAL ERROR:", error);

      await Swal.fire({
        icon: "error",
        title: "เข้าสู่ระบบไม่สำเร็จ",
        text:
          error?.message ||
          "ไม่สามารถเข้าสู่ระบบได้",
        confirmButtonColor: "#D4AF37",
        background: "#0b0b0b",
        color: "#fff",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* LOGIN MODAL */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl">

        {/* Ambient Glow */}
        <div className="pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[140px]" />

        <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-[#080808] shadow-2xl shadow-black">

          {/* Gold Top Line */}
          <div className="absolute left-16 right-16 top-0 z-30 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-gray-400 backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-black"
          >
            ✕
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* ========================================= */}
            {/* LEFT PREMIUM PANEL */}
            {/* ========================================= */}

            <div className="relative hidden overflow-hidden bg-[#050505] p-10 text-white md:flex md:flex-col md:justify-between">

              {/* Grid Background */}
              <div className="absolute inset-0 opacity-30 bg-[linear-gradient(rgba(212,175,55,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.08)_1px,transparent_1px)] bg-[size:45px_45px]" />

              {/* Glow */}
              <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

              <div className="relative z-10">

                {/* Logo */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37] text-2xl font-black text-black shadow-xl shadow-[#D4AF37]/10">
                  F
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
                  F SHOP
                </p>

                <h2 className="mt-5 text-4xl font-black leading-tight">
                  ยินดีต้อนรับ
                  <span className="block bg-gradient-to-r from-[#D4AF37] to-[#F5D76E] bg-clip-text text-transparent">
                    กลับมาอีกครั้ง
                  </span>
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                  เข้าสู่ระบบเพื่อสัมผัสประสบการณ์การช้อปปิ้ง
                  ที่เรียบง่าย รวดเร็ว และพรีเมียม
                </p>

              </div>

              {/* Features */}
              <div className="relative z-10 mt-10 space-y-3">

                {[
                  ["🛡️", "ปลอดภัย", "ข้อมูลของคุณได้รับการดูแล"],
                  ["✦", "Premium Experience", "ประสบการณ์ใช้งานที่ทันสมัย"],
                  ["⚡", "รวดเร็ว", "เข้าถึงสินค้าและบริการได้ง่าย"],
                ].map(([icon, title, desc]) => (
                  <div
                    key={title}
                    className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-xl">
                      {icon}
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        {title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}

              </div>

              <p className="relative z-10 mt-8 text-xs uppercase tracking-[0.25em] text-gray-600">
                QUALITY • STYLE • TECHNOLOGY
              </p>

            </div>

            {/* ========================================= */}
            {/* RIGHT LOGIN */}
            {/* ========================================= */}

            <div className="relative bg-[#0b0b0b] p-7 sm:p-10">

              {/* Mobile Logo */}
              <div className="mb-8 md:hidden">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37] text-lg font-black text-black shadow-lg">
                  F
                </div>

                <p className="mt-2 text-xs font-bold tracking-widest text-[#D4AF37]">
                  F SHOP
                </p>

              </div>

              <div className="mb-8">

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
                  MEMBER LOGIN
                </p>

                <h2 className="text-3xl font-black text-white">
                  เข้าสู่ระบบ
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  กรุณากรอกข้อมูลของคุณเพื่อเข้าสู่ระบบ
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Username */}
                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-300">
                    Username
                  </label>

                  <div className="relative">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                      👤
                    </span>

                    <input
                      type="text"
                      value={username}
                      onChange={(e) =>
                        setUsername(e.target.value)
                      }
                      placeholder="กรอก Username"
                      className="w-full rounded-xl border border-white/10 bg-[#111111] py-3.5 pl-11 pr-4 text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-[#D4AF37]/70 focus:bg-[#151515] focus:ring-4 focus:ring-[#D4AF37]/10"
                    />

                  </div>

                </div>

                {/* Password */}
                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <label className="text-sm font-semibold text-gray-300">
                      Password
                    </label>

                    <Link
                      href="/forgot-password"
                      className="text-xs font-medium text-[#D4AF37] transition hover:text-[#F5D76E]"
                    >
                      ลืมรหัสผ่าน?
                    </Link>

                  </div>

                  <div className="relative">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                      🔒
                    </span>

                    <input
                      type="password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-white/10 bg-[#111111] py-3.5 pl-11 pr-4 text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-[#D4AF37]/70 focus:bg-[#151515] focus:ring-4 focus:ring-[#D4AF37]/10"
                    />

                  </div>

                </div>

                {/* Remember */}
                <label className="flex cursor-pointer items-center gap-3">

                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                    className="h-4 w-4 rounded border-gray-700 bg-[#111] accent-[#D4AF37]"
                  />

                  <span className="text-sm text-gray-500">
                    จดจำการเข้าสู่ระบบ
                  </span>

                </label>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#D4AF37] py-3.5 font-bold text-black shadow-xl shadow-[#D4AF37]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0CF55] hover:shadow-[#D4AF37]/25 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  <span className="relative z-10">
                    {loading
                      ? "กำลังเข้าสู่ระบบ..."
                      : "เข้าสู่ระบบ"}
                  </span>

                  {!loading && (
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  )}

                </button>

              </form>

              {/* Divider */}
              <div className="my-7 flex items-center gap-4">

                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs text-gray-600">
                  หรือ
                </span>

                <div className="h-px flex-1 bg-white/10" />

              </div>

              <p className="text-center text-sm text-gray-500">

                ยังไม่มีบัญชี?

                <Link
                  href="/register"
                  onClick={onClose}
                  className="ml-1 font-semibold text-[#D4AF37] transition hover:text-[#F5D76E]"
                >
                  สมัครสมาชิก
                </Link>

              </p>

              {/* Bottom Accent */}
              <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

            </div>

          </div>

        </div>

      </div>

      {/* ========================================= */}
      {/* SUCCESS POPUP */}
      {/* ========================================= */}

      {showSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl">

          <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#0b0b0b] p-8 text-center shadow-2xl shadow-black">

            <div className="absolute left-10 right-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

            <div className="relative mx-auto flex h-20 w-20 items-center justify-center">

              <div className="absolute inset-0 animate-ping rounded-full bg-[#D4AF37]/10" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D4AF37] text-3xl font-black text-black shadow-lg shadow-[#D4AF37]/20">
                  ✓
                </div>

              </div>

            </div>

            <h2 className="mt-7 text-2xl font-black text-white">
              ยินดีต้อนรับกลับมา!
            </h2>

            <p className="mt-2 text-sm text-[#D4AF37]">
              เข้าสู่ระบบสำเร็จ
            </p>

            <p className="mt-1 text-xs text-gray-600">
              กำลังนำคุณไปยังหน้าหลัก...
            </p>

            <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-white/5">

              <div className="h-full w-full origin-left animate-[shrink_1.2s_linear] rounded-full bg-[#D4AF37]" />

            </div>

          </div>

        </div>
      )}

      <style jsx>{`
        @keyframes shrink {
          from {
            transform: scaleX(1);
          }

          to {
            transform: scaleX(0);
          }
        }
      `}</style>
    </>
  );
}