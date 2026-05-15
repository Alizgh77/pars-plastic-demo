import { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomeSelector from "./pages/HomeSelector.jsx";
import ConceptOne from "./pages/ConceptOne.jsx";
import ConceptTwo from "./pages/ConceptTwo.jsx";
import ConceptThree from "./pages/ConceptThree.jsx";

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const redirect = sessionStorage.getItem("redirect");

    if (redirect) {
      sessionStorage.removeItem("redirect");
      navigate(redirect, { replace: true });
    }
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<HomeSelector />} />
      <Route path="/concept-1" element={<ConceptOne />} />
      <Route path="/concept-2" element={<ConceptTwo />} />
      <Route path="/concept-3" element={<ConceptThree />} />
    </Routes>
  );
}