// 1
// function App() {
//   return (
//     <>
//       <h1 className="title">My First Page</h1>
//       <p>Learning React</p>
//       <input type="text" />
//     </>
//   );
// }

// export default App;

// 2
// function App() {
//   const productName = "Keyboard";
//   const price = 100;
//   const quantity = 3;
//   return (
//     <>
//       <h1 className="title">{productName}</h1>
//       <p>{price}</p>
//       <p>Total price {price * quantity}</p>
//     </>
//   );
// }

// export default App;

// 3-4
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";
function App() {
  const name = "yahia";
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;

// function Header() {
//   return <header>My Website</header>;
// }
// function Content() {
//   return <main>Welcome To My Website</main>;
// }
// function Footer() {
//   return <footer>All Rights Reserved</footer>;
// }
