"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        Healthcare
      </h1>

      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>
        <Link href="/doctors">Doctors</Link>
        <Link href="/my-appointments">Appointments</Link>
        <Link href="/dashboard">Dashboard</Link>

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}