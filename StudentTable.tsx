
import React, { useState } from 'react';
import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  onRemove?: (id: string) => void;
  onAddAbsence?: (id: string, hours: number, justified: boolean, reason: string) => void;
  onDeleteAbsence?: (studentId: string, absenceId: string) => void;
  isAdmin: boolean;
  highlightedStudentId?: string;
}

const StudentTable: React.FC<StudentTableProps> = ({ 
  students, 
  onRemove, 
  onAddAbsence, 
  onDeleteAbsence,
  isAdmin,
  highlightedStudentId 
}) => {
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(null);
  const [absForm, setAbsForm] = useState({ hours: '', justified: false, reason: '' });

  const getTotalHours = (s: Student) => s.absences.reduce((acc, curr) => acc + curr.hours, 0);

  const handleAddAbsenceSubmit = (studentId: string) => {
    const hours = parseInt(absForm.hours);
    if (!hours || hours <= 0) {
      alert("Veuillez entrer un nombre d'heures valide.");
      return;
    }
    onAddAbsence?.(studentId, hours, absForm.justified, absForm.reason || "Non spécifié");
    setAbsForm({ hours: '', justified: false, reason: '' });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-[0.2em] font-black border-b border-gray-100">
            <th className="px-8 py-6">Étudiant</th>
            <th className="px-8 py-6">Identifiant</th>
            <th className="px-8 py-6 text-center">Absences</th>
            <th className="px-8 py-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {students.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-8 py-20 text-center">
                <p className="text-gray-400 font-medium italic">Aucune donnée disponible pour cette section.</p>
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <React.Fragment key={student.id}>
                <tr className={`group hover:bg-blue-50/30 transition-all ${highlightedStudentId === student.id ? 'bg-blue-50/50' : ''}`}>
                  <td className="px-8 py-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 text-blue-600 flex items-center justify-center font-black text-xl mr-4 group-hover:scale-110 transition-transform">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900 text-lg leading-tight">{student.name}</span>
                        {highlightedStudentId === student.id && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-blue-600 text-white text-[9px] font-black rounded uppercase tracking-wider">Moi</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <code className="bg-gray-100 px-3 py-1.5 rounded-lg text-sm text-gray-600 font-mono font-bold tracking-widest">
                      {student.password}
                    </code>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full font-black text-sm shadow-sm ${
                      getTotalHours(student) > 20 ? 'bg-rose-100 text-rose-700' : 
                      getTotalHours(student) > 10 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {getTotalHours(student)} h
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-3">
                      <button 
                        onClick={() => setExpandedStudentId(expandedStudentId === student.id ? null : student.id)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                          expandedStudentId === student.id 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {expandedStudentId === student.id ? 'Fermer' : 'Détails'}
                      </button>
                      {isAdmin && (
                        <button 
                          onClick={() => onRemove?.(student.id)}
                          className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                          title="Supprimer l'étudiant"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
                
                {expandedStudentId === student.id && (
                  <tr>
                    <td colSpan={4} className="px-8 py-8 bg-slate-50/50">
                      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* History */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                          <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Historique des absences
                          </h4>
                          
                          {student.absences.length === 0 ? (
                            <div className="text-center py-10">
                              <p className="text-gray-400 text-sm font-medium">Parfait ! Aucune absence enregistrée.</p>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {student.absences.map((abs) => (
                                <div key={abs.id} className="group/item flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-white transition-all">
                                  <div className="flex items-center space-x-4 flex-grow">
                                    <div className="text-sm font-black text-gray-900 bg-white px-2 py-1 rounded-lg shadow-sm border border-gray-100">{abs.date}</div>
                                    <div className="text-lg font-black text-blue-600">{abs.hours}h</div>
                                    <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                                      abs.isJustified ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                                    }`}>
                                      {abs.isJustified ? 'Justifiée' : 'Non Justifiée'}
                                    </div>
                                    <div className="text-sm text-gray-400 font-medium truncate max-w-[150px]">{abs.reason}</div>
                                  </div>
                                  {isAdmin && (
                                    <button 
                                      onClick={() => onDeleteAbsence?.(student.id, abs.id)}
                                      className="text-gray-300 hover:text-rose-500 p-1 transition-colors"
                                    >
                                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Add Absence Form */}
                        {isAdmin && (
                          <div className="bg-white rounded-2xl border border-blue-100 p-6 shadow-sm">
                            <h4 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-6 flex items-center">
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                              Enregistrer une absence
                            </h4>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-widest">Heures</label>
                                  <input 
                                    type="number" 
                                    placeholder="Ex: 2"
                                    value={absForm.hours}
                                    onChange={e => setAbsForm({...absForm, hours: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none font-bold text-gray-700"
                                  />
                                </div>
                                <div className="flex flex-col">
                                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-widest">Justifiée ?</label>
                                  <button 
                                    onClick={() => setAbsForm({...absForm, justified: !absForm.justified})}
                                    className={`flex-grow px-4 py-3 rounded-xl font-bold transition-all ${
                                      absForm.justified ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-600 border border-rose-100'
                                    }`}
                                  >
                                    {absForm.justified ? 'OUI' : 'NON'}
                                  </button>
                                </div>
                              </div>
                              <div>
                                <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-widest">Motif / Module</label>
                                <input 
                                  type="text" 
                                  placeholder="Ex: Algorithmique - TD"
                                  value={absForm.reason}
                                  onChange={e => setAbsForm({...absForm, reason: e.target.value})}
                                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none font-medium text-gray-700"
                                />
                              </div>
                              <button 
                                onClick={() => handleAddAbsenceSubmit(student.id)}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-95"
                              >
                                Confirmer l'absence
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
