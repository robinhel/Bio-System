Snacks.route = {
  path: "/snacks",
  index: 5
};

type Snack = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
};

const snacks: Snack[] = [
  { id: 1, name: "Cola", price: 25, description: "Kall läsk att njuta av under filmen.", image: "/images/cola.jpg" },
  { id: 2, name: "Fanta", price: 25, description: "Frisk apelsinsmak som piggar upp.", image: "/images/fanta.jpg" },
  { id: 3, name: "Sprite", price: 25, description: "Lätt och frisk lemon-lime läsk.", image: "/images/sprite.jpg" },
  { id: 4, name: "Redbull", price: 35, description: "Energidryck för extra energi.", image: "/images/redbull.jpg" },
];

import { Card } from "react-bootstrap";

export default function Snacks() {
  return (
    <div className="snacks-page container py-5">
      <h1 className="text-center mb-4">Välkommen till Bio-Baren</h1>
      <p className="text-center mb-5">Välj bland våra drycker</p>

      <div className="row">
        {snacks.map((snack) => (
          <div className="col-md-3 mb-4" key={snack.id}>
            <Card className="h-100 snack-card">
              <Card.Img
                variant="top"
                src={snack.image}
                alt={snack.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body className="text-center">
                <Card.Title>{snack.name}</Card.Title>
                <Card.Text>{snack.description}</Card.Text>
                <Card.Text className="fw-bold">{snack.price} kr</Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

