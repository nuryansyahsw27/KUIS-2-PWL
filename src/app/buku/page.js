"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import API from "../../services/api";

export default function Buku() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await API.get("/buku");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const hapus = async (id) => {
    if (!confirm("Yakin ingin menghapus buku?")) return;

    try {
      await API.delete(`/buku/${id}`);
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-4xl font-bold text-slate-700">
          📚 Data Buku
        </h1>

        <Link
          href="/buku/tambah"
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-lg shadow"
        >
          + Tambah Buku
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

        <table className="w-full">

          <thead className="bg-sky-500 text-white">

            <tr>

              <th className="p-4">No</th>
              <th className="p-4">Judul</th>
              <th className="p-4">Author</th>
              <th className="p-4">Tahun</th>
              <th className="p-4">Stok</th>
              <th className="p-4">Aksi</th>

            </tr>

          </thead>

          <tbody>

            {data.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center p-6"
                >
                  Belum ada data buku.
                </td>

              </tr>

            ) : (

              data.map((item, index) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4 text-center">
                    {index + 1}
                  </td>

                  <td className="p-4">
                    {item.judul}
                  </td>

                  <td className="p-4">
                    {item.author}
                  </td>

                  <td className="p-4 text-center">
                    {item.tahun_terbit}
                  </td>

                  <td className="p-4 text-center">

                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">

                      {item.stok}

                    </span>

                  </td>

                  <td className="p-4 text-center">

                    <Link
                      href={`/buku/edit/${item._id}`}
                      className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded mr-2"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => hapus(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}