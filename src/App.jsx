import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import HomePage from "./Pages/HomePage";
import NavBar from "./Components/NavBar";
import ChampionsPage from "./Pages/ChampionsPage";
import ChampionDetail from "./Pages/ChampionDetail";
import RealmsPage from "./Pages/RealmsPage";
import RealmDetail from "./Pages/RealmDetail";

function App() {
  return (

    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/champions" element={<ChampionsPage />}></Route>
        <Route path="/champions/:id" element={<ChampionDetail />}></Route>
        <Route path="/realms" element={<RealmsPage />}></Route>
        <Route path="/realms/:id" element={<RealmDetail />}></Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App; 