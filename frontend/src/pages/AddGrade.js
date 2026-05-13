import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

function AddGrade() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [courseName, setCourseName] = useState('');
  const [gradeValue, setGradeValue] = useState('');

  const handleSubmit = () => {
    api.post(`/students/${id}/grades`, {
      courseName: courseName,
      gradeValue: parseFloat(gradeValue)
    })
      .then(() => navigate(`/students/${id}/grades`))
      .catch(error => console.error(error));
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate(`/students/${id}/grades`)}>← Back</button>
      <h1>Add Grade</h1>
      <div>
        <label>Course Name:</label>
        <input value={courseName} onChange={e => setCourseName(e.target.value)} />
      </div>
      <div>
        <label>Grade Value:</label>
        <input type="number" value={gradeValue} onChange={e => setGradeValue(e.target.value)} />
      </div>
      <button onClick={handleSubmit}>Add Grade</button>
    </div>
  );
}

export default AddGrade;