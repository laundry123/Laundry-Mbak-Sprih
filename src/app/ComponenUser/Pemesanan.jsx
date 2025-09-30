'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

export default function Pemesanan({ orderData: initialOrderData }) {
  const [orderData, setOrderData] = useState(initialOrderData);
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [nomorTlp, setNomorTlp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tanggalLaundry, setTanggalLaundry] = useState(""); // ⬅️ Tambahan
  const [metodePembayaran, setMetodePembayaran] = useState("");
  const supabase = createClient();

  const totalHarga = orderData.reduce((acc, item) => acc + item.paketLaundri.harga, 0);

  const handleBayar = async () => {
    if (!nama || !nomorTlp || !alamat || !metodePembayaran || !tanggalLaundry) {
      alert("Silahkan lengkapi semua form termasuk tanggal.");
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    for (const item of orderData) {
      const { error: pemesananError } = await supabase.from("pemesanan").insert({
        user_id: user.id,
        total_harga: item.paketLaundri.harga,
        nama,
        nomorTlp,
        alamat,
        tanggalLaundry, // ⬅️ Tambahan field insert
        paket_id: item.paketLaundri.id,
        metodePembayaran,
        status:
          metodePembayaran === "COD"
            ? "Menunggu konfirmasi admin"
            : "Menunggu pembayaran",
      });

      if (pemesananError) {
        console.error("Error saat insert pemesanan:", pemesananError.message);
        return;
      }
    }

    await supabase.from("paketLaundri").delete().eq("user_id", orderData[0].user_id);

    alert("Pesanan berhasil diproses!");
    router.push("/home_user");
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-800 text-center">
        Konfirmasi Pesanan
      </h1>

      <div className="grid grid-cols-1 gap-4">
        {orderData.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-blue-100 rounded-lg shadow-md border border-gray-200"
          >
            <img
              src={item.paketLaundri.gambar}
              alt={item.paketLaundri.nama}
              className="w-32 h-32 object-cover rounded-md mb-2 mx-auto"
            />
            <h2 className="text-lg font-semibold text-blue-700 text-center">
              {item.paketLaundri.nama}
            </h2>
            <p className="text-blue-600 text-center">
              Harga: Rp {item.paketLaundri.harga}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg shadow-md border border-gray-200">
        <h3 className="text-xl font-semibold text-blue-800 text-center">
          Total Harga: Rp {totalHarga}
        </h3>

        <input
          type="text"
          placeholder="Masukkan Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className="w-full p-2 rounded-md mt-4 border-gray-300 focus:ring focus:ring-gray-200"
        />

        <input
          type="number"
          placeholder="Masukkan Nomor Telepon"
          value={nomorTlp}
          onChange={(e) => setNomorTlp(e.target.value)}
          className="w-full p-2 rounded-md mt-4 border-gray-300 focus:ring focus:ring-gray-200"
        />

        <input
          type="text"
          placeholder="Masukkan Alamat"
          value={alamat}
          onChange={(e) => setAlamat(e.target.value)}
          className="w-full p-2 rounded-md mt-4 border-gray-300 focus:ring focus:ring-gray-200"
        />

        {/* ⬇️ Input Tanggal Laundry */}
        <input
          type="date"
          value={tanggalLaundry}
          onChange={(e) => setTanggalLaundry(e.target.value)}
          className="w-full p-2 rounded-md mt-4 border-gray-300 focus:ring focus:ring-gray-200"
        />

        <select
          value={metodePembayaran}
          onChange={(e) => setMetodePembayaran(e.target.value)}
          className="w-full p-2 rounded-md mt-4 border-gray-300 focus:ring focus:ring-gray-200"
        >
          <option value="">Pilih Metode Pembayaran</option>
          <option value="COD">COD</option>
          <option value="Transfer">Transfer</option>
        </select>

        {metodePembayaran === "Transfer" && (
          <p className="mt-4 text-blue-700 text-center">
            Silakan transfer ke rekening <strong>BRI 0987655678</strong> atas nama Admin terlebih dahulu.
          </p>
        )}

        <button
          onClick={handleBayar}
          className="w-full py-3 mt-6 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Bayar Sekarang
        </button>
      </div>
    </div>
  );
}
