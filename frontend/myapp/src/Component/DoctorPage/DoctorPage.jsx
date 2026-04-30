import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDoctors, bookAppointment } from "../../Redux/DoctorSlice";
import { useNavigate } from "react-router-dom";

export default function DoctorPage() {
  const { doctors, status } = useSelector((state) => state.doct);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchDoctors());
  }, [dispatch]);

  const handleBook = async (docId) => {
    const data = {
      doctorId: docId,
      date: "2026-05-01",  
      time: "10:00 AM"
    };

    const res = await dispatch(bookAppointment(data));

    if (res.meta.requestStatus === "fulfilled") {
      alert("Booking Confirmed");
      navigate("/my-booking");  
    } else {
      alert(res.payload || "Booking Failed");
    }
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Doctor List</h1>

      {status === "loading" && (
        <h5 className="text-center text-primary">Loading doctors...</h5>
      )}

      {status === "success" && doctors.length === 0 && (
        <h5 className="text-center text-danger">No doctors found</h5>
      )}

      <div className="row g-4">
        {doctors.map((doc) => (
          <div className="col-lg-4 col-md-6 col-sm-12" key={doc._id}>
            <div className="card h-100 shadow border-0 rounded-3 doctor-card">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">{doc.name}</h5>
                <p className="text-muted mb-1">{doc.specialization}</p>
                <p className="fw-semibold text-success">₹{doc.fees}</p>

                <button
                  className="btn btn-primary w-100 mt-2"
                  onClick={() => handleBook(doc._id)}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}