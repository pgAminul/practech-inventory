import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate, useParams, Link } from "react-router-dom";

export default function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userName: "",
    action: "",
    supplier: "",
    customer: "",
    materialType: "",
    partNumber: "",
    partName: "",
    specification: "",
    quantity: "",
    unit: "",
    referenceNumber: "",
    remark: "",
  });

  // Field labels for better display - createdAt এবং _id বাদ দিয়ে
  const fieldLabels = {
    userName: "User Name",
    action: "Action",
    supplier: "Supplier",
    customer: "Customer",
    materialType: "Material Type",
    partNumber: "Part Number",
    partName: "Part Name",
    specification: "Specification",
    quantity: "Quantity",
    unit: "Unit",
    referenceNumber: "Reference Number",
    remark: "Remark",
  };

  // Fields to exclude from form
  const excludedFields = ["createdAt", "_id", "updatedAt", "__v"];

  // Load existing transaction
  useEffect(() => {
    const fetchTransaction = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/transactions/${id}`
        );

        // Filter out unwanted fields
        const filteredData = Object.keys(data).reduce((acc, key) => {
          if (!excludedFields.includes(key)) {
            acc[key] = data[key];
          }
          return acc;
        }, {});

        setFormData(filteredData);
      } catch (err) {
        Swal.fire({
          title: "Error!",
          text: err.response?.data?.message || "Failed to fetch transaction",
          icon: "error",
          background: "rgba(255, 255, 255, 0.1)",
          backdrop: "blur(10px)",
          color: "white",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchTransaction();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Filter out excluded fields before sending to API
      const dataToSend = Object.keys(formData).reduce((acc, key) => {
        if (!excludedFields.includes(key)) {
          acc[key] = formData[key];
        }
        return acc;
      }, {});

      await axios.put(
        `http://localhost:5000/api/transactions/${id}`,
        dataToSend
      );
      Swal.fire({
        title: "Success!",
        text: "Transaction updated successfully",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
      navigate("/dashboard");
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: err.response?.data?.message || "Update failed",
        icon: "error",
        background: "rgba(255, 255, 255, 0.1)",
        backdrop: "blur(10px)",
        color: "white",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
        <div className="glass-card p-8 rounded-2xl shadow-2xl backdrop-blur-lg border border-white/20">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mb-4"></div>
            <p className="text-white text-lg font-semibold">
              Loading transaction data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 md:p-8 flex justify-center items-start md:items-center">
      {/* Main Glass Container */}
      <div className="glass-card rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-6xl backdrop-blur-lg border border-white/20">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
              Update Transaction
            </h2>
            <p className="text-white/80 text-lg">Edit transaction details</p>
          </div>
          <Link
            to="/dashboard"
            className="glass-button px-6 py-3 rounded-xl text-white font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm border border-white/30 hover:border-white/50"
          >
            <span className="text-xl">←</span>
            <span>Back to Dashboard</span>
          </Link>
        </div>

        {/* Form Section */}
        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Object.keys(formData)
              .filter((key) => !excludedFields.includes(key)) // createdAt এবং _id ফিল্টার আউট
              .map((key) => (
                <div key={key} className="space-y-2">
                  <label className="block text-sm font-semibold text-white/90 drop-shadow">
                    {fieldLabels[key] || key}
                  </label>
                  {key === "remark" ? (
                    <textarea
                      name={key}
                      value={formData[key] || ""}
                      onChange={handleChange}
                      rows={3}
                      className="glass-input w-full rounded-xl px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:scale-[1.02] transition-all duration-300 resize-none backdrop-blur-sm border border-white/30"
                      placeholder={`Enter ${fieldLabels[key]}`}
                    />
                  ) : (
                    <input
                      type="text"
                      name={key}
                      value={formData[key] || ""}
                      onChange={handleChange}
                      className="glass-input w-full rounded-xl px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:scale-[1.02] transition-all duration-300 backdrop-blur-sm border border-white/30"
                      placeholder={`Enter ${fieldLabels[key]}`}
                    />
                  )}
                </div>
              ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-4 pt-8 border-t border-white/20">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="glass-button px-8 py-3 rounded-xl text-white font-semibold hover:scale-105 transition-all duration-300 backdrop-blur-sm border border-white/30 hover:border-white/50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="glass-button-primary px-8 py-3 rounded-xl text-white font-semibold hover:scale-105 transition-all duration-300 backdrop-blur-sm border border-white/30 bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Updating...
                </>
              ) : (
                "Update Transaction"
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Custom CSS for Glass Effect */}
      <style jsx>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .glass-input {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .glass-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .glass-button {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .glass-button-primary {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.2),
            rgba(255, 255, 255, 0.1)
          );
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
      `}</style>
    </div>
  );
}
