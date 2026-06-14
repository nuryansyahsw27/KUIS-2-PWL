"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import API from "../../services/api";

export default function Peminjaman() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await API.get("/peminjaman");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleReturn = async (id) => {
    if (!confirm("Kembalikan buku ini?")) return;

    try {
      await API.put(`/peminjaman/${id}`, {
        is_return: true,
      });

      loadData();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus data peminjaman?")) return;

    try {
      await API.delete(`/peminjaman/${id}`);
      loadData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-4xl font-bold text-slate-700">
          📖 Data Peminjaman
        </h1>

        <Link
          href="/peminjaman/tambah"
          className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-lg shadow"
        >
          + Tambah
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-indigo-500 text-white">

            <tr>

              <th>No</th>
              <th>Nama</th>
              <th>Buku</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Aksi</th>

            </tr>

          </thead>

          <tbody>

            {data.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center p-6"
                >
                  Belum ada data peminjaman.
                </td>

              </tr>

            ) : (

              data.map((item, index) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-slate-50"
                >

                  <td>{index + 1}</td>

                  <td>{item.nama_peminjam}</td>

                  <td>{item.id_buku?.judul}</td>

                  <td>
                    {new Date(
                      item.tanggal_pinjam
                    ).toLocaleDateString("id-ID")}
                  </td>

                  <td>

                    {item.is_return ? (

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                        Sudah Kembali

                      </span>

                    ) : (

                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">

                        Dipinjam

                      </span>

                    )}

                  </td>

                  <td>

                    {!item.is_return && (

                      <button
                        onClick={() =>
                          handleReturn(item._id)
                        }
                        className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-2 rounded mr-2"
                      >
                        Return
                      </button>

                    )}

                    <button
                      onClick={() =>
                        handleDelete(item._id)
                      }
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