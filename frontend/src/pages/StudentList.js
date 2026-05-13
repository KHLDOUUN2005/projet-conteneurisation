import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function StudentList() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    api.get('/students')
      .then(response => setStudents(response.data))
      .catch(error => console.error('Error fetching students:', error));
  };

  const deleteStudent = (id) => {
    api.delete(`/students/${id}`)
      .then(() => fetchStudents())
      .catch(error => console.error('Error deleting student:', error));
  };

  const getAverage = (grades) => {
    if (!grades || grades.length === 0) return null;
    const sum = grades.reduce((acc, g) => acc + g.gradeValue, 0);
    return sum / grades.length;
  };

  const getRowColor = (grades) => {
    const avg = getAverage(grades);
    if (avg === null) return 'white';
    return avg > 10 ? '#c8f7c5' : '#f7c5c5';
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Students</h1>
      <button onClick={() => navigate('/add-student')}>
        Add Student
      </button>
      <table border="1" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Created At</th>
            <th>Average</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id} style={{ backgroundColor: getRowColor(student.grades) }}>
              <td
                style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}
                onClick={() => navigate(`/students/${student.id}/grades`)}
              >
                {student.name}
              </td>
              <td>{student.dateOfBirth}</td>
              <td>{new Date(student.createdAt).toLocaleString()}</td>
              <td>{getAverage(student.grades) !== null ? getAverage(student.grades).toFixed(2) : 'No grades'}</td>
              <td>
                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;