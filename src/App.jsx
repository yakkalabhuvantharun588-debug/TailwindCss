import React from "react";

export default function StudentAttendanceDashboard() {
  const student = {
    name: "Y.Bhuvanesh",
    regNo: "2500040234",
    department: "ECE",
  };

  const subjects = [
    { name: "Mathematics", attendance: 89 },
    { name: "Data Structures", attendance: 83 },
    { name: "Front End ", attendance: 92 },
    { name: "Database Systems", attendance: 93 },
    { name: "Computer Networks", attendance: 88 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-blue-900 text-white p-4 flex justify-between">
        <h1 className="text-lg font-bold">
          Attendance Dashboard
        </h1>

        <div className="text-sm">
          <p>Name: {student.name}</p>
          <p>Reg No: {student.regNo}</p>
          <p>Dept: {student.department}</p>
        </div>
      </div>

      {/* Cards */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className="bg-white p-4 border rounded shadow"
          >
            <h2 className="font-semibold text-lg mb-2">
              {subject.name}
            </h2>

            <p className="text-gray-700">
              Attendance: 
              <span className="font-bold ml-1">
                {subject.attendance}%
              </span>
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}