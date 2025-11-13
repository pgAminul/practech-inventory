import React, { useState } from "react";
import { FileText, Trash2, Edit } from "lucide-react";
import Swal from "sweetalert2";
import { useLang } from "../context/LanguageContext";

export default function TransactionTable({ data = [], onDelete, onUpdate }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const { t } = useLang();

  if (!data.length) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
        <div className="text-slate-400 mb-2">
          <FileText className="w-16 h-16 mx-auto mb-4" />
        </div>
        <p className="text-slate-500 text-lg font-medium">{t("noRecords")}</p>
        <p className="text-slate-400 text-sm mt-1">{t("addNew")}</p>
      </div>
    );
  }

  const headers = [
    { key: "select", label: "", align: "center" },
    { key: "createdAt", label: t("date"), align: "left" },
    { key: "userName", label: t("user"), align: "left" },
    { key: "action", label: t("action"), align: "left" },
    { key: "referenceNumber", label: t("ref"), align: "left" },
    { key: "partName", label: t("item"), align: "left" },
    { key: "partNumber", label: t("partNumber"), align: "left" },
    { key: "quantity", label: t("qty"), align: "right" },
    { key: "unit", label: t("unitHeader"), align: "left" },
    { key: "actions", label: t("actions"), align: "center" },
  ];

  const toggleSelectAll = () => {
    if (selectedIds.length === data.length) setSelectedIds([]);
    else setSelectedIds(data.map((tx) => tx._id));
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    if (!selectedIds.length) return;
    Swal.fire({
      title: t("error"),
      text: t("You will delete selected transactions!"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: t("Yes, delete!"),
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete(selectedIds);
        setSelectedIds([]);
        Swal.fire(
          t("success"),
          t("Transactions have been deleted."),
          "success"
        );
      }
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSelectAll}
            className="px-4 py-2 bg-slate-100 rounded-xl hover:bg-slate-200 text-sm"
          >
            {selectedIds.length === data.length ? t("cancel") : t("addNew")}
          </button>
          <button
            onClick={handleDeleteSelected}
            disabled={!selectedIds.length}
            className="px-4 py-2 bg-rose-500 text-white rounded-xl hover:bg-rose-600 text-sm disabled:opacity-50"
          >
            {t("deleteSelected")}
          </button>
        </div>
        <p className="text-sm text-slate-500">
          {selectedIds.length} {t("selected")}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
            <tr>
              {headers.map((h) => (
                <th
                  key={h.key}
                  className={`px-6 py-4 text-${h.align} text-xs font-semibold text-slate-700 uppercase tracking-wider`}
                >
                  {h.key === "select" ? (
                    <input
                      type="checkbox"
                      checked={selectedIds.length === data.length}
                      onChange={toggleSelectAll}
                    />
                  ) : (
                    h.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((tx) => (
              <tr key={tx._id} className="hover:bg-slate-50 transition-colors">
                {/* Checkbox */}
                <td className="px-6 py-4 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(tx._id)}
                    onChange={() => toggleSelectRow(tx._id)}
                  />
                </td>

                {/* Other columns */}
                <td className="px-6 py-4 text-left">
                  {new Date(tx.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-left">{tx.userName}</td>
                <td className="px-6 py-4 text-left">
                  <span
                    className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${
                      tx.action === "IN"
                        ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200"
                        : "bg-rose-100 text-rose-700 ring-1 ring-rose-200"
                    }`}
                  >
                    {tx.action}
                  </span>
                </td>
                <td className="px-6 py-4 text-left">{tx.referenceNumber}</td>
                <td className="px-6 py-4 text-left">
                  {tx.partName || tx.materialType}
                </td>
                <td className="px-6 py-4 text-left">{tx.partNumber}</td>
                <td className="px-6 py-4 text-right font-semibold">
                  {tx.quantity}
                </td>
                <td className="px-6 py-4 text-left">{tx.unit}</td>

                {/* Row actions */}
                <td className="px-6 py-4 text-center flex items-center gap-2 justify-center">
                  <button
                    onClick={() => onUpdate(tx)}
                    className="p-2 bg-blue-600 cursor-pointer text-white rounded-xl hover:bg-blue-700"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete([tx._id])}
                    className="p-2 bg-rose-500 text-white rounded-xl cursor-pointer hover:bg-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
