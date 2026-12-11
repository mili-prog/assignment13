import { configureStore } from "@reduxjs/toolkit";

import studentReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filterReducer from "../features/filters/filterSlice";

import loggerMiddleware from "./loggerMiddleware";

export const store = configureStore({
  reducer: {
    students: studentReducer,
    attendance: attendanceReducer,
    filters: filterReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});