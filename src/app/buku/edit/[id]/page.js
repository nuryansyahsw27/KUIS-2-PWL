"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "../../../../services/api";

export default function EditBuku() {
  const { id } = useParams();
  const router = useRouter();

  const [judul, setJudul] = useState("");
  const [author, setAuthor] = useState("");
  const [tahun, setTahun] = useState("");
  const [stok, setStok] = useState("");

  useEffect(() => {
    if (id) {
      getData();
    }
  }, [id]);

  const getData = async () => {
    try {
      const res = await API.get(`/buku/${id}`);

      setJudul(res.data.judul);
      setAuthor(res.data.author);
      setTahun(res.data.tahun_terbit);
      setStok(res.data.stok);
    } catch (err) {
      console.log(err);
    }
  };

  const updateBuku = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/buku/${id}`, {
        judul,
        author,
        tahun_terbit: tahun,
        stok,
      });

      alert("Data berhasil diupdate!");

      router.push("/buku");
    } catch (err) {
      console.log(err);
      alert("Gagal update data");
    }
  };

  return (
    <div className="max-w-xl mx-auto">

      <h1 className="text-3xl font-bold mb-5">
        Edit Buku
      </h1>

      <form onSubmit={updateBuku}>

        <input
          type="text"
          className="border w-full p-2 mb-3 rounded"
          placeholder="Judul"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
        />

        <input
          type="text"
          className="border w-full p-2 mb-3 rounded"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="number"
          className="border w-full p-2 mb-3 rounded"
          placeholder="Tahun"
          value={tahun}
          onChange={(e) => setTahun(e.target.value)}
        />

        <input
          type="number"
          className="border w-full p-2 mb-3 rounded"
          placeholder="Stok"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
        />

        <button
          type="submit"
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Update Buku
        </button>

      </form>
    </div>
  );
}