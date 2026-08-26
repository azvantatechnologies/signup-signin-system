// import React, { useState } from 'react';
// import { useEffect } from 'react';

// const Cal = () => {
//     const [users, setUsers] = useState([])
//     const [loading, setLoading] = useState(true)
//     useEffect(() => {
//         const fetchUsers = async () => {
//             const response = await fetch('http://localhost:5000/users');
//             const data = await response.json();
//             setUsers(data);
//             setLoading(false);
//         };

//         fetchUsers();
//     }, []);

//     const handleDelete = async (id) =>{
//         await fetch (`http://localhost:5000/users/${id}`,{method : 'DELETE'})
//         setUsers(users.filter(user => user._id !== id))
//     }

//     const handleUpdate = async (id) => {
//         const newName = prompt('Enter new name:');
//         if(!newName) return;
//         let newEmail = prompt('Enter new email:');
//         while(newEmail && !newEmail.includes('@')){
//             newEmail = prompt('Invalid email! Please enter a valid email (must contain @):');
//         }

//         const response = await fetch(`http://localhost:5000/users/${id}`,{
//             method:'PUT',
//             headers:{'Content-Type' : 'application/json'},
//             body: JSON.stringify({ name : newName , email:newEmail })
//         })
//         const updatedUser = await response.json();

//         setUsers(users.map(user=>
//             user._id === id ? updatedUser : user
//         ));
//     };

//     return (
//         <div>
//             {loading ? <p>Loading</p> : (
//                 <ul>
//                     {users.map(user => (
//                         <li style={{textDecoration:'none'}} key={user._id}>name : {user.name}
//                         <br />
//                         Email : {user.email}
//                         <br />
//                         <button onClick={()=> handleUpdate(user._id)} >Edit</button>
//                         <br />
//                         <button onClick={()=> handleDelete(user._id) }>Delete</button>
//                         </li>                    
//                     ))}
//                 </ul>
//             )}
//         </div>
//     );
// };


// export default Cal;


// import React, { useState, useEffect } from 'react';

// const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// const Cal = () => {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);

//     // kaunsa user abhi edit mode mein hai (null matlab koi nahi)
//     const [editingUserId, setEditingUserId] = useState(null);

//     // edit form ke andar ki values yahan store hongi
//     const [editName, setEditName] = useState('');
//     const [editEmail, setEditEmail] = useState('');
//     const [formError, setFormError] = useState('');

//     useEffect(() => {
//         const fetchUsers = async () => {
//             const response = await fetch('http://localhost:5000/users');
//             const data = await response.json();
//             setUsers(data);
//             setLoading(false);
//         };

//         fetchUsers();
//     }, []);

//     const handleDelete = async (id) => {
//         await fetch(`http://localhost:5000/users/${id}`, { method: 'DELETE' });
//         setUsers(users.filter(user => user._id !== id));
//     };

//     // Edit button dabane par form khulta hai, current values pre-fill ho jati hain
//     const startEditing = (user) => {
//         setEditingUserId(user._id);
//         setEditName(user.name);
//         setEditEmail(user.email);
//         setFormError('');
//     };

//     const cancelEditing = () => {
//         setEditingUserId(null);
//         setEditName('');
//         setEditEmail('');
//         setFormError('');
//     };

//     const handleUpdateSubmit = async (e, id) => {
//         e.preventDefault(); // page reload rokne ke liye (form submit ka default behavior)

//         const trimmedName = editName.trim();
//         const trimmedEmail = editEmail.trim();

//         if (!trimmedName) {
//             setFormError('Name cannot be empty');
//             return;
//         }

//         if (!isValidEmail(trimmedEmail)) {
//             setFormError('Please enter a valid email address');
//             return;
//         }

//         try {
//             const response = await fetch(`http://localhost:5000/users/${id}`, {
//                 method: 'PUT',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ name: trimmedName, email: trimmedEmail })
//             });

//             if (!response.ok) {
//                 const errData = await response.json();
//                 setFormError(errData.error || 'Update failed');
//                 return;
//             }

//             const updatedUser = await response.json();
//             setUsers(users.map(user =>
//                 user._id === id ? updatedUser : user
//             ));
//             cancelEditing(); // form band karo success ke baad
//         } catch (err) {
//             console.error(err);
//             setFormError('Something went wrong. Please try again.');
//         }
//     };

//     return (
//         <div style={{ maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
//             <h2>Users</h2>
//             {loading ? <p>Loading...</p> : (
//                 <ul style={{ listStyle: 'none', padding: 0 }}>
//                     {users.map(user => (
//                         <li
//                             key={user._id}
//                             style={{
//                                 border: '1px solid #ccc',
//                                 borderRadius: '8px',
//                                 padding: '12px',
//                                 marginBottom: '10px'
//                             }}
//                         >
//                             {editingUserId === user._id ? (
//                                 // ----- EDIT MODE: form dikhao -----
//                                 <form onSubmit={(e) => handleUpdateSubmit(e, user._id)}>
//                                     <div style={{ marginBottom: '8px' }}>
//                                         <label>
//                                             Name:{' '}
//                                             <input
//                                                 type="text"
//                                                 value={editName}
//                                                 onChange={(e) => setEditName(e.target.value)}
//                                                 autoFocus
//                                             />
//                                         </label>
//                                     </div>
//                                     <div style={{ marginBottom: '8px' }}>
//                                         <label>
//                                             Email:{' '}
//                                             <input
//                                                 type="email"
//                                                 value={editEmail}
//                                                 onChange={(e) => setEditEmail(e.target.value)}
//                                             />
//                                         </label>
//                                     </div>

//                                     {formError && (
//                                         <p style={{ color: 'red', margin: '4px 0' }}>{formError}</p>
//                                     )}

//                                     <button type="submit">Save</button>{' '}
//                                     <button type="button" onClick={cancelEditing}>Cancel</button>
//                                 </form>
//                             ) : (
//                                 // ----- VIEW MODE: normal text dikhao -----
//                                 <>
//                                     <p style={{ margin: '4px 0' }}>Name: {user.name}</p>
//                                     <p style={{ margin: '4px 0' }}>Email: {user.email}</p>
//                                     <button onClick={() => startEditing(user)}>Edit</button>{' '}
//                                     <button onClick={() => handleDelete(user._id)}>Delete</button>
//                                 </>
//                             )}
//                         </li>
//                     ))}
//                 </ul>
//             )}
//         </div>
//     );
// };

// export default Cal;