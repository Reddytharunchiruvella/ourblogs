import "./App.css";
import Login from "./Pages/Login/Login";
import Registration from "./Pages/Registration/Registration";
import Home from "./Pages/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import CategoryBlogs from "./Pages/CategoryBlogs/Category";
import Dedicated from "./Pages/DedicatedBlog/Dedicated";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/Blogs/:category" element={<CategoryBlogs />} />
        <Route path="/Blog/:id" element={<Dedicated />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
