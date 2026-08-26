import React, { useState } from 'react';
import SignUp from './SignUp';
import SignIn from './SignIn';
import Profile from './Profile';

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [showSignUp, setShowSignUp] = useState(false);

  // Agar logged in hai (token maujood hai), Profile dikhao
  if (token) {
    return <Profile />;
  }

  // Warna SignIn ya SignUp dikhao, switch karne ka button ke saath
  return (
    <div>
      {showSignUp ? <SignUp /> : <SignIn />}
      <p style={{ textAlign: 'center' }}>
        {showSignUp ? (
          <>Already have an account? <button onClick={() => setShowSignUp(false)}>Sign In</button></>
        ) : (
          <>Don't have an account? <button onClick={() => setShowSignUp(true)}>Sign Up</button></>
        )}
      </p>
    </div>
  );
};

export default App;