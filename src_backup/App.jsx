import Header from "./Components/Header/Header";
import Hero from "./Components/Hero/Hero";
import "./App.css";
import Companies from "./Components/Companies/Companies";
import Residencies from "./Components/Residencies/Residencies";
import FAQ from "./Components/FAQ/FAQ";
import Contact from "./Components/Contact/Contact";
import GetStart from "./Components/GetStart/GetStart";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <div className="App">
      <div>
        <div className="white-gradient" />
        <Header />
        <Hero />
      </div>
      <Companies />
      <Residencies />
      <FAQ />
      <Contact />
      <GetStart />
      <Footer />
    </div>
  );
}

export default App;
