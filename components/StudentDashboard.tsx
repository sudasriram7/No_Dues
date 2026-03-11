
import React from 'react';
import { User, DueRecord, DueStatus } from '../types';
import { DEPARTMENTS } from '../constants';
import { Receipt, AlertCircle, CheckCircle2, DollarSign } from 'lucide-react';

interface StudentDashboardProps {
  user: User;
  dues: DueRecord[];
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, dues }) => {
  const myDues = dues.filter(d => d.studentRollNumber === user.rollNumber);
  const pendingDues = myDues.filter(d => d.status === DueStatus.PENDING);
  const totalDueAmount = pendingDues.reduce((sum, due) => sum + due.amount, 0);

  // Generate a comprehensive list for all departments
  const displayDues: DueRecord[] = [];

  DEPARTMENTS.forEach(dept => {
    const deptDues = myDues.filter(d => d.department === dept);

    if (deptDues.length > 0) {
      displayDues.push(...deptDues);
    } else {
      // Add synthetic cleared record for department with no dues
      displayDues.push({
        id: `synthetic-${dept}`,
        studentRollNumber: user.rollNumber || '',
        studentName: user.name,
        department: dept,
        amount: 0,
        reason: 'No Pending Dues',
        status: DueStatus.CLEARED,
        createdAt: new Date().toISOString()
      });
    }
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-beige-50 rounded-3xl p-6 md:p-8 shadow-sm border border-beige-200 flex flex-col md:row gap-6 md:items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">Welcome, {user.name}</h2>
          <p className="text-brown-500 font-medium mt-1">Track your academic and administrative dues below.</p>
        </div>
        <div className="bg-beige-200 border border-beige-300 p-4 px-6 rounded-2xl flex items-center gap-4">
          <div className="bg-brown-600 p-2.5 rounded-full shadow-lg shadow-brown-200">
            <DollarSign className="text-white" size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-brown-700 uppercase tracking-widest mb-0.5">Total Pending</p>
            <p className="text-2xl font-black text-stone-900">₹{totalDueAmount.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-beige-50 rounded-3xl shadow-sm border border-beige-200 overflow-hidden">
        <div className="p-6 border-b border-beige-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="text-brown-600" size={24} />
            <h3 className="font-bold text-stone-800 text-lg">Detailed Dues List</h3>
          </div>
          <span className="px-3 py-1 bg-beige-200 text-brown-700 text-xs font-bold rounded-full border border-beige-300">
            {displayDues.length} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-beige-100 border-b border-beige-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Department</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Reason</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-brown-500 uppercase tracking-widest text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-100">
              {displayDues.length > 0 ? (
                displayDues.map((due) => (
                  <tr key={due.id} className="hover:bg-beige-100 transition-colors">
                    <td className="px-6 py-4 font-bold text-stone-800">{due.department}</td>
                    <td className="px-6 py-4 text-sm text-stone-500 font-medium max-w-xs">{due.reason}</td>
                    <td className="px-6 py-4 font-bold text-stone-900 text-lg">₹{due.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${due.status === DueStatus.CLEARED
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}>
                        {due.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-xs font-medium text-stone-400">
                      {new Date(due.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <CheckCircle2 size={48} className="text-green-500 opacity-20" />
                      <p className="text-brown-400 font-semibold">No dues found. You're all clear!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-beige-200 border border-beige-300 rounded-2xl p-4 flex gap-4">
        <AlertCircle className="text-brown-600 flex-shrink-0" size={24} />
        <div>
          <h6 className="font-bold text-brown-900 text-sm">Important Note</h6>
          <p className="text-brown-700/80 text-xs font-medium mt-1 leading-relaxed">
            If a cleared due still appears as "Pending", please visit the respective department with your payment receipt.
            Students do not have permission to edit or remove records directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
