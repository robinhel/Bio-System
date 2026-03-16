import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';


RegisterPage.route = {
    path: '/register-page',
    index: 7,
};

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const navigate = useNavigate();

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault();

        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password, firstName, lastName }),
        });

        if (response.ok) {
            navigate('/login-page');
        }
    }

    return <>
        <div className="auth-page">
            <form onSubmit={handleRegister}>
                <h1 className="auth-title">Skapa Konto</h1>

                <p className="auth-label">E-post</p>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <p className="auth-label">Lösenord</p>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <p className="auth-label">Förnamn</p>
                <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />

                <p className="auth-label">Efternamn</p>
                <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                />

                <button type="submit" className="auth-btn">Skapa Konto</button>

                <Link className="auth-link" to="/login-page">
                    <button className="auth-btn">Har redan konto?</button>
                </Link>
            </form>
        </div>
    </>;
}