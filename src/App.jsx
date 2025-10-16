import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import Search from "./components/Search";
import Form from "./components/Form";
import UserDetail from "./components/UserDetail";
import SearchResults from "./components/SearchResults";
import Background from "./components/Background";
import "./App.css";

function App() {
  return (
    <>
      <Background />
      <div className="app-shell">
        <Header />
        <main className="app-main" role="main">
          <Routes>
            <Route path="/" element={<Search />} />
            <Route path="/add" element={<Form />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/user/:id" element={<UserDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
