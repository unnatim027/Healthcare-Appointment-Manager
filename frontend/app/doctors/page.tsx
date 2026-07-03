"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

interface Doctor {
  _id: string;
  specialization: string;
  qualification: string;
  experience: number;
  consultationFee: number;
}

export default function DoctorsPage() {
  const router = useRouter();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch doctors");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading doctors...
      </div>
    );
  }

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.specialization
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        Our Doctors
      </h1>

      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search by Specialization..."
          className="w-full max-w-md border rounded-lg p-3 shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredDoctors.length === 0 ? (
        <div className="text-center text-xl text-gray-600">
          No doctors found.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold mb-3 text-blue-700">
                {doctor.specialization}
              </h2>

              <p className="mb-2">
                <strong>Qualification:</strong> {doctor.qualification}
              </p>

              <p className="mb-2">
                <strong>Experience:</strong> {doctor.experience} Years
              </p>

              <p className="mb-4">
                <strong>Consultation Fee:</strong> ₹
                {doctor.consultationFee}
              </p>

              <button
                onClick={() =>
                  router.push(
                    `/book-appointment?doctorId=${doctor._id}`
                  )
                }
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}