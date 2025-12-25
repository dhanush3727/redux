import { Link } from "react-router-dom";
import { getCount, increaseCount } from "../asychRedux/slices/postSlice";
import { useDispatch, useSelector } from "react-redux";

const Navbar = () => {
  const dispatch = useDispatch();
  const count = useSelector(getCount);

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          padding: 20,
          marginBottom: 10,
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/user">User</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        <button onClick={() => dispatch(increaseCount())}>{count}</button>
      </div>
    </>
  );
};

export default Navbar;
