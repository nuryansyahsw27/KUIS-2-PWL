"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../../services/api";

export default function TambahBuku() {
  const router = useRouter();

  const [form, setForm] = useState({
    judul: "",
    author: "",
    tahun_terbit: "",
    stok: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.judul ||
      !form.author ||
      !form.tahun_terbit ||
      !form.stok
    ) {
      alert("Semua data wajib diisi!");
      return;
    }

    try {
      await API.post("/buku", form);

      alert("Data buku berhasil ditambahkan!");

      router.push("/buku");
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Gagal menambahkan data.");
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto">

      <div className="bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-slate-700 mb-6">
          📚 Tambah Buku
        </h1>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">

            <label className="block mb-2 font-semibold">
              Judul Buku
            </label>

            <input
              type="text"
              name="judul"
              value={form.judul}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="Masukkan judul buku"
            />

          </div>

          <div className="mb-4">

            <label className="block mb-2 font-semibold">
              Author
            </label>

            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="Masukkan nama author"
            />

          </div>

          <div className="mb-4">

            <label className="block mb-2 font-semibold">
              Tahun Terbit
            </label>

            <input
              type="number"
              name="tahun_terbit"
              value={form.tahun_terbit}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="2025"
            />

          </div>

          <div className="mb-6">

            <label className="block mb-2 font-semibold">
              Stok Buku
            </label>

            <input
              type="number"
              name="stok"
              value={form.stok}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="10"
            />

          </div>

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
            >
              Simpan
            </button>

            <button
              type="button"
              onClick={() => router.push("/buku")}
              className="bg-slate-500 hover:bg-slate-600 text-white px-6 py-3 rounded-lg"
            >
              Kembali
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}