import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Analyze from "./pages/analyze";
import { ThemeProvider } from "@/providers/theme-provider"


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analyze" element={<Analyze />} />
      </Routes>
    </BrowserRouter>
  );
}