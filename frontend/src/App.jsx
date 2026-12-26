import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";

function ComingSoon({ title }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#12121c] p-8">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <p className="mt-3 text-gray-400">
        This feature will be developed in the upcoming steps.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/company-preparation" element={<ComingSoon title="Company Preparation" />} />
        <Route path="/resume-analyzer" element={<ComingSoon title="Resume Analyzer" />} />
        <Route path="/job-analyzer" element={<ComingSoon title="Job Analyzer" />} />
        <Route path="/mock-interview" element={<ComingSoon title="Mock Interview" />} />
        <Route path="/coding-practice" element={<ComingSoon title="Coding Practice" />} />
        <Route path="/sql-practice" element={<ComingSoon title="SQL Practice" />} />
        <Route path="/hr-preparation" element={<ComingSoon title="HR Preparation" />} />
        <Route path="/learning-roadmap" element={<ComingSoon title="Learning Roadmap" />} />
        <Route path="/profile" element={<ComingSoon title="Profile & Settings" />} />
      </Route>
    </Routes>
  );
}
