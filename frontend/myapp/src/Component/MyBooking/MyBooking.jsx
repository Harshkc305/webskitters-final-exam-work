import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyBookings, cancelBooking } from "../../Redux/DoctorSlice";

export default function MyBooking() {
  const dispatch = useDispatch();
  const { myBookings, status } = useSelector((state) => state.doct);

  useEffect(() => {
    dispatch(fetchMyBookings());
  }, [dispatch]);

  const handleCancel = async (id) => {
    const confirmCancel = window.confirm("Are you sure you want to cancel?");
    
    if (!confirmCancel) return;

    const res = await dispatch(cancelBooking(id));

    if (res.meta.requestStatus === "fulfilled") {
      alert("Appointment Cancelled ❌");
    } else {
      alert("Cancel Failed");
    }
  };

  return (
    
    <div className="container py-4">
      <h2 className="text-center mb-4">My Bookings</h2>

      {/* Loading */}
      {status === "loading" && (
        <h5 className="text-center text-primary">Loading...</h5>
      )}

      {/* No bookings */}
      {status === "success" && myBookings.length === 0 && (
        <h5 className="text-center text-danger">No bookings found</h5>
      )}

      {/* Booking List */}
      <div className="row g-4">
        {myBookings.map((item) => (
          <div className="col-md-6 col-lg-4" key={item._id}>
            <div className="card shadow border-0 h-100 p-3">

              <h5 className="fw-bold">
                {item.doctorId?.name || "Doctor"}
              </h5>

              <p className="text-muted mb-1">
                {item.doctorId?.specialization}
              </p>

              <p className="mb-1">
                <strong>Date:</strong> {item.date}
              </p>

              <p className="mb-1">
                <strong>Time:</strong> {item.time}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    item.status === "cancelled"
                      ? "text-danger fw-bold"
                      : "text-success fw-bold"
                  }
                >
                  {item.status || "booked"}
                </span>
              </p>

              {/* Cancel Button */}
              {item.status !== "cancelled" && (
                <button
                  className="btn btn-danger mt-2"
                  onClick={() => handleCancel(item._id)}
                >
                  Cancel Appointment
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}