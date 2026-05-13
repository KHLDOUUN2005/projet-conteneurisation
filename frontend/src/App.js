import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentList from './pages/StudentList';
import StudentGrades from './pages/StudentGrades';
import AddGrade from './pages/AddGrade';
import AddStudent from './pages/AddStudent';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id/grades" element={<StudentGrades />} />
        <Route path="/students/:id/add-grade" element={<AddGrade />} />
        <Route path="/add-student" element={<AddStudent />} />
      </Routes>
    </Router>
  );
}

export default App;