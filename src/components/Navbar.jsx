import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>💊 Medicine Reminder</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/medicines">Medicines</Link>
        <Link to="/users">Users</Link>
      </div>
    </div>
  );
}

export default Navbar;