import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ICWorkforceCharts from "./ic_workforce_charts";
import Comparison from "./ic_vs_fed_comparison";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: 12, padding: 14, background: "#111" }}>
        <Link to="/" style={{ color: "#3b82f6", textDecoration: "none", fontFamily: "monospace" }}>IC Workforce</Link>
        <Link to="/comparison" style={{ color: "#f59e0b", textDecoration: "none", fontFamily: "monospace" }}>IC vs Fed Comparison</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ICWorkforceCharts />} />
        <Route path="/comparison" element={<Comparison />} />
      </Routes>
    </BrowserRouter>
  );
}