import Navbar from "./components/Navbar";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";


function App() {
  return (
    <div className="min-h-screen bg-[#F1F3F1]">
      <div className="mx-auto overflow-hidden bg-[#F7FAF8]">

        <Navbar />

        <Hero />

        <Features />

        <Footer />

      

      </div>
    </div>
  );
}

export default App;