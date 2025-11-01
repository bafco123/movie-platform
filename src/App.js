// frontend/src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Search from "./pages/Search";        // optional
import Reviews from "./pages/Reviews";
import AddReview from "./pages/AddReview";
import EditReview from "./pages/EditReview";
import MovieDetails from "./pages/MovieDetails"; // if you added it
import About from "./pages/About";

import "./App.css"; // optional styles

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />          {/* optional */}
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/add-review" element={<AddReview />} />
          <Route path="/edit-review/:id" element={<EditReview />} />
          <Route path="/movie/:id" element={<MovieDetails />} /> {/* optional */}
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
