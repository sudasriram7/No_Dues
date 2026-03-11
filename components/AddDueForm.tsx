
import React, { useState } from 'react';
import { ArrowLeft, Send, User as UserIcon, Hash, Building2, IndianRupee, MessageSquare } from 'lucide-react';
import { DEPARTMENTS } from '../constants';
import { User, DueRecord } from '../types';

interface AddDueFormProps {
  user: User;
  allUsers: User[];
  onAdd: (newDue: Omit<DueRecord, 'id' | 'status' | 'createdAt'>) => void;
  onCancel: () => void;
}

const AddDueForm: React.FC<AddDueFormProps> = ({ user, allUsers, onAdd, onCancel }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    studentRollNumber: '',
    department: user.department || DEPARTMENTS[0],
    amount: '',
    reason: ''
  });

  const handleRollNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rollNumber = e.target.value;
    // Find user with this roll number (case insensitive check)
    const existingUser = allUsers.find(
      u => u.rollNumber?.toLowerCase() === rollNumber.toLowerCase()
    );

    setFormData({
      ...formData,
      studentRollNumber: rollNumber,
      studentName: existingUser ? existingUser.name : formData.studentName // Auto-fill if found, else keep current
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      studentName: formData.studentName,
      studentRollNumber: formData.studentRollNumber,
      department: formData.department,
      amount: parseFloat(formData.amount),
      reason: formData.reason
    });
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <button
        onClick={onCancel}
        className="flex items-center gap-2 text-brown-500 hover:text-brown-800 font-bold mb-6 transition-colors"
      >
        <ArrowLeft size={18} />
        <span>Back to Dashboard</span>
      </button>

      <div className="bg-beige-50 rounded-[2rem] shadow-xl border border-beige-200 overflow-hidden">
        <div className="bg-brown-600 p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-black tracking-tight">Add Student Due</h3>
            <p className="opacity-70 text-sm font-medium mt-1">Submit a new pending due record for administrative tracking.</p>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Send size={120} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-black text-brown-400 uppercase tracking-widest ml-1">
                <Hash size={14} className="text-brown-600" /> Roll Number
              </label>
              <input
                type="text"
                className="w-full px-5 py-4 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none font-bold text-stone-800 placeholder:text-brown-200 uppercase"
                placeholder="CS2024001"
                value={formData.studentRollNumber}
                onChange={handleRollNumberChange}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-black text-brown-400 uppercase tracking-widest ml-1">
                <UserIcon size={14} className="text-brown-600" /> Student Name
              </label>
              <input
                type="text"
                className="w-full px-5 py-4 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none font-bold text-stone-800 placeholder:text-brown-200"
                placeholder="Rahul Sharma"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-black text-brown-400 uppercase tracking-widest ml-1">
                <Building2 size={14} className="text-brown-600" /> Department
              </label>
              <select
                className="w-full px-5 py-4 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none font-bold text-stone-800"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-black text-brown-400 uppercase tracking-widest ml-1">
                <IndianRupee size={14} className="text-brown-600" /> Amount (₹)
              </label>
              <input
                type="number"
                className="w-full px-5 py-4 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none font-black text-stone-900 placeholder:text-brown-200"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs font-black text-brown-400 uppercase tracking-widest ml-1">
              <MessageSquare size={14} className="text-brown-600" /> Reason for Due
            </label>
            <textarea
              className="w-full px-5 py-4 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none font-medium text-stone-700 placeholder:text-brown-200 resize-none"
              rows={3}
              placeholder="Provide a clear description of the due reason..."
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-8 py-4 bg-beige-50 border border-beige-200 hover:bg-beige-200 text-brown-500 font-bold rounded-2xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-8 py-4 bg-brown-600 hover:bg-brown-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-brown-100 flex items-center justify-center gap-3 group active:scale-95"
            >
              <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Submit Due Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDueForm;
