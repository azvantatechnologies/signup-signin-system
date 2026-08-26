import React, { useState, useEffect } from 'react';
import './SignUp.css';   // same styling reuse

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    const token = localStorage.getItem('token');

    // Page load hote hi apna data fetch karo
    useEffect(() => {
        const fetchProfile = async () => {
            const response = await fetch('http://localhost:5000/profile', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setUser(data);
            setFormData({ name: data.name, email: data.email, password: '' });
            setLoading(false);
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError('');

        if (!isValidEmail(formData.email)) {
            setError('Please enter a valid email');
            return;
        }

        const body = { name: formData.name, email: formData.email };
        if (formData.password) {
            body.password = formData.password;   // sirf tab bhejo jab user ne likha ho
        }

        const response = await fetch('http://localhost:5000/profile', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.error || 'Update failed');
            return;
        }

        setUser(data);
        setIsEditing(false);
        setFormData({ ...formData, password: '' });   // password field khali kar do
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm('Are you sure? This cannot be undone.');
        if (!confirmDelete) return;

        await fetch('http://localhost:5000/profile', {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();   // logged-out state pe wapas bhej do
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>My Profile</h2>

                {!isEditing ? (
                    // ----- VIEW MODE -----
                    <>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <button onClick={() => setIsEditing(true)}>Edit Profile</button>
                        <button onClick={handleDelete} style={{ background: '#e02424', marginTop: '8px' }}>
                            Delete Account
                        </button>
                        <button onClick={handleLogout} style={{ background: '#666', marginTop: '8px' }}>
                            Logout
                        </button>
                    </>
                ) : (
                    // ----- EDIT MODE -----
                    <form className="auth-form" onSubmit={handleUpdate}>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="New password (leave blank to keep current)"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        {error && <p className="error-text">{error}</p>}
                        <button type="submit">Save</button>
                        <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Profile;