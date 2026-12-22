import { Route, Routes } from "react-router";

// Pages
import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Courses from "./Pages/Courses";
import Register from "./Pages/Register";
import NotFound from "./Pages/NotFound";
import CourseDetails from "./components/CourseDetails";
import Users from "./Pages/Users";
import Login from "./Pages/Login";
import { useState } from "react";

function App() {
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  return (
    <>
      <Routes>
        <Route element={<MasterLayout loggedUser={loggedUser} />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About loggedUser={loggedUser} />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/users" element={<Users />} />
          <Route
            path="/login"
            element={
              <Login loggedUser={loggedUser} setLoggedUser={setLoggedUser} />
            }
          />
        </Route>
        <Route element={<SimpleLayout loggedUser={loggedUser} />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
