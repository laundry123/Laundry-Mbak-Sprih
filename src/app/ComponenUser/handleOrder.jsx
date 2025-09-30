'use client'
import { createClient } from "@/utils/supabase/client"

export const handlePesan = async (paketId, router) => {
    const supabase = createClient();

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if ( userError || !userData?.user) {
        console.error("User belum login");
        return;
    }
    await supabase .from("Order").delete().eq("user_id", userData.user.id);

    const { error: OrderError } = await supabase .from("Order").insert({
        user_id: userData.user.id,
        paket_id: paketId,
    });

    if (OrderError) {
        console.error("Gagal menambahkan ke order:", OrderError.message)
    } else {
        console.log("Berhasil order.");
        router.push("/pemesanan")
    }
}