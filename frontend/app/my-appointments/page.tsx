"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";

interface Appointment {
  _id: string;
  date: string;
  time: string;
  reason: string;
  status: string;
  doctorId: {
    specialization: string;
    qualification: string;
  };
}

export default function MyAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments");
      setAppointments(res.data.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h1 className="text-center text-2xl mt-10">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-8">
        My Appointments
      </h1>

      {appointments.length === 0 ? (
        <p className="text-center">
          No Appointments Found
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">

          {appointments.map((appointment) => (

            <div
              key={appointment._id}
              className="bg-white shadow-lg rounded-xl p-6"
            >

              <h2 className="text-2xl font-bold mb-3">
                {appointment.doctorId?.specialization}
              </h2>

              <p>
                <strong>Qualification:</strong>{" "}
                {appointment.doctorId?.qualification}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(appointment.date).toLocaleDateString()}
              </p>

              <p>
                <strong>Time:</strong> {appointment.time}
              </p>

              <p>
                <strong>Status:</strong> {appointment.status}
              </p>

              <p>
                <strong>Reason:</strong> {appointment.reason}
              </p>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}