import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./counterSlice";

const Counter = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  return (
    <>
      <h1>Count:{count}</h1>
      <button
        style={{ margin: "10px", background: "green", color: "white" }}
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>
      <button
        style={{ margin: "10px", background: "red", color: "white" }}
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
      <button style={{ margin: "10px" }} onClick={() => dispatch(reset())}>
        Reset
      </button>
    </>
  );
};

export default Counter;
