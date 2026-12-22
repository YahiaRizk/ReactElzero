import useAuth from "../components/hooks/useAuth";

function About() {
  const { loggedUser } = useAuth();
  return <h2>About Page {loggedUser && `Hello, ${loggedUser.firstName}`}</h2>;
}

export default About;
