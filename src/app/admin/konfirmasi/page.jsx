'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function AdminTransaksi() {
  const [orders, setOrders] = useState([]);
  const [editedOrders, setEditedOrders] = useState({});
  const supabase = createClient();

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('pemesanan')
      .select(`
        *,
        paket:paket_id (
          id,
          nama,
          harga
        )
      `)
      .order('id', { ascending: false });

    if (!error) setOrders(data || []);
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleFieldChange = (id, field, value) => {
    setEditedOrders((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  const handleUpdateStatus = async (id, status, tanggalSelesai) => {
    const edited = editedOrders[id] || {};
    const order = orders.find((o) => o.id === id);
    const updates = { status };

    if (tanggalSelesai) {
      updates.tanggalSelesai = tanggalSelesai;
    }

    // Tangani berat dan hitung total harga
    if (edited.beratKg !== undefined && order?.paket?.harga) {
      updates.berat_kg = edited.beratKg;
      updates.total_harga = edited.beratKg * order.paket.harga;
    }

    const { error } = await supabase.from('pemesanan').update(updates).eq('id', id);
    if (!error) {
      fetchOrders();
      alert('Update berhasil!');
      const updated = { ...editedOrders };
      delete updated[id];
      setEditedOrders(updated);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Admin - Daftar Pemesanan Laundry
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.length === 0 ? (
            <div className="col-span-3 text-center text-gray-500">
              Tidak ada pesanan ditemukan.
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white shadow-lg rounded-lg p-6 flex flex-col border"
              >
                <h3 className="text-xl font-semibold text-blue-600 mb-2">
                  {order.nama}
                </h3>
                <p><strong>Nomor Telepon:</strong> {order.nomorTlp}</p>
                <p><strong>Alamat:</strong> {order.alamat}</p>
                <p><strong>Paket:</strong> {order.paket?.nama}</p>
                <p><strong>Harga per kg:</strong> Rp {order.paket?.harga?.toLocaleString()}</p>
                <p><strong>Berat:</strong> {order.berat_kg ? `${order.berat_kg} kg` : 'Belum diisi'}</p>
                <p><strong>Total:</strong> Rp {order.total_harga?.toLocaleString() || 0}</p>
                <p><strong>Tanggal Laundry:</strong> {order.tanggalLaundry || 'Belum dipilih'}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Tanggal Selesai:</strong> {order.tanggalSelesai || '-'}</p>

                {order.status !== 'Selesai' && (
                  <>
                    <div className="mt-4">
                      <label className="block text-sm font-semibold text-gray-900 mb-1">Status:</label>
                      <select
                        value={editedOrders[order.id]?.status || order.status}
                        onChange={(e) => handleFieldChange(order.id, 'status', e.target.value)}
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="Menunggu konfirmasi admin">Menunggu konfirmasi admin</option>
                        <option value="Menunggu pembayaran">Menunggu pembayaran</option>
                        <option value="Diproses">Diproses</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                    </div>

                    <div className="mt-2">
                      <label className="block text-sm font-semibold text-gray-900 mb-1">Tanggal Selesai:</label>
                      <input
                        type="date"
                        value={editedOrders[order.id]?.tanggalSelesai || ''}
                        onChange={(e) => handleFieldChange(order.id, 'tanggalSelesai', e.target.value)}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>

                    <div className="mt-2">
                      <label className="block text-sm font-semibold text-gray-900 mb-1">Berat (kg):</label>
                      <input
                        type="number"
                        step="0.1"
                        value={editedOrders[order.id]?.beratKg ?? order.berat_kg ?? ''}
                        onChange={(e) => handleFieldChange(order.id, 'beratKg', parseFloat(e.target.value))}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>

                    <button
                      onClick={() =>
                        handleUpdateStatus(
                          order.id,
                          editedOrders[order.id]?.status || order.status,
                          editedOrders[order.id]?.tanggalSelesai || ''
                        )
                      }
                      className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                      Update Status
                    </button>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
