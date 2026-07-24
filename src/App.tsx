import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import Layout from "./components/layout";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
