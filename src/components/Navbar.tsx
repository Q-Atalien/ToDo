import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Logo</Link>
      <Link to="/">Home</Link>
      <Link to="/todo">Tarefas</Link>
      <Link to="/profile">Perfil</Link>
      <Link to="/login">Exit</Link>
    </nav>
  );
};

export default Navbar;
