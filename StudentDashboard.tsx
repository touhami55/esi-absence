
import React, { useState } from 'react';
import { Student } from '../types';
import StudentTable from './StudentTable';

interface StudentDashboardProps {
  currentStudentId: string;
  allStudents: Student[];
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ currentStudentId, allStudents }) => {
  const currentStudent = allStudents.find(s => s.id === currentStudentId);
  
  // Filter classmates (same year, same track)
  const classmates = allStudents.filter(s => 
    s.year === currentStudent?.year && s.track === currentStudent?.track
  );

  const totalAbsences = currentStudent?.absences.reduce((acc, curr) => acc + curr.hours, 0) || 0;
  const justifiedAbsences = currentStudent?.absences.filter(a => a.isJustified).reduce((acc, curr) => acc + curr.hours, 0) || 0;
  const unjustifiedAbsences = totalAbsences - justifiedAbsences;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
          <div className="bg-blue-100 p-3 rounded-xl mr-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Absences</p>
            <p className="text-2xl font-bold text-gray-900">{totalAbsences} Heures</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
          <div className="bg-green-100 p-3 rounded-xl mr-4">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Justifiées</p>
            <p className="text-2xl font-bold text-gray-900">{justifiedAbsences} Heures</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
          <div className="bg-red-100 p-3 rounded-xl mr-4">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Non-Justifiées</p>
            <p className="text-2xl font-bold text-gray-900">{unjustifiedAbsences} Heures</p>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Liste des étudiants</h2>
            <p className="text-gray-500">Classe : {currentStudent?.year} - {currentStudent?.track}</p>
          </div>
        </div>

        <StudentTable 
          students={classmates} 
          isAdmin={false} 
          highlightedStudentId={currentStudentId}
        />
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
        <div className="flex items-start">
          <div className="p-2 bg-blue-100 rounded-lg mr-4">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <h4 className="font-bold text-blue-900">Note d'information</h4>
            <p className="text-blue-700 text-sm mt-1">
              Si vous constatez une erreur dans votre décompte d'absences, veuillez contacter l'administration de l'ESI avec vos justificatifs (certificat médical, convocation, etc.) dans un délai de 48 heures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
