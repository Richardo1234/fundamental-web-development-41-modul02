import { Link } from "react-router";

function HomePage() {
  return (
    <>
      <h1 style={{ backgroundColor: "red", color: "white", fontSize: "32px" }}>
        Hallo !
      </h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur,
        voluptate!
      </p>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </>
  );
}

export default HomePage;
