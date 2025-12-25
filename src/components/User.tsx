import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "../slices/userSlice";

const User = () => {
  const users = useSelector((state) => state.userInfo.users);
  const dispatch = useDispatch();

  const removeUser = (id) => {
    dispatch(deleteUser(id));
  };

  return (
    <>
      <div>
        <h1>Users</h1>
        <div>
          {users &&
            users.map((user, index) => (
              <div key={index}>
                <p>
                  {user.name} - {user.age}
                </p>
                <button onClick={() => removeUser(index)}>Delete</button>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default User;
