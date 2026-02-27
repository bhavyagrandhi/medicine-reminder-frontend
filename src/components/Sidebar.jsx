import { Link } from "react-router-dom";
import { LayoutDashboard, Pill, Users } from "lucide-react";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>💊 MediTrack</h2>

      <Link to="/">
        <LayoutDashboard size={18} /> Dashboard
      </Link>

      <Link to="/medicines">
        <Pill size={18} /> Medicines
      </Link>

      <Link to="/users">
        <Users size={18} /> Users
      </Link>
    </div>
  );
}

export default Sidebar;