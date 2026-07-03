"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";

export default function BookAppointment() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    const id = searchParams.get("doctorId");
    if (id) {
      setDoctorId(id);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!user._id) {
      alert("Please login first");
      router.push("/login");
      return;
    }

    try {
      await api.post("/appointments", {
        doctorId,
        patientId: user._id,
        date,
        dateString: date,
        time,
        reason,
      });

      alert("Appointment Booked Successfully!");

      router.push("/my-appointments");
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Failed to book appointment"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Book Appointment
        </h1>

        <label className="font-semibold">Doctor ID</label>

        <input
          type="text"
          value={doctorId}
          readOnly
          className="border w-full p-3 rounded mb-4 bg-gray-100"
        />

        <label className="font-semibold">Appointment Date</label>

        <input
          type="date"
          className="border w-full p-3 rounded mb-4"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label className="font-semibold">Appointment Time</label>

        <input
          type="time"
          className="border w-full p-3 rounded mb-4"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />

        <label className="font-semibold">Reason</label>

        <textarea
          className="border w-full p-3 rounded mb-6"
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason for appointment"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Book Appointment
        </button>
      </form>
    </div>
  );
}