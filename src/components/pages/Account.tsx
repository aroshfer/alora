import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-header">
          <div>
            <p className="account-eyebrow">MY ACCOUNT</p>
            <h1>Your Account</h1>
            <p className="account-welcome">
              Welcome back, <strong>{user.fullName}</strong>
            </p>
          </div>

          <button type="button" className="logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="account-grid">
          <div className="account-card">
            <div className="account-card-head">
              <h3>Profile</h3>
            </div>

            <dl className="account-dl">
              <div>
                <dt>Username</dt>
                <dd>{user.username}</dd>
              </div>

              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>

              <div>
                <dt>Phone</dt>
                <dd>{user.phone || "Not set"}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
