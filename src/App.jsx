import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Consultation from "./pages/Consultation";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import Team from "./pages/Team";
import Cart from "./pages/Cart";
// import Login from "./pages/auth/Login";
// import Register from "./pages/auth/Register";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/cart" element={<Cart />} />
          {/* <Route path="/login" element={<Login />} /> */}
          {/* <Route path="/register" element={<Register />} /> */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
