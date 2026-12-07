
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./App";
import StudentLayout from "./layouts/StudentLayout";
import Dashboard from "./pages/Dashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/dashboard" element={<StudentLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
