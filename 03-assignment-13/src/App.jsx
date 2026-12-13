import "./App.css";
import CourseCard from "./components/CourseCard";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div className="app">
      {/* <ProductCard productName="keyboard" price={100} />
      <ProductCard productName="Mouse" price={50} /> */}
      <Header />
      <main>
        <CourseCard name="React" description="Build User Interfaces" />
        <CourseCard name="javaScript" description="Learn The Fundamentals" />
        <ProductCard productName="Keyboard" price={100} />
      </main>
      <Footer text="Learning Every Day" />
    </div>
  );
}

export default App;
