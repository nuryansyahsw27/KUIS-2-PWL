import "./globals.css";

import Link from "next/link";

export const metadata={

title:"Library Management System",

description:"KUIS 2 PWL"

};

export default function RootLayout({children}){

return(

<html lang="en">

<body>

<nav className="bg-sky-500 shadow-lg sticky top-0 z-50">

  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    <h1 className="text-2xl font-bold text-white">

      📚 Library

    </h1>

    <div className="flex gap-6 text-white font-semibold">

      <Link href="/">
        Dashboard
      </Link>

      <Link href="/buku">
        Buku
      </Link>

      <Link href="/peminjaman">
        Peminjaman
      </Link>

    </div>

  </div>

</nav>

<div className="container mx-auto p-6">

{children}
<footer className="mt-10 text-center text-slate-500">

<hr className="mb-5"/>

<p>

Nuryansyah Saputra Wiganda

</p>

<p>

KUIS 2 PWL

</p>

</footer>

</div>

</body>

</html>

);

}