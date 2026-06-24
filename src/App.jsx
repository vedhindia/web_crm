import './App.css'
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import ClientProjects from "./pages/ClientProjects";
import Quotations from "./pages/Quotations";
import Invoices from "./pages/Invoices";
import Income from "./pages/Income";
import Expenses from "./pages/Expenses";
import Payments from "./pages/Payments";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Salary from "./pages/Salary";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MainLayout from "./Components/Mainlayout";

function App() {
  const [isAuthed, setIsAuthed] = useState(false);

  const handleAuthed = () => {
    localStorage.setItem("crm_authed", "1");
    setIsAuthed(true);
  };

  return (
    <BrowserRouter>
      <Routes>
        {isAuthed ? (
          <>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="clients" element={<Clients />} />
              <Route path="client-projects" element={<ClientProjects />} />
              <Route path="quotations" element={<Quotations />} />
              <Route path="invoices" element={<Invoices />} />
              <Route path="income" element={<Income />} />
              <Route path="expenses" element={<Expenses />} />
              <Route path="payments" element={<Payments />} />
              <Route path="projects" element={<Projects />} />
              <Route path="tasks" element={<Tasks />} />
              <Route path="employees" element={<Employees />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="salary" element={<Salary />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login onAuthed={handleAuthed} />} />
            <Route path="/register" element={<Register onAuthed={handleAuthed} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
