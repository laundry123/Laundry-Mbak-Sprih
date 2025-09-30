import Paketlaundri from "../ComponenUser/CardPaketLaundri";
import NavbarLogin from "../ComponenUser/NavbarLogin";
import { createClient } from "../../utils/supabase/server";
import { redirect } from "next/navigation";

export const revalidate = 0;

export default async function LaundryHome() {
  const supabase = await createClient();

  const { data, error : authError } = await supabase.auth.getUser();
  console.log(data);

  if (authError || !data?.user) {
    redirect('/login');
  }

  const { data: paketLaundri, error } = await supabase
    .from("paketLaundri")
    .select()
    .order("id", { ascending: true });
  console.log(paketLaundri)

  if (error) {
    console.log(error.message)
  }

  return (
   <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <NavbarLogin />
      <main className="flex-grow p-9">
        <h2 className="text-4xl font-bold text-center mt-20 mb-10">Paket Laundry</h2>
        <div className="w-full flex flex-wrap justify-center gap-4">
          {paketLaundri && paketLaundri.map((pkt, idx) => (
            <Paketlaundri
              key={idx}
              nama={pkt.nama}
              deskripsi={pkt.deskripsi}
              harga={pkt.harga}
              gambar={pkt.gambar}
              id={pkt.id}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-300 text-white py-6">
        <div className="container mx-auto text-center text-black">
          <p className="text-sm">
            {new Date().toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })} Laundry Service. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center space-x-4">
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