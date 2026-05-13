import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

function StudentGrades() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [grades, setGrades] = useState([]);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    api.get(`/students/${id}`)
      .then(response => setStudent(response.data))
      .catch(error => console.error(error));

    fetchGrades();
  }, [id]);

  const fetchGrades = () => {
    api.get(`/students/${id}/grades`)
      .then(response => setGrades(response.data))
      .catch(error => console.error(error));
  };

  const deleteGrade = (gradeId) => {
    api.delete(`/students/grades/${gradeId}`)
      .then(() => fetchGrades())
      .catch(error => console.error(error));
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate('/')}>← Back</button>
      <h1>{student ? student.name : 'Loading...'}'s Grades</h1>
      <button onClick={() => navigate(`/students/${id}/add-grade`)}>
        Add Grade
      </button>
      <table border="1" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Course</th>
            <th>Grade</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {grades.map(grade => (
            <tr key={grade.id} style={{ backgroundColor: grade.gradeValue > 10 ? '#c8f7c5' : '#f7c5c5' }}>
              <td>{grade.courseName}</td>
              <td>{grade.gradeValue}</td>
              <td>
                <button onClick={() => deleteGrade(grade.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentGrades;