import axiosInstance from "../Helper/Helper";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "",
  doctors: [],
  myBookings: [],
};


export const fetchDoctors = createAsyncThunk(
  "doctor/fetch",
  async () => {
    const res = await axiosInstance.get("/getDoctor");
    return res.data;
  }
);


export const bookAppointment = createAsyncThunk(
  "doctor/book",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/book", data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);


export const fetchMyBookings = createAsyncThunk(
  "doctor/myBookings",
  async () => {
    const res = await axiosInstance.get("/my-bookings");
    return res.data;
  }
);


export const cancelBooking = createAsyncThunk(
  "doctor/cancel",
  async (id) => {
    await axiosInstance.put(`/cancel/${id}`);
    return id;
  }
);

export const doctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

     .addCase(fetchDoctors.fulfilled, (state, { payload }) => {
       state.status = "success";
       state.doctors = payload.data || []; 

        })
      .addCase(fetchDoctors.rejected, (state, { payload }) => {
        state.status = "rejected";
      })
      .addCase(fetchDoctors.pending, (state) => {
        state.status = "loading";
      })

      
      .addCase(fetchMyBookings.fulfilled, (state, { payload }) => {
        state.status = "success";
        state.myBookings = payload.data;
      })

      // cancel
      .addCase(cancelBooking.fulfilled, (state, { payload }) => {
        state.status = "success";
        state.myBookings = state.myBookings.map((item) =>
          item._id === payload
            ? { ...item, status: "cancelled" }
            : item
        );
      });
  },
});

export default doctorSlice.reducer;