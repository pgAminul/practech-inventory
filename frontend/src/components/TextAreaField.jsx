export default function TextAreaField({ label, name, register, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <textarea
        {...register(name)}
        rows="2"
        placeholder={placeholder}
        className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
      ></textarea>
    </div>
  );
}
