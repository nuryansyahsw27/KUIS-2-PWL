"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "../../../services/api";

export default function TambahPeminjaman() {
  const router = useRouter();

  const [buku, setBuku] = useState([]);

  const [form, setForm] = useState({
    id_buku: "",
    nama_peminjam: "",
    tanggal_pinjam: "",
  });

  useEffect(() => {
    fetchBuku();
  }, []);

  const fetchBuku = async () => {
    try {
      const res = await API.get("/buku");
      setBuku(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.id_buku ||
      !form.nama_peminjam ||
      !form.tanggal_pinjam
    ) {
      alert("Semua data wajib diisi!");
      return;
    }

    try {
      await API.post("/peminjaman", form);

      alert("Peminjaman berhasil!");

      router.push("/peminjaman");
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Terjadi kesalahan.");
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto">

      <div className="bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold mb-6">

          Tambah Peminjaman

        </h1>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">

            <label className="block mb-2">

              Buku

            </label>

            <select
              name="id_buku"
              value={form.id_buku}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            >
              <option value="">
                Pilih Buku
              </option>

              {buku
                .filter((item) => item.stok > 0)
                .map((item) => (
                  <option
                    key={item._id}
                    value={item._id}
                  >
                    {item.judul} (Stok: {item.stok})
                  </option>
                ))}
            </select>

          </div>

          <div className="mb-4">

            <label className="block mb-2">

              Nama Peminjam

            </label>

            <input
              type="text"
              name="nama_peminjam"
              value={form.nama_peminjam}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

          </div>

          <div className="mb-6">

            <label className="block mb-2">

              Tanggal Pinjam

            </label>

            <input
              type="date"
              name="tanggal_pinjam"
              value={form.tanggal_pinjam}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

          </div>

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded"
            >
              Simpan
            </button>

            <button
              type="button"
              onClick={() => router.push("/peminjaman")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded"
            >
              Kembali
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}