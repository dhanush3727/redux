import { Route, Routes } from "react-router-dom";
// import Home from "./components/Home";
// import About from "./components/About";
// import User from "./components/User";
// import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
// import Counter from "./components/Counter";
// import PostList from "./features/posts/PostList";
import AddPost from "./asychRedux/posts/AddPost";
import AsyncPost from "./asychRedux/posts/PostList";
import SinglePost from "./asychRedux/posts/SinglePost";
import { useDispatch, useSelector } from "react-redux";
import { getCount, increaseCount } from "./asychRedux/slices/postSlice";

function App() {
  const dispatch = useDispatch();
  const count = useSelector(getCount);

  return (
    <>
      <Navbar />

      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user" element={<User />} />
        <Route path="/contact" element={<Contact />} /> */}
        <Route path="/post/:id" element={<SinglePost />} />
        <Route path="/addpost" element={<AddPost />} />
        <Route path="/postlist" element={<AsyncPost />} />
      </Routes>

      {/* <Counter /> */}
      {/* <PostList/> */}
    </>
  );
}

export default App;
