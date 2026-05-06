import { Link, useNavigate } from "react-router-dom";
// import { useAppContext } from "../context/AppContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice.js";

export default function Topbar() {
  // const {  logout } = useAppContext();
  const { user } = useSelector((state) => state.auth);
  console.log("USER:", user);
  const navigate = useNavigate();
const dispatch = useDispatch();
const handleLogout = async () => {
  await dispatch(logout());  // ⏳ wait karo
  navigate("/login", { replace: true });
};

  return (
    <div className="topbar">
      <div className="topbar-logo">
        <svg viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="8" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
          <rect x="13" y="13" width="8" height="8" rx="1" />
        </svg>
        Project Data 2026
      </div>
      <div className="topbar-user">
        👤 {user?.name || "Guest"}
      {user ? (
              <button
                onClick={handleLogout}
                className="text-red-600 font-semibold text-left"
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="font-medium text-blue-600">
                Login
              </Link>
            )}
      </div>
    </div>
  );
}
