import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import About from "./pages/about/about";
import Writing from "./pages/writing/writing";
import Talks from "./pages/talks/talks";
import Layout from "./components/layout";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="writing" element={<Writing />} />
          <Route path="talks" element={<Talks />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
