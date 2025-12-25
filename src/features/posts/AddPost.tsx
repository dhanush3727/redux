import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost } from "../../slices/postSlice";
import { selectAllUsers } from "../../slices/postUsrSlice";

const AddPost = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState<string>("");
  const [userID, setUserID] = useState<string>("");
  const users = useSelector(selectAllUsers);
  const savePost = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title && userID) {
      // We can do this in inside the post slice
      // dispatch(
      //   addPost({
      //     id: nanoid(),
      //     title,
      //   })
      // );

      dispatch(addPost(title, userID));

      setTitle("");
    }
  };

  console.log(title, userID)
  return (
    <>
      <h3>Add a new Post</h3>
      <form onSubmit={savePost}>
        <label htmlFor="">Post Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <label>Author: </label>
        <select
          name=""
          id=""
          value={userID}
          onChange={(e) => setUserID(e.target.value)}
        >
          {users.map((user) => (
            <option value={user.id} key={user.id}>
              {user.name}
            </option>
          ))}
        </select>
        <br />
        <button type="submit">Save Post</button>
      </form>
    </>
  );
};

export default AddPost;
