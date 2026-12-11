import { describe, it, expect } from "vitest";

import attendanceReducer, {
  markAttendance,
  updateAttendance
} from "../features/attendance/attendanceSlice";

describe("Attendance Reducer", () => {
  it("should mark student attendance", () => {
    const initialState = { records: [] };

    const action = markAttendance({
      id: "1",
      studentId: "101",
      date: "2026-12-11",
      subject: "React",
      status: "P"
    });

    const newState = attendanceReducer(initialState, action);

    expect(newState.records.length).toBe(1);
    expect(newState.records[0].status).toBe("P");
  });

  it("should update duplicate attendance", () => {
    const initialState = {
      records: [
        {
          id: "1",
          studentId: "101",
          date: "2026-12-11",
          subject: "React",
          status: "P"
        }
      ]
    };

    const newState = attendanceReducer(
      initialState,
      markAttendance({
        id: "1",
        studentId: "101",
        date: "2026-12-11",
        subject: "React",
        status: "A"
      })
    );

    expect(newState.records.length).toBe(1);
    expect(newState.records[0].status).toBe("A");
  });
});