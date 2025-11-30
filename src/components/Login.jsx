import React, { useState } from 'react';

export default function Login({ onLogin }) {
    const [credentials, setCredentials] = useState({
        username: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Demo credentials (in production, this would be handled by a backend)
    const DEMO_USERS = [
        { username: 'demo', password: 'demo123', name: 'Demo User' },
        { username: 'john', password: 'john123', name: 'John Doe' },
        { username: 'admin', password: 'admin123', name: 'Admin User' },
    ];

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulate API call delay
        setTimeout(() => {
            const user = DEMO_USERS.find(
                (u) => u.username === credentials.username && u.password === credentials.password
            );

            if (user) {
                onLogin(user);
            } else {
                setError('Invalid username or password');
                setIsLoading(false);
            }
        }, 800);
    };

    const handleDemoLogin = () => {
        setCredentials({
            username: 'demo',
            password: 'demo123',
        });
    };

    return (
        <div className="login-container">
            <div className="login-card glass-card">
                <div className="login-header">
                    <h1 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
                        Welcome Back
                    </h1>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-2xl)' }}>
                        Sign in to access your loan application
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            className="form-input"
                            value={credentials.username}
                            onChange={handleChange}
                            placeholder="Enter your username"
                            required
                            autoComplete="username"
                            data-validation="required"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="form-input"
                            value={credentials.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                            autoComplete="current-password"
                            data-validation="required"
                        />
                    </div>

                    {error && (
                        <div className="form-error" style={{ marginBottom: 'var(--spacing-md)' }}>
                            ⚠ {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isLoading}
                        style={{ width: '100%', marginTop: 'var(--spacing-md)' }}
                    >
                        {isLoading ? (
                            <>
                                <span className="loading" /> Signing In...
                            </>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>

                <div style={{
                    marginTop: 'var(--spacing-xl)',
                    paddingTop: 'var(--spacing-xl)',
                    borderTop: '1px solid var(--color-divider)'
                }}>
                    <p style={{
                        color: 'var(--color-text-muted)',
                        fontSize: '0.875rem',
                        textAlign: 'center',
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        Demo Credentials:
                    </p>

                    <div className="demo-credentials">
                        <div className="demo-credential-item">
                            <strong>Username:</strong> demo | <strong>Password:</strong> demo123
                        </div>
                        <div className="demo-credential-item">
                            <strong>Username:</strong> john | <strong>Password:</strong> john123
                        </div>
                        <div className="demo-credential-item">
                            <strong>Username:</strong> admin | <strong>Password:</strong> admin123
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleDemoLogin}
                        className="btn btn-secondary"
                        style={{ width: '100%', marginTop: 'var(--spacing-md)' }}
                    >
                        Auto-fill Demo Credentials
                    </button>
                </div>

                <div style={{
                    marginTop: 'var(--spacing-lg)',
                    textAlign: 'center',
                    fontSize: '0.875rem',
                    color: 'var(--color-text-muted)'
                }}>
                    <p>
                        Don't have an account? <a href="#" style={{ color: 'var(--color-primary-light)' }}>Sign up</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
