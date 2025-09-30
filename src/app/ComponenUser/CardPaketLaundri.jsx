'use client';

import { CldImage } from "next-cloudinary";
import { useRouter } from "next/navigation";
import { handlePesan } from "../ComponenUser/handleOrder";

export default function Paketlaundri(props) {
  const router = useRouter();
  const { id, nama, deskripsi, harga, gambar } = props;

  const handlePesanClick = () => {
    handlePesan(id, router);
  };

  return (
    <div className="max-w-xs mx-auto bg-white rounded-lg shadow-lg overflow-hidden group transition-all duration-300">
      <div>
        <CldImage
          className="rounded-t-lg object-cover w-full h-56 transition-transform duration-300 group-hover:scale-105"
          src={gambar}
          width="250"
          height="150"
          alt={id}
        />

        <div className="p-4">
          <h1 className="text-lg font-bold text-gray-800 group-hover:text-indigo-600">
            {nama}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {deskripsi}
          </p>
          <p className="text-sm text-gray-700 font-semibold mt-2">
            Rp. {harga} /kg
          </p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <button
          className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-blue-400 transition-colors text-sm font-semibold"
          onClick={handlePesanClick}
        >
          Pesan Sekarang
        </button>
      </div>
    </div>
  );
}
