import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch students API simulation
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const saved = localStorage.getItem("students");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: "101",
        name: "Rahul Sharma",
        department: "Computer Science",
        semester: "5",
        section: "A",
        email: "rahul@gmail.com"
      },
      {
        id: "102",
        name: "Priya Das",
        department: "Information Technology",
        semester: "5",
        section: "A",
        email: "priya@gmail.com"
      },
      {
        id: "103",
        name: "Amit Roy",
        department: "Computer Science",
        semester: "3",
        section: "B",
        email: "amit@gmail.com"
      },
      {
        id: "104",
        name: "Sneha Paul",
        department: "Electronics",
        semester: "5",
        section: "A",
        email: "sneha@gmail.com"
      }
    ];
  }
);

const studentSlice = createSlice({
  name: "students",

  initialState: {
    records: [],
    loading: false,
    error: null
  },

  reducers: {
    addStudent: (state, action) => {
      const exists = state.records.some(
        (student) => student.id === action.payload.id
      );

      if (!exists) {
        state.records.push(action.payload);
        localStorage.setItem(
          "students",
          JSON.stringify(state.records)
        );
      }
    },

    updateStudent: (state, action) => {
      const index = state.records.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.records[index] = action.payload;

        localStorage.setItem(
          "students",
          JSON.stringify(state.records)
        );
      }
    },

    deleteStudent: (state, action) => {
      state.records = state.records.filter(
        (student) => student.id !== action.payload
      );

      localStorage.setItem(
        "students",
        JSON.stringify(state.records)
      );
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.records = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const {
  addStudent,
  updateStudent,
  deleteStudent
} = studentSlice.actions;

export default studentSlice.reducer;