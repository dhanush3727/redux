import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUsers } from "../slices/userSlice";

interface Form {
  name: string;
  age: string;
  email: string;
  contact: string;
}

const Home = () => {
  const dispatch = useDispatch();

  const [formInput, setFormInput] = useState<Form>({
    name: "",
    age: "",
    email: "",
    contact: "",
  });
  const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormInput((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(setUsers(formInput));
  };
  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="">Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={formInput.name}
            onChange={handleForm}
          />
          <br />
          <label htmlFor="">Age</label>
          <br />
          <input
            type="number"
            name="age"
            value={formInput.age}
            onChange={handleForm}
          />
          <br />
          <label htmlFor="">Email</label>
          <br />
          <input
            type="text"
            name="email"
            value={formInput.email}
            onChange={handleForm}
          />
          <br />
          <label htmlFor="">Contact</label>
          <br />
          <input
            type="number"
            name="contact"
            value={formInput.contact}
            onChange={handleForm}
          />
          <br />
          <button>Submit</button>
        </form>
      </div>
    </>
  );
};

export default Home;
