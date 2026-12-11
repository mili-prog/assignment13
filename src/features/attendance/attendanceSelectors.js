import { createSelector } from "@reduxjs/toolkit";

export const selectAttendance = (state) =>
  state.attendance.records;

export const selectStudents = (state) =>
  state.students.records;

export const selectAttendanceSummary = createSelector(
  [selectAttendance],
  (records) => ({
    total: records.length,
    present: records.filter((r) => r.status === "P").length,
    absent: records.filter((r) => r.status === "A").length,
    placed: records.filter((r) => r.status === "PL").length,
    engagement: records.filter((r) => r.status === "E").length
  })
);

export const selectStudentPercentages = createSelector(
  [selectStudents, selectAttendance],
  (students, attendance) =>
    students.map((student) => {
      const records = attendance.filter(
        (r) => r.studentId === student.id
      );

      const eligible = records.filter(
        (r) => r.status === "P" || r.status === "A"
      );

      const present = eligible.filter(
        (r) => r.status === "P"
      ).length;

      const percentage = eligible.length
        ? (present / eligible.length) * 100
        : 0;

      return {
        ...student,
        totalClasses: eligible.length,
        presentClasses: present,
        percentage: Number(percentage.toFixed(2))
      };
    })
);