"use client"; // Required to make this a client component

import { useState } from 'react';
import { FiShare2 } from 'react-icons/fi'; // For the share icon

export default function GetCertificateForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    teamId: ''
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState({
    name: '',
    email: ''
  });

  // Handles form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {
      name: '',
      email: ''
    };
    if (!formData.name) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
    }
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form before proceeding
    if (!validateForm()) {
      return;
    }

    const { email } = formData;

    try {
      const response = await fetch(`https://backend-09d7.onrender.com/api/v1/certifications/email/${email}`);
      const certificateData = await response.json();

      if (Array.isArray(certificateData) && certificateData.length > 0) {
        const certificate = certificateData[0];
        const fileUrl = certificate.fileUrl;

        // Open the file URL in a new tab for download
        window.open(fileUrl, '_blank');
      } else {
        // Certificate not found
        setErrorMessage("Certificate not found. Please check your details.");
        alert("Certificate not found. Please check your details.");
      }
    } catch (error) {
      console.error('Error fetching certificate:', error);
      setErrorMessage("Something went wrong. Please try again later.");
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white p-6 md:p-10 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Get Your Certificate</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-md border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
              required
            />
            {errors.name && (
              <p className="text-red-500 text-sm" role="alert">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-md border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm" role="alert">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="teamId" className="block text-sm font-medium text-gray-700 mb-1">
              Team Unique Identification
            </label>
            <input
              type="text"
              id="teamId"
              name="teamId"
              value={formData.teamId}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 px-6 rounded-md hover:bg-black transition text-center text-lg"
          >
            Get Certificate
          </button>
        </form>

        {errorMessage && (
          <div className="mt-4 text-red-600 text-center">
            {errorMessage}
          </div>
        )}
      </div>
    </div>
  );
}