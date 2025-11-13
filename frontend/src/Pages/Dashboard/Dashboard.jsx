import React, { useEffect, useState } from "react";
import SearchBar from "../../components/SearchBar";
import TransactionTable from "../../components/TransactionTable";
import { useLang } from "../../context/LanguageContext";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import Swal from "sweetalert2";

export default function Dashboard() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchTransactions = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/transactions?search=${searchTerm}`
      );
      setTransactions(data);
    } catch (err) {
      Swal.fire(
        t("error"),
        err.response?.data?.message || t("fetchFailed"),
        "error"
      );
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [searchTerm]);

  const handleDelete = async (ids) => {
    const result = await Swal.fire({
      title: t("areYouSure"),
      text: t("youWillNotBeAbleToRecover"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: t("yesDeleteIt"),
      cancelButtonText: t("cancel"),
    });

    if (result.isConfirmed) {
      try {
        await axios.delete("http://localhost:5000/api/transactions", {
          data: { ids },
        });
        Swal.fire(t("deleted"), t("transactionsDeleted"), "success");
        fetchTransactions();
      } catch (err) {
        Swal.fire(
          t("error"),
          err.response?.data?.message || t("deleteFailed"),
          "error"
        );
      }
    }
  };

  const handleEdit = (transaction) => {
    navigate(`/edit/${transaction._id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-8">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-3 mb-6">
          <Link
            to="/"
            className="text-blue-600 font-semibold hover:text-blue-800 transition"
          >
            ← {t("backToHome")}
          </Link>
          <div className="w-10 h-10 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center shadow-sm">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">
            {t("transactionHistory")}
          </h2>
        </div>

        <div className="mb-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>

        <TransactionTable
          data={transactions}
          onDelete={handleDelete}
          onUpdate={handleEdit}
        />
      </div>
    </div>
  );
}
