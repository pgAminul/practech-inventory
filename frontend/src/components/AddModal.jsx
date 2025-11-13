import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { X } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export default function AddModal({ open, type, onClose, onSave }) {
  const [value, setValue] = useState("");
  const { t } = useLang(); 

  if (!open) return null;

  const handleSave = async () => {
    if (!value.trim()) return;

    try {
      let url = "";
      if (type === "suppliers") url = "http://localhost:5000/api/suppliers";
      else if (type === "customers") url = "http://localhost:5000/api/customers";
      else if (type === "materials") url = "http://localhost:5000/api/materials";

      if (url) {
        const res = await axios.post(url, { name: value.trim() });
        onSave(res.data.name); 
        setValue("");
        onClose();
        Swal.fire({ 
          icon: "success", 
          title: t("success"), // translated success message
          text: `${t("add" + type.slice(0,-1).charAt(0).toUpperCase() + type.slice(1,-1))}`, // e.g., Add Supplier
          timer: 1500, 
          showConfirmButton: false 
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("error"),
        text: err.response?.data?.message || t("somethingWentWrong"),
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800">
            {type === "suppliers" && t("addSupplier")}
            {type === "customers" && t("addCustomer")}
            {type === "materials" && t("addMaterial")}
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={
            type === "suppliers" ? t("enterName") :
            type === "customers" ? t("enterName") :
            type === "materials" ? t("enterName") : ""
          }
          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          autoFocus
        />

        <div className="flex gap-3 mt-4">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-slate-100 rounded-xl hover:bg-slate-200 cursor-pointer"
          >
            {t("cancel")}
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 cursor-pointer"
          >
            {t("save")}
          </button>
        </div>
      </div>
    </div>
  );
}
