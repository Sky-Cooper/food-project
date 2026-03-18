import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-mz min-h-screen text-zinc-900">
        <div className="grain relative">
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-6 pb-16">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collection/:slug" element={<CollectionPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
