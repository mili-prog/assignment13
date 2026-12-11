import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  department: "All",
  semester: "All",
  section: "All",
  subject: "All",
  date: new Date().toISOString().slice(0, 10),
  startDate: "",
  endDate: "",
  threshold: 45
};

const filterSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setDepartment: (state, action) => {
      state.department = action.payload;
    },

    setSemester: (state, action) => {
      state.semester = action.payload;
    },

    setSection: (state, action) => {
      state.section = action.payload;
    },

    setSubject: (state, action) => {
      state.subject = action.payload;
    },

    setDate: (state, action) => {
      state.date = action.payload;
    },

    setDateRange: (state, action) => {
      state.startDate = action.payload.startDate;
      state.endDate = action.payload.endDate;
    },

    setThreshold: (state, action) => {
      state.threshold = action.payload;
    },

    resetFilters: () => initialState
  }
});

export const {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
  setSubject,
  setDate,
  setDateRange,
  setThreshold,
  resetFilters
} = filterSlice.actions;

export default filterSlice.reducer;