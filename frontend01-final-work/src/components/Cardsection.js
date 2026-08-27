import Image from "next/image";

export default function Cardsection() {
  const products = [
    {
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
      name: "หูฟังไร้สาย Noise Cancelling",
      description:
        "ตัดเสียงรบกวนได้ดีเยี่ยม แบตเตอรี่ใช้งานได้ยาวนาน 30 ชั่วโมง",
      price: "฿4,990",
    },
    {
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80",
      name: "กล้อง Mirrorless 4K",
      description:
        "กล้องดิจิตอลความละเอียดสูง พร้อมเลนส์คิท 15-45mm",
      price: "฿25,900",
    },
    {
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
      name: "นาฬิกาสมาร์ทวอทช์",
      description:
        "ติดตามการออกกำลังกาย วัดอัตราการเต้นของหัวใจ กันน้ำได้",
      price: "฿3,200",
    },
    {
      image:
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80",
      name: "หูฟัง Bluetooth Pro",
      description:
        "เสียงคมชัด เชื่อมต่อ Bluetooth ได้รวดเร็ว พร้อมไมโครโฟน",
      price: "฿2,490",
    },
    {
      image:
        "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=500&q=80",
      name: "กล้องดิจิตอล Compact",
      description:
        "กล้องขนาดกะทัดรัด ถ่ายภาพคมชัด พกพาสะดวก เหมาะสำหรับท่องเที่ยว",
      price: "฿8,990",
    },
    {
      image:
        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80",
      name: "Smartwatch Sport",
      description:
        "นาฬิกาสำหรับออกกำลังกาย รองรับการติดตามกิจกรรมและแจ้งเตือน",
      price: "฿2,990",
    },
    {
      image:
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&q=80",
      name: "สมาร์ทโฟน Pro Max",
      description:
        "หน้าจอคมชัด กล้องคุณภาพสูง พร้อมประสิทธิภาพสำหรับการใช้งานทุกวัน",
      price: "฿29,900",
    },
    {
      image:
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&q=80",
      name: "Laptop Pro 15",
      description:
        "โน้ตบุ๊กประสิทธิภาพสูง เหมาะสำหรับทำงาน เขียนโปรแกรม และเรียน",
      price: "฿32,900",
    },
    {
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
      name: "ลำโพง Bluetooth",
      description:
        "เสียงทรงพลัง เบสแน่น เชื่อมต่อไร้สาย พร้อมแบตเตอรี่ใช้งานยาวนาน",
      price: "฿1,990",
    },
  ];

  return (
    <section className="min-h-screen bg-[#050505] py-16 text-white transition-colors duration-300">

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-10 text-center">

          <span className="mb-3 inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#D4AF37]">
            FEATURED PRODUCTS
          </span>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            สินค้าแนะนำ
          </h2>

          <p className="mt-3 text-gray-400">
            เลือกชมสินค้าที่น่าสนใจของเรา
          </p>

          <div className="mx-auto mt-5 h-[2px] w-16 bg-[#D4AF37]" />

        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0d0d0d] shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/10"
            >

              {/* IMAGE */}
              <div className="relative h-52 w-full overflow-hidden bg-black">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute left-3 top-3 rounded-full border border-[#D4AF37]/40 bg-black/80 px-3 py-1 text-xs font-semibold text-[#D4AF37] backdrop-blur-sm">
                  แนะนำ
                </div>

              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3 className="line-clamp-1 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#D4AF37]">
                  {product.name}
                </h3>

                <p className="mt-2 min-h-[40px] line-clamp-2 text-sm leading-relaxed text-gray-500">
                  {product.description}
                </p>

                <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-xs text-gray-500">
                      ราคา
                    </p>

                    <span className="text-xl font-bold text-[#D4AF37]">
                      {product.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="rounded-xl border border-[#D4AF37] bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#f0cf55] hover:shadow-lg hover:shadow-[#D4AF37]/20 active:scale-95"
                  >
                    เพิ่มลงตะกร้า
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* VIEW ALL */}
        <div className="mt-10 text-center">

          <button
            type="button"
            className="rounded-full border border-[#D4AF37]/50 bg-transparent px-8 py-3 text-sm font-semibold text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:shadow-lg hover:shadow-[#D4AF37]/20"
          >
            ดูสินค้าทั้งหมด →
          </button>

        </div>

        {/* VIDEO REVIEW */}
        <div className="mt-20">

          {/* Video Header */}
          <div className="mb-8 text-center">

            <span className="mb-3 inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#D4AF37]">
              VIDEO REVIEW
            </span>

           

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              ทดลองใช้งานจริง พร้อมแนะนำจุดเด่นและรายละเอียดต่าง ๆ
              เพื่อช่วยให้คุณเลือกสินค้าที่เหมาะกับการใช้งานมากที่สุด
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}