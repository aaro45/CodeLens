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
    <nav className="flex items-center justify-between border-b border-[#292d23] px-4 py-4 sm:px-8">
      <h1 className="flex items-center gap-2 text-xl font-bold tracking-tight text-white"><span className="rounded-lg bg-[#c6f432] p-1.5 text-[#0b0b0c]"><Code2 size={21} /></span>CodeLens</h1>

      <div className="flex items-center gap-4">
        {user && (
          <span className="hidden text-zinc-300 sm:inline">
            Hi, <span className="font-semibold">{user.name}</span>
          </span>
        )}

        {token ? (
          <button
            onClick={handleLogout}
            className="rounded-lg border border-[#363b2e] px-4 py-2 text-white transition hover:border-[#c6f432] hover:text-[#c6f432]"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="rounded-lg bg-[#c6f432] px-4 py-2 font-semibold text-[#0b0b0c] transition hover:bg-[#d8ff67]"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
