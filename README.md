# Sign Up / Sign In Authentication System

A full-stack user authentication system built with the MERN stack, allowing users to securely register and log in.

## Features
- User registration (sign up) with input validation
- Secure password hashing and salting using bcrypt
- JWT-based authentication for login sessions
- RESTful API built with Express.js
- MongoDB used for storing user data

## Tech Stack
**Frontend:** React
**Backend:** Node.js, Express.js
**Database:** MongoDB
**Auth:** JWT for authentication, bcrypt for password hashing (with salting)

## How It Works
1. User visits the sign-up page and creates an account with email and password.
2. The password is hashed using bcrypt (with a random salt) before being stored in MongoDB.
3. On sign-in, the entered password is compared against the stored hash using bcrypt.
4. On successful login, a JWT token is issued for the authenticated session.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB (local or Atlas)

### Installation
\`\`\`bash
git clone [https://github.com/azvantatechnologies/signup-signin-system.git]
cd signup-signin-system
npm install
\`\`\`

### Run the project
\`\`\`bash
npm start
\`\`\`

## Status
This is a foundational authentication project focused on the core sign-up/sign-in flow. Planned improvements: fetching and displaying user data after login, and full deployment.

## Author
Abdullah Sabir
