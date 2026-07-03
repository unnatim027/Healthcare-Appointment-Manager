import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6">
        <h1 className="text-5xl font-bold text-blue-700 mb-6">
          Healthcare Appointment Manager
        </h1>

        <p className="text-gray-600 text-lg text-center max-w-2xl mb-8">
          Book appointments with doctors quickly and manage your healthcare
          online.
        </p>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Register
          </Link>
        </div>
      </main>
    </>
  );
}