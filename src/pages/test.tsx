import { useState } from "react";
import { Container, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';


TestPage.route = {
path: '/test-page',
    menuLabel: 'Test',
    index: 11,
}
;

export default function TestPage() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
    let färg = "white";

    if (count > 0) {
        färg = "green";
    } else if (count < 0) {
        färg = "red";
    }

    return (
        <Container className="test-container" style={{ color: 'white' }}>
            <h1>React Lab</h1>

            <div className="knappar">
                <h4>Ordinarie</h4>
                <div className="hogersida">
                    
                <button 
                    className="btn btn-danger" 
                    onClick={() => setCount(count - 1)}
                    >
                    <i className="bi bi-dash-circle-fill"></i>
                </button>
                <p>{count}</p>
                <button 
                    className="btn btn-success" 
                    onClick={() => {
                        if (count < 10) {
                            setCount(count + 1);
                        }
                    }}
                    disabled={count === 10} // Här var felet – använd måsvingar!
                    >
                    <i className="bi bi-plus-circle-fill"></i>
                </button>
                </div>
            </div>

            <div className="mt-4">
                <Button variant="outline-warning" onClick={() => setCount(0)}>
                    Nollställ
                </Button>
            </div>

            <div className="namn">
                <input 
                    type="text" 
                    placeholder="Skriv ditt namn..." 
                    onChange={(e) => setName(e.target.value)} 
                />
                <p>Hej {name}!</p>
            </div>
        </Container>
    );
}