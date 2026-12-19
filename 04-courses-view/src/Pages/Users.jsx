import { useEffect, useState } from "react";
// import users from "../data/users";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.users));
  }, []);
  console.log(users);

  return (
    <>
      <h1>Users</h1>
      {users.map((user) => {
        return (
          <div key={user.id}>
            <h2>{user.firstName}</h2>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
          </div>
        );
      })}
    </>
  );
}

export default Users;
