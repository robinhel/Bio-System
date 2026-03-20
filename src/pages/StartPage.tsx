import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Movie {
    id: number;
    Title: string;
    Description: string;
    Genre: string;
    AgeRating: number;
    Cover: string;
}

StartPage.route = {
    path: '/',
    menuLabel: 'Hem',
    index: 1
};

export default function StartPage() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetch('/api/movies')
            .then(res => res.json())
            .then(data => setMovies(data))
            .catch(error => console.error('Fel vid hämtning av filmer:', error))
    }, []);

    const filteredMovies = movies.filter(movie =>
        movie.Title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="start-page container py-5">
            <h1 id="textabovesearchbar" className="mb-4 text-center">Vilken film vill du se?</h1>

            <InputGroup className="mb-4">
                <Form.Control
                    placeholder="Sök efter en film..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </InputGroup>

            <div className="movies-grid row">
                {filteredMovies.map(movie => (
                    <Link to={`/movie-details/${movie.id}`} key={movie.id} className='movie-card col-md-4 mb-4 text-decoration-none'>
                        <div className="card h-100">
                            <img src={movie.Cover} className="card-img-top" alt={movie.Title} style={{ objectFit: 'cover', height: '250px' }} />
                            <div className="card-body text-center">
                                <h5 className="movie-title text-dark">{movie.Title}</h5>
                                <p className="movie-genre text-muted">{movie.Genre}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="SnacksButiken text-center mt-4">
                <Link to="/snacks">
                    <Button size='lg' className='snacks-btn'>
                        Bio-Baren
                    </Button>
                </Link>
            </div>
        </div>
    );
}
