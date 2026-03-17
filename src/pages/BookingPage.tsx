import { use, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Form } from 'react-bootstrap';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useContext } from "react";
import { useAuth } from "../utils/AuthContext";



BookingPage.route = {
    path: '/booking-page/:screeningId',
};

interface Movie {
    id: number;
    Title: string;
    Description: string;
    Genre: string;
    Cover: string;
    AgeRating: number;
}

interface Screening {
    id: number;
    movieId: number;
    theaterId: number;
    startTime: string;
    endTime: string;
}

interface users {
    email: string;
    userid: number;
}




export default function BookingPage() {

    const { screeningId } = useParams<{ screeningId: string }>();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const [screenings, setScreenings] = useState<Screening[]>([]);
    const [screening, setScreening] = useState<Screening | null>(null);

    const [show, setShow] = useState(true);
    const [adult, setAdult] = useState(1);
    const [pensioner, setPensioner] = useState(0);
    const [kid, setKid] = useState(0);
    const totalPrice = (adult * 140) + (pensioner * 120) + (kid * 80);

    const [occupiedSeatsIds, setOccupiedSeatsIds] = useState<any[]>([]); // alla stolar i salongen
    const [allSeats, setAllSeats] = useState<any[]>([]); // id på stolar som är bokade
    const bigTheater = [8, 9, 10, 10, 10, 10, 12, 12];
    const smallTheater = [6, 8, 9, 10, 10, 12];
    const [email, setEmail] = useState("");
    const[showLimitWarning, setShowLimitWarning] = useState(false);
    const [maxSeatsWarning, setMaxSeatsWarning] = useState(false);
    const [selectedTime, setSelectedTime] = useState<string[]>([]);
    const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

    const addAdult = () => {
        if (adult + pensioner + kid < 8) {
            setAdult(adult + 1);
        }
        else {
            setShowLimitWarning(true);
            setTimeout(() => setShowLimitWarning(false), 3000);
        }


    }


    const subAdult = () => {
        if (adult > 0) {
            setAdult(adult - 1);
        }
    }

    const addPensioner = () => {
        if (adult + pensioner + kid < 8) {
            setPensioner(pensioner + 1);
        }
        else {
            setShowLimitWarning(true);
            setTimeout(() => setShowLimitWarning(false), 3000);
        }

    }
    const subPensioner = () => {
        if (pensioner > 0) {
            setPensioner(pensioner - 1);
        }
    }

    const addKid = () => {
        if (adult + pensioner + kid < 8) {
            setKid(kid + 1);
        }
        else {
            setShowLimitWarning(true);
            setTimeout(() => setShowLimitWarning(false), 3000);
        }

    }
    const subKid = () => {
        if (kid > 0) {
            setKid(kid - 1);
        }
    }
    const isMaxReached = (adult + pensioner + kid) >= 8;


    const resetTickets = () => {
        setAdult(1);
        setKid(0);
        setPensioner(0);
        setSelectedSeats([]);
    };
    const handleConfirm = async () => {
        const ticketsToAssign = [ // så att vi kan spara rätt typ och pris för olika biljetttyper beroende på vilken man valt
            ...Array(adult).fill({ type: 'adult', price: 140 }),
            ...Array(pensioner).fill({ type: 'senior', price: 100 }),
            ...Array(kid).fill({ type: 'child', price: 60 })
        ];

        const bookingData = {
            userId: user ? user.id : null,
            screeningId: parseInt(screeningId || "0"),
            totalPrice: totalPrice,
            email: email
        };

        const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });

        if (res.ok) {
            const savedBooking = await res.json();
            console.log("backend svarar:", savedBooking);  // felsökning

            const newId = savedBooking.id;


            if (newId === undefined || newId === null) {
                alert("Kunde inte hämta bokningsID från servern.");
                return;
            }

            
            for (let i = 0; i < selectedSeats.length; i++) {
                await fetch('/api/bookingSeats', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        bookingId: newId,
                        seatId: (selectedSeats[i]),
                        ticketType: ticketsToAssign[i].type,
                        price: ticketsToAssign[i].price
                    })
                });
            }
            
            await fetch(`/api/bookings/${newId}/send-confirmation`, {
                method: "POST",
            });

            navigate(`/bookingconfirmation/${newId}`, {
                state: {
                    selectedSeats: selectedSeats,
                    selectedDate: selectedDate
                }
            });

        } else {
            alert("Kunde inte spara bokningen.");
        }
    };



    useEffect(() => {
        if (!screeningId) return;

        fetch(`/api/screenings/${screeningId}`)
            .then(res => res.json())
            .then(screeningData => {
                console.log("Hämtad screening:", screeningData);
                setScreening(screeningData);
                setSelectedDate(screeningData.startTime.split(' ')[0]);
                fetch(`/api/movies/${screeningData.movieId}`)
                    .then(res => res.json())
                    .then(movieData => {
                        setMovie(movieData);
                    });
            });
    }, [screeningId]);


    useEffect(() => {
        async function loadSeats() {
            /* setOccupiedSeatsIds([]); */ // nullar gamla sätes id:en

            const screeningRes = await fetch(`/api/screenings/${screeningId}`);
            const screeningData = await screeningRes.json();
            const chosenTheaterid = screeningData.theaterId;

            const res1 = await fetch(`/api/seats?theaterId=${chosenTheaterid}`);
            setAllSeats(await res1.json());

            const res2 = await fetch(`/api/occupiedSeats/${screeningId}`);
            const data = await res2.json();
            setOccupiedSeatsIds(data.map((item: any) => item.seatId));
        }
        if (screeningId) {
            loadSeats();
            
            const interval = setInterval(() => {
                loadSeats();
            }, 5000);

            return() => clearInterval(interval);
        }
    }, [screeningId])

    useEffect(() => {
        if (movie?.id) {
            fetch(`/api/screenings/movie/${movie.id}`)

                .then(res => res.json())

                .then(data => {
                    //console.log("SCREENINGS DATA:", data);
                    setScreenings(data);
                })

        }
    }, [movie?.id])
    const totalTickets = adult + pensioner + kid;

    const handleSeatClick = (seatId: number) => {
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId))
        }
        else if (selectedSeats.length < totalTickets) {
            setSelectedSeats([...selectedSeats, seatId]);
        }
        else {
            setMaxSeatsWarning(true);
            setTimeout(() => setMaxSeatsWarning(false), 3000);
        }
    }



    const movieScreenings = screenings.filter(
        s => s.movieId === Number(movie?.id)
    );
    const dates = [...new Set(
        movieScreenings.map(s => s.startTime.split(" ")[0])
    )];

    return (
        <>
         {/* =============== ALERTS ====================  */}
        {showLimitWarning && (
            <div className="position-fixed start-0 end-0 d-flex justify-content-center" style={{ zIndex: 9999, top: '10%' }}>
                <Alert 
                    variant="danger" 
                    onClose={() => setShowLimitWarning(false)} 
                    dismissible
                    className="shadow-lg"
                    style={{ minWidth: '300px' }}
                >
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    Max 8 biljetter per bokning.
                </Alert>
            </div>
        )}
        {maxSeatsWarning && (
            <div className="position-fixed start-0 end-0 d-flex justify-content-center" style={{ zIndex: 9999, top: '10%' }}>
                <Alert 
                    variant="danger" 
                    onClose={() => setMaxSeatsWarning(false)} 
                    dismissible
                    className="shadow-lg"
                    style={{ minWidth: '300px' }}
                >
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {totalTickets === 1 ? `Du har endast valt ${totalTickets} biljett. Lägg till fler biljetter för att boka fler platser.` : `Du har endast valt ${totalTickets} biljetter. Lägg till fler biljetter för att boka fler platser.`}
                </Alert>
            </div>
        )}
        {/* =============== ALERTS END ====================  */}
            <div className="booking-page">
                            <h1>Bokning för {movie?.Title}</h1>
                <div className="bookingdetail">
                    <div className="theater-layout">
                        <div className="theater-screen">
                            <p>SKÄRMEN</p>
                        </div>
                        <div className="seating-grid">
                            {(() => {
                                let offset = 0;
                                 const seatsPerRow = screening?.theaterId === 2 ? smallTheater : bigTheater; // om theaterid är 2 kör smallTheater variablen om inte 2 kör bigTheater
                                    return seatsPerRow.map((numSeats, rowIndex) => {
                                    const rowSeats = allSeats.slice(offset, offset + numSeats);
                                    offset += numSeats;

                                    return (
                                        <div key={`row-${rowIndex}`} className="seat-row">
                                            {rowSeats.map((seat: any) => {
                                                const isOccupied = occupiedSeatsIds.includes(seat.id);
                                                const isSelected = selectedSeats.includes(seat.id);

                                                return (
                                                    <label key={seat.id} className={`seats ${isOccupied ? 'occupied' : ''}`}>
                                                        <input
                                                            type="checkbox"
                                                            className="Visually-hidden"
                                                            checked={isSelected}
                                                            onChange={() => handleSeatClick(seat.id)}
                                                            disabled={totalTickets === 0 || isOccupied}
                                                        />
                                                        <span>
                                                            <i className="bi bi-person-check check-icon fs-4"></i>
                                                            <i className="bi bi-person-fill-x remove-icon fs-4"></i>
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    );
                                });
                            })()}
                        </div>

                    </div>
                    <img src={movie?.Cover} alt={movie?.Title} className="booking-poster" />
                </div>



                <div className="details-tickets-card">
                    <h1>Datum</h1>
                    <div className="details-date-row">
                        {dates.map(date => {
                            const d = new Date(date);
                            const dayName = d.toLocaleDateString("sv-SE", { weekday: "long" });
                            const dayNum = d.toLocaleDateString("sv-SE", { day: "numeric", month: "long" });

                            return (
                                <button
                                    key={date}
                                    className={`date-button ${selectedDate === date ? "active" : ""}`}
                                    onClick={() => setSelectedDate(date)}
                                >
                                    {dayName} <br /> {dayNum}
                                </button>
                            );
                        })}
                    </div>
                </div>
                        {selectedDate && (
                            <div className="details-times">
                                <h1>Tider</h1>
        
                                <div className="details-time-slots">
                                    {movieScreenings.map(screening => {
        
                                        if (screening.movieId !== Number(movie?.id)) return null;
        
                                        const dateKey = screening.startTime.split(" ")[0];
        
                                        if (dateKey !== selectedDate) return null;
        
                                        const start = new Date(screening.startTime);
                                        const end = new Date(screening.endTime);
        
                                        const timeSpan =
                                            start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
                                            " - " +
                                            end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        
                            return (
                                <Link
                                    key={screening.id}
                                    to={`/booking-page/${screening.id}`}
                                    className={`details-time-button ${parseInt(screeningId || "0") === screening.id ? "active" : ""}`}
                                >
                                    <span className="details-salong">
                                        Salong {screening.theaterId}
                                    </span>
                                    <span className="details-time">
                                        {timeSpan}
                                    </span>
                                </Link>
                            );
                                    })}
                                </div>
                            </div>
        
                        )}

                <div className="ticket-selector">
                    <h1>Välj biljetter</h1>
                    <div className="category">
                        <span>Vuxen</span>
                        <div className="ticketamount">
                            <button onClick={subAdult}>
                                <i className="bi bi-dash-circle-fill"></i>
                            </button>
                            <p>{adult}</p>
                            <button onClick={addAdult} className="plusbutton">
                                <i className="bi bi-plus-circle-fill"></i>
                            </button>
                        </div>
                    </div>
                    <div className="category">
                        <span>Pensionär (65+ år)</span>
                        <div className="ticketamount">
                            <button onClick={subPensioner}>
                                <i className="bi bi-dash-circle-fill"></i>
                            </button>
                            <p>{pensioner}</p>
                            <button onClick={addPensioner} className="plusbutton">
                                <i className="bi bi-plus-circle-fill"></i>
                            </button>
                        </div>
                    </div>
                    <div className="category">
                        <span>Barn (0-15 år)</span>
                        <div className="ticketamount">
                            <button onClick={subKid}>
                                <i className="bi bi-dash-circle-fill"></i>
                            </button>
                            <p>{kid}</p>
                            <button onClick={addKid} className="plusbutton">
                                <i className="bi bi-plus-circle-fill"></i>
                            </button>
                        </div>
                    </div>
                    <div className="resetButton">
                        <Button onClick={resetTickets}>Återställ</Button>
                    </div>
                </div>
                <div className="entermail">
                    <Alert show={show} variant="success">
                        <Alert.Heading>Biljettleverans</Alert.Heading>
                        <p id="biljettinfo">För biljetter och bokningsbekräftelse.</p>
                        <hr />
                        <Form>
                            <Form.Group className="mb-3" controlId="formBasicEmail">
                                <Form.Label>Email address</Form.Label>
                                <Form.Control className="inputmail"
                                    type="email"
                                    placeholder="Ange emailadress..."
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)} />
                                <Form.Text className="text-muted biljettermail">
                                    Vi skickar biljetterna till denna mail.
                                </Form.Text>
                            </Form.Group>
                        </Form>
                    </Alert>
                </div>
                <div className="bookinginformation">
                    <Alert show={show} variant="success">
                        <Alert.Heading>Bokningssammanfattning</Alert.Heading>
                        <hr />
                        <div className="ticket-list">
                            {adult > 0 && <p>🎟️ {adult} Vuxen</p>}
                            {pensioner > 0 && <p>🎟️ {pensioner} Pensionär</p>}
                            {kid > 0 && <p>🎟️ {kid} Barn</p>}
                        </div>
                        <p>📍 {selectedSeats.length > 0 ? ` Valda platser: ${selectedSeats.join(", ")} ` : "Inga valda platser."}</p>
                        <p>Salong: {screening?.theaterId}</p>
                        <p> {totalPrice > 0 && `💵 ${totalPrice}kr`} (betalning sker på plats) </p>

                        {screening && (
                            <>
                                <p>📅 {screening.startTime.split("T")[0]}</p>
                                <p>
                                    🕒 {new Date(screening.startTime).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit"
                                    })}
                                </p>
                            </>
                        )}
                        <hr />
                        <div className="d-flex justify-content-end">
                        </div>
                    </Alert>
                    {!show && <Button onClick={() => setShow(true)}>Öppna mig</Button>}
                </div>
                <div className="confirm-booking">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={handleConfirm}

                        disabled={selectedSeats.length !== totalTickets || totalTickets === 0}>
                        Bekräfta bokning
                    </Button>
                </div>
            </div>
        </>
    );

}