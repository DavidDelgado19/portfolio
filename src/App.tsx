import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Myself from "./pages/Myself";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound404 from "./pages/404";

export default function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/myself' element={<Myself />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<NotFound404 />} />
      </Routes>
    </BrowserRouter>
  );
}
