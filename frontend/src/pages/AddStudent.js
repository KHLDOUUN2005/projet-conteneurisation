import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function AddStudent() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');

  const handleSubmit = () => {
    api.post('/students', {
      name: name,
      dateOfBirth: dateOfBirth
    })
      .then(() => navigate('/'))
      .catch(error => console.error(error));
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate('/')}>← Back</button>
      <h1>Add Student</h1>
      <div>
        <label>Name: </label>
        <input value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div>
        <label>Date of Birth: </label>
        <input type="date" value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} />
      </div>
      <button onClick={handleSubmit}>Add Student</button>
    </div>
  );
}

export default AddStudent;