import Header from "./components/Header";
import About from "./components/About";
import Destinations from "./components/Destinations";
import Goals from "./components/Goals";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <Header />
      <About />
      <Destinations />
      <Goals />
    </div>
  );
}

export default App;
