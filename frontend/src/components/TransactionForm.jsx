import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import AddModal from "./AddModal";
import DropdownField from "./DropdownField";
import InputField from "./InputField";
import TextAreaField from "./TextAreaField";
import SubmitButton from "./SubmitButton";
import { useLang } from "../context/LanguageContext";

export default function TransactionForm({ onSuccess }) {
  const { t } = useLang();
  const { register, handleSubmit, watch, reset, setValue } = useForm();
  const action = watch("action") || "IN";

  const [dropdowns, setDropdowns] = useState({
    suppliers: [],
    customers: [],
    materials: [],
  });
  const [modal, setModal] = useState({ open: false, type: null });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/transactions/dropdowns")
      .then((res) => setDropdowns(res.data));
  }, []);

  const openModal = (type) => setModal({ open: true, type });
  const closeModal = () => setModal({ open: false, type: null });

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/transactions", data);
      reset();
      onSuccess();
      Swal.fire({
        icon: "success",
        title: t("success"),
        text: t("transactionSaved"),
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("error"),
        text: err.response?.data?.message || t("somethingWentWrong"),
      });
    }
  };

  const handleAddNew = (type, value) => {
    setDropdowns((prev) => ({ ...prev, [type]: [...prev[type], value] }));
    setValue(
      type === "suppliers"
        ? "supplier"
        : type === "customers"
        ? "customer"
        : "materialType",
      value
    );
    closeModal();
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-6 border border-slate-200"
      >
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          {t("transactionForm")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label={t("userName")}
            name="userName"
            register={register}
            placeholder={t("userName")}
          />

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t("actionType")}
            </label>
            <select
              {...register("action")}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none hover:border-blue-400 transition"
            >
              <option value="IN">{t("inReceive")}</option>
              <option value="OUT">{t("outDeliver")}</option>
            </select>
          </div>

          {action === "IN" ? (
            <>
              <DropdownField
                label={t("supplier")}
                name="supplier"
                options={dropdowns.suppliers}
                register={register}
                onAdd={() => openModal("suppliers")}
              />
              <DropdownField
                label={t("materialType")}
                name="materialType"
                options={dropdowns.materials}
                register={register}
                onAdd={() => openModal("materials")}
              />
            </>
          ) : (
            <>
              <DropdownField
                label={t("customer")}
                name="customer"
                options={dropdowns.customers}
                register={register}
                onAdd={() => openModal("customers")}
              />
              <InputField
                label={t("partNumber")}
                name="partNumber"
                register={register}
                placeholder={t("partNumber")}
              />
            </>
          )}
        </div>

        {action === "OUT" && (
          <InputField
            label={t("partName")}
            name="partName"
            register={register}
            placeholder={t("partName")}
          />
        )}

        {action === "IN" && (
          <TextAreaField
            label={t("specification")}
            name="specification"
            register={register}
            placeholder={t("specification")}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            type="number"
            label={t("quantity")}
            name="quantity"
            register={register}
            placeholder="0"
          />
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t("unit")}
            </label>
            <select
              {...register("unit")}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none hover:border-blue-400 transition"
            >
              {["kg", "pcs", "m", "litre"].map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <InputField
          label={t("referenceNumber")}
          name="referenceNumber"
          register={register}
          placeholder={t("referenceNumber")}
        />

        <TextAreaField
          label={t("remark")}
          name="remark"
          register={register}
          placeholder={t("remark")}
        />

        <div className="flex justify-end">
          <SubmitButton
            label={t("submit")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"
          />
        </div>
      </form>

      <AddModal
        open={modal.open}
        type={modal.type}
        onClose={closeModal}
        onSave={(value) => handleAddNew(modal.type, value)}
      />
    </>
  );
}
