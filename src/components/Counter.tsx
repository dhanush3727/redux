import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from "../slices/counterSlice";
import { useState } from "react";

const Counter = () => {
  const counter = useSelector((state) => state.counterInfo.count);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState<number>(0);
  const resetValue = () => {
    setAmount(0);
    dispatch(reset());
  };

  return (
    <>
      <p>{counter}</p>
      <div>
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(decrement())}>-</button>
      </div>

      <div>
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <button onClick={() => dispatch(incrementByAmount(amount))}>
          Add amount
        </button>
        <button onClick={resetValue}>Reset</button>
      </div>
    </>
  );
};

export default Counter;
