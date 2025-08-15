// components/layout/Header.tsx

'use client'; // ✅ REQUIRED as first line

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const router = useRouter();

  const handleSelectCity = (city: any) => {
    router.push(`/city/${city.nom_sans_pronom}`);
  };

  return (
    <header className="bg-blue-700 p-5 text-white">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          <Link href="/">Minicraft</Link>
        </h1>
        <div className="ml-4">
        </div>
      </div>
    </header>
  );
};

export default Header;
