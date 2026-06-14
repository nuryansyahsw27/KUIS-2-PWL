"use client";

import {useEffect,useState} from "react";

import Link from "next/link";

import API from "../services/api";

export default function Home(){

const[totalBuku,setTotalBuku]=useState(0);

const[totalStok,setTotalStok]=useState(0);

const[totalPinjam,setTotalPinjam]=useState(0);

const[totalKembali,setTotalKembali]=useState(0);

useEffect(()=>{

load();

},[]);

const load=async()=>{

try{

const buku=await API.get("/buku");

const pinjam=await API.get("/peminjaman");

setTotalBuku(buku.data.length);

setTotalPinjam(pinjam.data.length);

setTotalStok(

buku.data.reduce(

(a,b)=>a+Number(b.stok),

0

)

);

setTotalKembali(

pinjam.data.filter(

x=>x.is_return

).length

);

}

catch(err){

console.log(err);

}

};

return(

<div>

<h1 className="text-4xl font-bold mb-8">

📚 Library Management System

</h1>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

<div className="bg-sky-500 text-white p-6 rounded-lg shadow hover:scale-105 transition duration-300">
  

<h3>Total Buku</h3>

<h1 className="text-4xl">

{totalBuku}

</h1>

</div>

<div className="bg-emerald-500 text-white p-6 rounded-lg shadow hover:scale-105 transition duration-300">

<h3>Total Stok</h3>

<h1 className="text-4xl">

{totalStok}

</h1>

</div>

<div className="bg-amber-500 text-white p-6 rounded-lg shadow hover:scale-105 transition duration-300">

<h3>Total Pinjam</h3>

<h1 className="text-4xl">

{totalPinjam}

</h1>

</div>

<div className="bg-violet-500 text-white p-6 rounded-lg shadow hover:scale-105 transition duration-300">

<h3>Sudah Kembali</h3>

<h1 className="text-4xl">

{totalKembali}

</h1>

</div>

</div>

<div className="grid md:grid-cols-2 gap-5">

<Link

href="/buku"

className="bg-sky-500 text-white p-8 rounded-lg shadow hover:scale-105"

>

<h2 className="text-2xl font-bold">

📚 Buku

</h2>

<p>

Kelola Data Buku

</p>

</Link>

<Link

href="/peminjaman"

className="bg-indigo-500 text-white p-8 rounded-lg shadow hover:scale-105"

>

<h2 className="text-2xl font-bold">

📖 Peminjaman

</h2>

<p>

Kelola Data Peminjaman

</p>

</Link>

</div>

</div>

);

}