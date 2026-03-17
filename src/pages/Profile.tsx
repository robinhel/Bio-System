import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import "../../sass/profile.scss";

Profile.route = {
    path: "/Profile",
    menuLabel: "Profile",
    index: 11,
};

export default function Profile() {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Okänd användare";
    const initials = `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase() || "U";

    async function handleLogout() {
        try {
            setIsLoggingOut(true);
            await fetch("/api/login", { method: "DELETE", credentials: "include" });
            setUser(null);
            navigate("/login-page");
        } finally {
            setIsLoggingOut(false);
        }
    }

    return (
        <section className="profile-page">
            <div className="profile-card">
                <div className="profile-card__header">
                    <div className="profile-avatar" aria-label="Profilikon">
                        <i className="bi bi-person-fill" aria-hidden="true"></i>
                    </div>
                    <div>
                        <h1 className="profile-title">Min profil</h1>
                    </div>
                </div>

                <div className="profile-grid">
                    <div className="profile-field">
                        <span className="profile-field__label">Namn</span>
                        <span className="profile-field__value">{fullName}</span>
                    </div>

                    <div className="profile-field">
                        <span className="profile-field__label">E-post</span>
                        <span className="profile-field__value">{user?.email}</span>
                    </div>
                </div>
                <div className="profile-actions profile-actions--split">

                    <Link className="unbook-btn" to="/CancelBooking.tsx">
                        <button className="auth-btn">Avboka</button>
                    </Link>

                    <Link className="unbook-btn" to="/BookingHistory.tsx">
                        <button className="auth-btn">booking historik</button>
                    </Link>


                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                    >
                        {isLoggingOut ? "Loggar ut..." : "Logga ut"}
                    </button>
                </div>
            </div>
        </section>
    );
}