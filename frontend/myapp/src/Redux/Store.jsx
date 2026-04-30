import { configureStore } from "@reduxjs/toolkit";
import { AuthSlice } from "./AuthSlice";

import { doctorSlice } from "./DoctorSlice";

export const store = configureStore({
  reducer: {
    auth: AuthSlice.reducer,
    doct: doctorSlice.reducer, 
  }
});