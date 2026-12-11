import { createSlice } from "@reduxjs/toolkit";

const savedAttendance = JSON.parse(
  localStorage.getItem("attendance") || "[]"
);

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: savedAttendance
  },

  reducers: {
    markAttendance: (state, action) => {
      const { studentId, date, subject, status } = action.payload;

      const exists = state.records.find(
        (record) =>
          record.studentId === studentId &&
          record.date === date &&
          record.subject === subject
      );

      if (exists) {
        exists.status = status;
      } else {
        state.records.push(action.payload);
      }

      localStorage.setItem(
        "attendance",
        JSON.stringify(state.records)
      );
    },

    updateAttendance: (state, action) => {
      const index = state.records.findIndex(
        (record) => record.id === action.payload.id
      );

      if (index !== -1) {
        state.records[index] = action.payload;

        localStorage.setItem(
          "attendance",
          JSON.stringify(state.records)
        );
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (record) => record.id !== action.payload
      );

      localStorage.setItem(
        "attendance",
        JSON.stringify(state.records)
      );
    }
  }
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance
} = attendanceSlice.actions;

export default attendanceSlice.reducer;