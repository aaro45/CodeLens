import { Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between border-b border-[#344763] px-4 py-4 sm:px-8">
      <h1 className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#f4ede0]"><span className="rounded-lg bg-[#ff6b58] p-1.5 text-[#14213d]"><Code2 size={21} /></span>CodeLens</h1>

      <div className="flex items-center gap-4">
        {user && (
          <span className="hidden text-[#e3dcd2] sm:inline">
            Hi, <span className="font-semibold">{user.name}</span>
          </span>
        )}

        {token ? (
          <button
            onClick={handleLogout}
            className="rounded-lg border border-[#415471] px-4 py-2 text-[#f4ede0] transition hover:border-[#ff6b58] hover:text-[#ff6b58]"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="rounded-lg bg-[#ff6b58] px-4 py-2 font-semibold text-[#14213d] transition hover:bg-[#ff8c79]"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
