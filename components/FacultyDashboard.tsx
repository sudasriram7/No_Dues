
import React, { useState, useMemo } from 'react';
import { User, DueRecord, DueStatus, UserRole } from '../types';
import { Search, Plus, Users, Receipt, CheckCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface FacultyDashboardProps {
  user: User;
  allUsers: User[];
  dues: DueRecord[];
  onClearDue: (id: string) => void;
  onNavigateToAdd: () => void;
}

const FacultyDashboard: React.FC<FacultyDashboardProps> = ({ user, allUsers, dues, onClearDue, onNavigateToAdd }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'CLEARED'>('ALL');

  const { displayDues, stats } = useMemo(() => {
    // 1. Get all students
    const allStudents = allUsers.filter(u => u.role === UserRole.STUDENT);

    // 2. Get existing dues for this department
    const departmentDues = dues.filter(d => d.department === user.department);

    // 3. Create a comprehensive list (Real dues + Synthetic cleared for students with no dues)
    const combinedRecords: DueRecord[] = [];
    const registeredRollNumbers = new Set(allStudents.map(u => u.rollNumber));

    // Process registered students
    allStudents.forEach(student => {
      // Find dues for this student in this department
      const studentDues = departmentDues.filter(d => d.studentRollNumber === student.rollNumber);

      if (studentDues.length > 0) {
        // If student has dues, add them
        combinedRecords.push(...studentDues);
      } else {
        // If student has NO dues in this department, add a synthetic "Cleared" record
        combinedRecords.push({
          id: `synthetic-${student.rollNumber}`,
          studentRollNumber: student.rollNumber || '',
          studentName: student.name,
          department: user.department || '',
          amount: 0,
          reason: 'No Dues',
          status: DueStatus.CLEARED,
          createdAt: new Date().toISOString()
        });
      }
    });

    // Process unregistered students (those with dues but not in MOCK_USERS)
    const extraDues = departmentDues.filter(d => !registeredRollNumbers.has(d.studentRollNumber));
    combinedRecords.push(...extraDues);

    // 4. Filter for Display
    const filtered = combinedRecords.filter(record => {
      const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.studentRollNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'ALL' || record.status === filter;
      return matchesSearch && matchesFilter;
    });

    // 5. Calculate Stats
    // Total Students = Registered students + Unregistered students with dues
    const uniqueExtraStudents = new Set(extraDues.map(d => d.studentRollNumber)).size;
    const totalStudentsCount = allStudents.length + uniqueExtraStudents;

    // "pending items should be replaced by pending dues and should contain no of students who are havin the dues pending"
    // Count unique students with at least one PENDING due in this department
    const studentsWithPendingDues = new Set(
      departmentDues
        .filter(d => d.status === DueStatus.PENDING)
        .map(d => d.studentRollNumber)
    ).size;

    const studentsClearedCount = totalStudentsCount - studentsWithPendingDues;

    return {
      displayDues: filtered,
      stats: [
        { name: 'Pending', value: studentsWithPendingDues, color: '#b45309' },
        { name: 'Cleared', value: studentsClearedCount, color: '#795548' }
      ]
    };
  }, [dues, searchTerm, filter, user.department, allUsers]);


  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">Faculty Control Center</h2>
          <p className="text-brown-500 font-medium mt-1">Manage and clear student dues efficiently.</p>
        </div>
        <button
          onClick={onNavigateToAdd}
          className="flex items-center gap-2 bg-brown-600 hover:bg-brown-700 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-brown-100 group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          Add New Due
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-beige-50 p-6 rounded-3xl shadow-sm border border-beige-200 flex items-center gap-4">
          <div className="bg-beige-200 text-brown-600 p-4 rounded-2xl">
            <Users size={28} />
          </div>
          <div>
            <p className="text-[10px] font-black text-brown-400 uppercase tracking-widest mb-0.5">Total Students</p>
            <p className="text-2xl font-black text-stone-900">{stats[0].value + stats[1].value}</p>
          </div>
        </div>
        <div className="bg-beige-50 p-6 rounded-3xl shadow-sm border border-beige-200 flex items-center gap-4">
          <div className="bg-beige-200 text-brown-600 p-4 rounded-2xl">
            <Receipt size={28} />
          </div>
          <div>
            <p className="text-[10px] font-black text-brown-400 uppercase tracking-widest mb-0.5">Pending Dues (Students)</p>
            <p className="text-2xl font-black text-stone-900">{stats[0].value}</p>
          </div>
        </div>
        <div className="bg-beige-50 p-4 rounded-3xl shadow-sm border border-beige-200 h-[120px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={stats} innerRadius={25} outerRadius={40} paddingAngle={5} dataKey="value">
                {stats.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-beige-50 rounded-3xl shadow-sm border border-beige-200 overflow-hidden">
        <div className="p-4 border-b border-beige-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-400" size={18} />
            <input
              type="text"
              className="w-full pl-11 pr-4 py-3 bg-beige-100 border border-beige-200 rounded-xl focus:ring-4 focus:ring-brown-50 focus:bg-beige-50 outline-none transition-all text-sm font-medium"
              placeholder="Search student or roll no..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="bg-beige-200 p-1.5 rounded-xl border border-beige-300 flex gap-1">
            {(['ALL', 'PENDING', 'CLEARED'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 text-[10px] font-black rounded-lg uppercase tracking-widest transition-all ${filter === t ? 'bg-beige-50 text-brown-600 shadow-sm ring-1 ring-beige-300' : 'text-brown-400 hover:text-brown-600'
                  }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-beige-100/50 border-b border-beige-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Student</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Dept & Reason</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-100">
              {displayDues.length > 0 ? (
                displayDues.map((due) => (
                  <tr key={due.id} className="hover:bg-beige-100/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-beige-200 text-brown-600 rounded-xl flex items-center justify-center font-black text-sm">
                          {due.studentName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-stone-800 text-sm">{due.studentName}</div>
                          <div className="text-xs text-brown-400 font-bold tracking-tighter">{due.studentRollNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-stone-700">{due.department}</div>
                      <div className="text-xs text-brown-400 font-medium truncate max-w-[180px]">{due.reason}</div>
                    </td>
                    <td className="px-6 py-4 font-black text-stone-900">₹{due.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${due.status === DueStatus.CLEARED
                        ? 'bg-green-50 text-green-600 border-green-100'
                        : 'bg-amber-50 text-amber-600 border-amber-100'
                        }`}>
                        {due.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {due.status === DueStatus.PENDING ? (
                        <button
                          onClick={() => onClearDue(due._id || due.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-beige-50 hover:bg-green-50 text-green-600 text-xs font-bold rounded-xl border border-green-100 transition-all shadow-sm active:scale-95"
                        >
                          <CheckCircle size={14} /> Clear
                        </button>
                      ) : (
                        <span className="text-xs font-bold text-brown-300 italic">Settled</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-brown-400 font-bold">No records found matching your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
