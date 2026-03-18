import { useEffect, useState } from "react";
import { useAuth } from "../utils/AuthContext";
import "../../sass/profile.scss";

type Booking = {
    id: number;
    bookingNumber: string;
    startTime: string;
    totalPrice?: number;
};

BookingHistory.route = {
    path: "/booking-history",
    menuLabel: "Bokningshistorik",
    index: 12,
};

export default function BookingHistory() {
    const { user } = useAuth();
    const [upcoming, setUpcoming] = useState<Booking[]>([]);
    const [past, setPast] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadData() {
        if (!user?.id) {
            setLoading(false);
            return;
        }

        setLoading(true);
        setError("");

        try {
            const [uRes, pRes] = await Promise.all([
                fetch(`/api/bookings/upcoming/${user.id}`, { credentials: "include" }),
                fetch(`/api/bookings/past/${user.id}`, { credentials: "include" }),
            ]);

            const uData = await uRes.json();
            const pData = await pRes.json();

            setUpcoming(Array.isArray(uData) ? uData : []);
            setPast(Array.isArray(pData) ? pData : []);
        } catch {
            setError("Kunde inte hämta bokningar.");
        } finally {
            setLoading(false);
        }
    }

    async function cancelBooking(id: number) {
        if (!user?.id) return;

        await fetch(`/api/bookings/${id}/${user.id}`, {
            method: "DELETE",
            credentials: "include",
        });

        loadData();
    }

    useEffect(() => {
        loadData();
    }, [user?.id]);

    if (!user) return <p>Logga in för att se bokningar.</p>;
    if (loading) return <p>Laddar...</p>;
    if (error) return <p>{error}</p>;

    return (
        <section className="booking-history-page">
            <div className="booking-history-card">
                <h1 className="booking-history-title">Mina bokningar</h1>

                <div className="booking-history-columns">
                    <div className="booking-list">
                        <h2>Kommande bokningar</h2>
                        {upcoming.length === 0 ? (
                            <p className="booking-empty">Inga kommande bokningar.</p>
                        ) : (
                            <ul>
                                {upcoming.map((b) => (
                                    <li key={b.id} className="booking-item">
                                        <div className="booking-number">Bokning: {b.bookingNumber}</div>
                                        <div className="booking-time">
                                            Tid: {new Date(b.startTime).toLocaleString("sv-SE")}
                                        </div>
                                        <button
                                            className="cancel-btn"
                                            onClick={() => cancelBooking(b.id)}
                                        >
                                            Avboka
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="booking-list">
                        <h2>Gamla bokningar</h2>
                        {past.length === 0 ? (
                            <p className="booking-empty">Inga gamla bokningar.</p>
                        ) : (
                            <ul>
                                {past.map((b) => (
                                    <li key={b.id} className="booking-item">
                                        <div className="booking-number">Bokning: {b.bookingNumber}</div>
                                        <div className="booking-time">
                                            Tid: {new Date(b.startTime).toLocaleString("sv-SE")}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}