import { Route, Routes } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import LikedPage from "./pages/LikedPage.jsx";
import SongPage from "./pages/SongPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/liked" element={<LikedPage />} />
          <Route path="/song/:id" element={<SongPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="*"
            element={<p className="empty">That page doesn’t exist.</p>}
          />
        </Routes>
      </main>
    </>
  );
}
