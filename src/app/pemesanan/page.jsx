import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Pemesanan from "../ComponenUser/Pemesanan";

export const revalidate = 0;

export default async function PemesananPage() {
  const supabase = await createClient();

  // Cek autentikasi pengguna
  const { data: userData, error: authError } = await supabase.auth.getUser();
  if (authError || !userData?.user) {
    redirect("/login");
  }

  const user = userData.user;

  try {
    // Fetch data order dari database
    const { data: orderData, error: orderError } = await supabase
      .from("Order")
      .select(
        `
        id,
        paketLaundri:paket_id(
          id,
          nama,
          deskripsi,
          harga,
          gambar
        )
        `
      )
      .eq("user_id", user.id);

    if (orderError) {
      console.error("Error fetching order:", orderError.message);
      return <p className="text-red-500 text-center">Gagal mengambil data pesanan.</p>;
    }

    return <Pemesanan orderData={orderData || []} />;
  } catch (error) {
    console.error("Unexpected error:", error);
    return <p className="text-red-500 text-center">Terjadi kesalahan saat mengambil data.</p>;
  }
}
