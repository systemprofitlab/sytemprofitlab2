import { BrowserRouter, Route, Routes } from "react-router-dom";
import GHL from "@/pages/GHL";
import Landing from "@/pages/Landing";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GHL />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="*" element={<GHL />} />
      </Routes>
    </BrowserRouter>
  );
}
