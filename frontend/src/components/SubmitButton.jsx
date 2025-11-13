import { Check } from "lucide-react";

export default function SubmitButton({ label }) {
  return (
    <button
      type="submit"
      className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
    >
      <Check className="w-5 h-5" />
      {label}
    </button>
  );
}
