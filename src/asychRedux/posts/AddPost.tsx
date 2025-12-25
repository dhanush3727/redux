import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNewPost } from "../slices/postSlice";
import { selectAllUsers } from "../slices/postUserSlice";

const AddPost = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState<string>("");
  const [userID, setUserID] = useState<string>("");
  const [addRequestStatus, setAddRequestStatus] = useState<string>("idle");
  const users = useSelector(selectAllUsers);

  const canSave = addRequestStatus === "idle";
  const savePost = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (canSave) {
      try {
        setAddRequestStatus("pending");
        dispatch(addNewPost({ title, body: title, userID })).unwrap();
      } catch (err) {
        console.log(err);
      } finally {
        setTitle("");
        setAddRequestStatus("idle");
      }
    }
  };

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
