import { Plus } from "lucide-react";
import { useLang } from "../context/LanguageContext";


export default function DropdownField({ label, name, options, register, onAdd }) {
  const { t } = useLang();
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <div className="flex gap-2">
        <select
          {...register(name)}
          className="flex-1 px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">{`-- ${t("select")} --`}</option>
          {options.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={onAdd}
          className="p-2.5 border-2 border-blue-500 text-blue-600 rounded-xl hover:bg-blue-50 transition"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
