"use client";

import { useState, useRef } from "react";
import CustomModal from "./CustomModal";
import { jobAPI } from "../../api";

const JobApplicationModal = ({ isOpen, onClose, onSuccess }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [cvFile, setCvFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const fileInputRef = useRef(null);

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setBio("");
    setCvFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setError(null);
    setSuccessMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    console.log("📤 Starting job application submission...");

    try {
      const form = new FormData();

      const fields = {
        full_name: fullName,
        email,
        phone,
        bio,
      };

      Object.entries(fields).forEach(([key, value]) => {
        if (value) {
          form.append(key, value);
          console.log(`✅ Appended field: ${key} =`, value);
        }
      });
      if (cvFile) {
        console.log("File details:", {
          name: cvFile.name,
          type: cvFile.type,
          size: cvFile.size,
          lastModified: cvFile.lastModified,
        });
        form.append("cv", cvFile, cvFile.name);
      }

      console.log("🚀 Submitting FormData...");

      const response = await jobAPI.applyForJob(form);
      console.log("✅ Submission response:", response);

      setSuccessMessage("Your application has been submitted successfully!");
      resetForm();
      onSuccess?.();
      setTimeout(onClose, 2000);
    } catch (err) {
      console.error("❌ Submission error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to submit application. Please try again."
      );
    } finally {
      setLoading(false);
      console.log("⏹️ Submission finished");
    }
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={() => {
        resetForm();
        onClose();
      }}
      title="Apply for Job Opportunity"
      description="Fill out the form below to submit your application."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="bio"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Bio / Cover Letter
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={5}
            placeholder="Tell us about yourself and why you're interested in this opportunity..."
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="cv"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Upload CV (PDF, DOC, DOCX - Max 2MB)
          </label>
          <input
            id="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setCvFile(e.target.files[0])}
            ref={fileInputRef}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
          />
          {cvFile && (
            <p className="text-sm text-gray-500 mt-1">
              Selected file: {cvFile.name}
            </p>
          )}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {successMessage && (
          <p className="text-green-600 text-sm">{successMessage}</p>
        )}

        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </CustomModal>
  );
};

export default JobApplicationModal;
