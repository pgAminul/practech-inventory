
import TransactionForm from '../components/TransactionForm';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Plus } from "lucide-react";
import { useLang } from '../context/LanguageContext';
export default function Home() {
  const { lang, setLang, t } = useLang();
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchTransactions = async () => {
    const { data } = await axios.get(`http://localhost:5000/api/transactions?search=${searchTerm}`);
    setTransactions(data);
  };

  useEffect(() => {
    fetchTransactions();
  }, [searchTerm]);

  const handleSuccess = () => {
    Swal.fire({ icon: 'success', title: t('success'), timer: 1500, showConfirmButton: false });
    fetchTransactions();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto p-6 max-w-8xl">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-slate-700 bg-clip-text text-transparent mb-2">
              {t('title')}
            </h1>
            
          </div>
          
          {/* Language Dropdown */}
          <div className="flex items-center gap-3">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:shadow-md cursor-pointer outline-none"
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
              <option value="zh">中文</option>
            </select>
<div className="flex justify-center">
      <Link
        to="/dashboard"
        className="flex items-center gap-2 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition duration-300"
      >
        <LayoutDashboard className="w-5 h-5" />
        {t('dashboard')}
      </Link>
    </div>

          </div>
        </div>
        <div>
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200 hover:shadow-2xl transition-shadow max-w-6xl mx-auto mt-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
             <Plus className="w-6 h-6 text-white" />
             </div>
              </div>
              <h2 className="text-2xl font-bold text-slate-800">{t('newTransaction')}</h2>
            </div>
            <TransactionForm onSuccess={handleSuccess} />
          </div>
        </div>
      </div>
    </div>
  );
}