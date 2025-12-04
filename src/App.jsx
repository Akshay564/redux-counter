import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Cart from "./features/cart/Cart";
import Counter from "./features/counter/Counter";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Counter />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
