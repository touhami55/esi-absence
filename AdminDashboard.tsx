
import React, { useState } from 'react';
import { AcademicYear, Track, Student, AbsenceRecord } from '../types';
import { ACADEMIC_YEARS, TRACKS } from '../constants';
import StudentTable from './StudentTable';

interface AdminDashboardProps {
  students: Student[];
  setStudents: (students: Student[]) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ students, setStudents }) => {
  const [selectedYear, setSelectedYear] = useState<AcademicYear | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [manualName, setManualName] = useState('');

  // Filter students for the current view
  const filteredStudents = students.filter(
    (s) => s.year === selectedYear && s.track === selectedTrack
  );

  const generatePassword = () => Math.random().toString(36).slice(-6).toUpperCase();

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedYear || !selectedTrack) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const bstr = event.target?.result;
      // @ts-ignore - XLSX is loaded via CDN in index.html
      const workbook = window.XLSX.read(bstr, { type: 'binary' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      // @ts-ignore
      const data = window.XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];

      const newStudentsFromExcel: Student[] = data
        .filter(row => row[0] && row[0].toString().trim() !== '')
        .map((row) => ({
          id: Math.random().toString(36).substr(2, 9),
          name: row[0].toString().trim(),
          password: generatePassword(),
          year: selectedYear,
          track: selectedTrack,
          absences: [],
        }));

      if (newStudentsFromExcel.length === 0) {
        alert("Aucune donnée trouvée dans le fichier. Assurez-vous que les noms sont dans la première colonne.");
        return;
      }

      // Combine with existing students from other years/tracks
      const otherStudents = students.filter(
        (s) => s.year !== selectedYear || s.track !== selectedTrack
      );
      setStudents([...otherStudents, ...newStudentsFromExcel]);
      alert(`${newStudentsFromExcel.length} étudiants importés avec succès.`);
    };
    reader.readAsBinaryString(file);
    e.target.value = ''; // Reset input
  };

  const handleAddStudentManually = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedYear || !selectedTrack || !manualName.trim()) {
      alert("Veuillez remplir le nom et sélectionner Année/Filière.");
      return;
    }
    const newStudent: Student = {
      id: Math.random().toString(36).substr(2, 9),
      name: manualName.trim(),
      password: generatePassword(),
      year: selectedYear,
      track: selectedTrack,
      absences: [],
    };
    setStudents([...students, newStudent]);
    setManualName('');
    alert(`Étudiant ${newStudent.name} ajouté.`);
  };

  const removeStudent = (id: string) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet étudiant ?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const addAbsence = (studentId: string, hours: number, isJustified: boolean, reason: string) => {
    setStudents(students.map(s => {
      if (s.id === studentId) {
        const newAbsence: AbsenceRecord = {
          id: Math.random().toString(36).substr(2, 9),
          date: new Date().toLocaleDateString('fr-FR'),
          hours,
          isJustified,
          reason
        };
        return { ...s, absences: [...s.absences, newAbsence] };
      }
      return s;
    }));
  };

  const deleteAbsence = (studentId: string, absenceId: string) => {
    setStudents(students.map(s => {
      if (s.id === studentId) {
        return { ...s, absences: s.absences.filter(a => a.id !== absenceId) };
      }
      return s;
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Selection Area */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <section className="bg-white p-8 rounded-3xl shadow-xl border border-gray-50">
          <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center">
            <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center mr-3 font-black text-xs">01</span>
            Choisir la promotion
          </h3>
          <div className="flex flex-col space-y-2">
            {ACADEMIC_YEARS.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`text-left px-6 py-4 rounded-2xl border-2 transition-all font-bold ${
                  selectedYear === year 
                    ? 'border-blue-600 bg-blue-50 text-blue-700' 
                    : 'border-transparent bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </section>

        <section className={`bg-white p-8 rounded-3xl shadow-xl border border-gray-50 transition-all ${!selectedYear ? 'opacity-30 grayscale pointer-events-none' : 'opacity-100'}`}>
          <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center">
            <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center mr-3 font-black text-xs">02</span>
            Choisir la filière
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {TRACKS.map((track) => (
              <button
                key={track}
                onClick={() => setSelectedTrack(track)}
                className={`px-6 py-4 rounded-2xl border-2 transition-all font-black text-sm uppercase tracking-widest ${
                  selectedTrack === track 
                    ? 'border-blue-600 bg-blue-50 text-blue-700' 
                    : 'border-transparent bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Main Content Area */}
      {selectedYear && selectedTrack ? (
        <div className="space-y-8 animate-in fade-in duration-700">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl relative overflow-hidden">
            <div className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black rounded-lg uppercase tracking-widest">{selectedYear}</span>
                  <span className="px-3 py-1 bg-gray-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest">{selectedTrack}</span>
                </div>
                <h2 className="text-4xl font-black text-gray-900 leading-none tracking-tighter uppercase">Fiches Étudiantes</h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <form onSubmit={handleAddStudentManually} className="flex flex-1 gap-2">
                  <input 
                    type="text" 
                    placeholder="Nom complet de l'élève..." 
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    className="flex-grow px-5 py-3.5 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none font-bold text-gray-700"
                  />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-100 transition-all active:scale-95">
                    Ajouter
                  </button>
                </form>

                <label className="cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-100 transition-all active:scale-95 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                  Importer .XLSX
                  <input type="file" accept=".xlsx, .xls" onChange={handleExcelUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-50 overflow-hidden">
             <StudentTable 
              students={filteredStudents} 
              onRemove={removeStudent}
              onAddAbsence={addAbsence}
              onDeleteAbsence={deleteAbsence}
              isAdmin={true}
            />
          </div>
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 shadow-inner">
          <div className="bg-gray-50 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-xl font-black text-gray-300 uppercase tracking-widest">Configuration Requise</h3>
          <p className="text-gray-300 mt-2 font-bold text-sm max-w-xs mx-auto uppercase">Veuillez sélectionner une section pour charger les dossiers académiques.</p>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
