import Navbar from "./components/Navbar";
import Features from "./components/Features";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#F1F3F1] px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[1200px] overflow-hidden bg-[#F7FAF8]">

        <Navbar />

        <Features />

        <Footer />

      </div>
    </div>
  );
}

export default App;