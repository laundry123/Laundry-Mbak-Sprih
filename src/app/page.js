'use client';

import { useRouter } from "next/navigation";
import NavbarHome from "./ComponenUser/NavbarHome";

export default function Homepage() {
  const router = useRouter();

  return (
    <div className="w-full bg-gray-100">
      <NavbarHome />

      {/* Hero Section */}
      <div
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dds2w4rr8/image/upload/v1748426127/download_zmogwe.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold mb-4">
            Layanan Laundry Terpercaya
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-6">
            Cepat, Bersih, dan Terjangkau
          </p>
          <button
            onClick={() => router.push("/login")}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-sm sm:text-base"
          >
            Pesan Sekarang
          </button>
        </div>
      </div>

      {/* Tentang Kami */}
      <section id="about" className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="https://res.cloudinary.com/dsxte6o6s/image/upload/v1735999984/laundry1_gyw7zg.jpg"
            alt="Tentang Kami"
            className="rounded-lg shadow-lg w-full object-cover"
          />
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Tentang Kami</h2>
            <p className="text-gray-700 mb-4">
              Kami adalah penyedia layanan laundry profesional yang mengutamakan
              kualitas, kebersihan, dan kepuasan pelanggan.
            </p>
            <p className="text-gray-700">
              Dengan teknologi modern dan bahan ramah lingkungan, kami ingin
              memberikan pengalaman terbaik dengan layanan cepat dan terjangkau.
            </p>
          </div>
        </div>
      </section>

      {/* Paket Laundry */}
      <section id="services" className="py-12 px-4 sm:px-6 bg-white">
        <h3 className="text-2xl sm:text-3xl font-bold text-center mt-1">Paket Laundry</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-6 sm:mt-8">
          {/* Cuci Kering */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://res.cloudinary.com/dsxte6o6s/image/upload/v1736224022/Can-You-Put-Mesh-Laundry-Bags-in-the-Dryer-768x512_xypt4x.jpg"
              alt="Cuci Kering"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-base sm:text-lg font-semibold">
                Cuci Kering - Rp 8.000/kg
              </h3>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Layanan cuci kering untuk pakaian Anda dengan proses cepat dan higienis.
              </p>
              <button
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm sm:text-base"
                onClick={() => router.push("/login")}
              >
                Pesan Sekarang
              </button>
            </div>
          </div>

          {/* Setrika Aja */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://res.cloudinary.com/dsxte6o6s/image/upload/v1736063561/195741983_m_normal_none-1200x780_tkvrh5.jpg"
              alt="Setrika Aja"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-base sm:text-lg font-semibold">
                Setrika Aja - Rp 5.000/kg
              </h3>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Layanan setrika saja untuk memastikan pakaian Anda tetap rapi dan wangi.
              </p>
              <button
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm sm:text-base"
                onClick={() => router.push("/login")}
              >
                Pesan Sekarang
              </button>
            </div>
          </div>

          {/* Cuci Setrika */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://res.cloudinary.com/dsxte6o6s/image/upload/v1736224022/Can-You-Put-Mesh-Laundry-Bags-in-the-Dryer-768x512_xypt4x.jpg"
              alt="Cuci Setrika"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-base sm:text-lg font-semibold">
                Cuci Setrika - Rp 7.000/kg
              </h3>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Pilihan layanan mencuci dan setrika untuk pakaian sehari-hari Anda.
              </p>
              <button
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm sm:text-base"
                onClick={() => router.push("/login")}
              >
                Pesan Sekarang
              </button>
            </div>
          </div>

          {/* Paket Express */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://res.cloudinary.com/dsxte6o6s/image/upload/v1736063560/mesin-lipat-dan-setrika-otomatis_ygjigf.jpg"
              alt="Paket Express"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-base sm:text-lg font-semibold">
                Paket Express - Rp 12.000/kg
              </h3>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Layanan laundry express untuk Anda yang membutuhkan hasil cepat dan berkualitas.
              </p>
              <button
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm sm:text-base"
                onClick={() => router.push("/login")}
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lokasi */}
      <section id="location" className="w-full">
        <div className="bg-white py-10 px-4 sm:px-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-4">Lokasi Kami</h3>
          <p className="text-center font-medium text-gray-900 mb-4 text-sm sm:text-base">
            Kunjungi tempat laundry kami langsung di lokasi berikut:
          </p>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15789.83904643039!2d114.20248699999999!3d-8.356350299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd15551457a4f7d%3A0xd34e1b1f17936969!2sLaundry%20dan%20Cuci%20Motor%20Karpet%20Rimpis!5e0!3m2!1sid!2sid!4v1751096164316!5m2!1sid!2sid"
          width="100%"
          height="100%"
          className="w-full h-[500px] sm:h-screen border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      {/* Footer */}
      <footer className="bg-blue-400 text-gray-900 py-6">
        <div className="container mx-auto text-center px-4">
          <p className="text-xs sm:text-sm">
            © {new Date().getFullYear()} Laundry Service. All rights reserved.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row justify-center items-center sm:space-x-4 space-y-2 sm:space-y-0">
            <a
              href="https://wa.me/62895367749028?text=Halo%20saya%20ingin%20menanyakan%20layanan%20laundry"
              className="text-gray-900 hover:text-white transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/ade.irhaamm"
              className="text-gray-900 hover:text-white transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
