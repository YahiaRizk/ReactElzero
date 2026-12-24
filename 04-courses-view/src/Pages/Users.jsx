import { useEffect, useRef, useState } from "react";
import "./users.css";

function Users() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const headingRef = useRef(null);

  useEffect(() => {
    fetch("https://fooapi.com/api/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed To Load Users");
        return res.json();
      })

      .then((data) => setUsers(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }, []);

  function scrollToTop() {
    headingRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <>
      <h1 ref={headingRef}>Users</h1>

      {isLoading && <p>Users Is Loading ...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && users.length === 0 && <p>No Users To Show</p>}

      <div className="users-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="user-card-header">
              <h2 className="user-card-name">
                {user.name} {user.lastname}
              </h2>
            </div>
            <dl className="user-card-details">
              <div className="user-card-detail">
                <dt>Age</dt>
                <dd>{user.age}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Gender</dt>
                <dd>{user.gender}</dd>
              </div>
            </dl>
          </article>
        ))}
        <button onClick={scrollToTop}>Scroll to top</button>
      </div>
    </>
  );
}

export default Users;
