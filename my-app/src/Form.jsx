import React, { useState } from 'react';

const Form = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.email.includes('@')) {
            console.log('Invalid email');
            return;
        }
        
        const response = await fetch('http://localhost:5000/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        console.log('Server response:', data);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='Enter your name' value={formData.name} onChange={handleChange} />
                <input type="email" name='email' placeholder='Enter your email' value={formData.email} onChange={handleChange} />
                {/* <input type="password" name='password' placeholder='Enter your password' value={formData.password} onChange={handleChange} /> */}
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}
export default Form;