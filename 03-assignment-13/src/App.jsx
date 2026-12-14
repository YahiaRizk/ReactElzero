import "./App.css";
import CourseCard from "./components/CourseCard";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import ProductDetails from "./components/ProductDetails";
// import ProductCard from "./components/ProductCard";

const mainStyles = { textAlign: "center", marginTop: "30px" };

function App() {
  const product = { name: "Keyboard", price: 100, qty: 3 };
  return (
    <div className="app">
      {/* <ProductCard productName="keyboard" price={100} />
      <ProductCard productName="Mouse" price={50} /> */}
      <Header />
      <main style={mainStyles}>
        <ProductDetails product={product} />
      </main>
      <Footer text="Learning Every Day" />
    </div>
  );
}

export default App;
