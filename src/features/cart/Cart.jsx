import { useDispatch, useSelector } from "react-redux";
import { addToCart, clearCart, removeFromCart } from "./cartSlice";
import { useEffect, useRef } from "react";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const cartRef = useRef({ element: null, prevLength: items.length });

  useEffect(() => {
    if (items.length > cartRef.current.prevLength) {
      cartRef.current.element?.lastChild?.scrollIntoView({
        behavior: "smooth",
      });
    }
    cartRef.current.prevLength = items.length;
    console.log(cartRef);
  }, [items]);

  return (
    <>
      <h2>Cart</h2>
      <button
        style={{ margin: "10px" }}
        onClick={() =>
          dispatch(
            addToCart({
              id: `${items.length + 1}`,
              name: `Item ${items.length + 1}`,
            })
          )
        }
      >
        Add Item
      </button>
      <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
      <ul
        style={{ listStyle: "none", height: "50vh", overflowY: "auto" }}
        ref={(el) => (cartRef.current.element = el)}
      >
        {items.map((item) => (
          <li key={item.id}>
            {item.name}
            <button
              style={{ margin: "10px" }}
              onClick={() => dispatch(removeFromCart({ id: item.id }))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Cart;
