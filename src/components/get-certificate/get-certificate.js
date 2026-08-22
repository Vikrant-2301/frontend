"use client"; // Required to make this a client component

import { useState } from 'react';
import { FiShare2 } from 'react-icons/fi'; // For the share icon
import { certificateData as staticCerts } from '@/data/certificateData';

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

    const { email, name } = formData;
    const trimmedEmail = email.toLowerCase().trim();

    try {
      let certificateData = [];
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/certifications/email/${email}`);
        if (response.ok) {
          const resJson = await response.json();
          if (Array.isArray(resJson)) certificateData = resJson;
        }
      } catch (backendErr) {
        console.warn("Backend API unavailable, using local certificate dataset:", backendErr);
      }

      if (certificateData.length === 0) {
        const localMatches = staticCerts.filter(c => c.email && c.email.toLowerCase().trim() === trimmedEmail);
        if (localMatches.length > 0) {
          certificateData = localMatches.map(c => ({
            ...c,
            certificateSerialNumber: c.certificateId || c.certificateSerialNumber
          }));
        }
      }

      if (Array.isArray(certificateData) && certificateData.length > 0) {
        // Helper to calculate Levenshtein distance for fuzzy matching
        const levenshteinDistance = (a, b) => {
          if (a.length === 0) return b.length;
          if (b.length === 0) return a.length;
          const matrix = [];
          for (let i = 0; i <= b.length; i++) {
            matrix[i] = [i];
          }
          for (let j = 0; j <= a.length; j++) {
            matrix[0][j] = j;
          }
          for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
              if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
              } else {
                matrix[i][j] = Math.min(
                  matrix[i - 1][j - 1] + 1,
                  Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
                );
              }
            }
          }
          return matrix[b.length][a.length];
        };

        const normalize = (str) => str.toLowerCase().replace(/\s+/g, ' ').trim();
        const enteredName = normalize(name);

        let bestMatch = null;
        let matchType = 'none';

        for (const cert of certificateData) {
          if (!cert.name) continue;
          const certName = normalize(cert.name);

          if (certName === enteredName) {
            bestMatch = cert;
            matchType = 'exact';
            break;
          }

          if (matchType !== 'exact') {
            if (enteredName.includes(certName) || certName.includes(enteredName)) {
              bestMatch = cert;
              matchType = 'partial';
            } else if (matchType === 'none') {
              const distance = levenshteinDistance(enteredName, certName);
              if (distance <= 3) { // Allow minor spelling mistake
                bestMatch = cert;
                matchType = 'fuzzy';
              }
            }
          }
        }

        // If no match based on name found, fallback to the first certificate just like old logic
        // but it's better to show the name mismatch if possible. 
        if (!bestMatch) {
          bestMatch = certificateData[0];
          matchType = 'mismatch';
        }

        if (bestMatch) {
          const fileUrl = bestMatch.fileUrl;
          if (matchType === 'partial' || matchType === 'fuzzy' || matchType === 'mismatch') {
             const userProceeds = window.confirm(`We found a certificate under the name: "${bestMatch.name}". The spelling or length differs slightly from what you entered. Do you want to view this certificate?`);
             if (!userProceeds) return;
          }
          // Open the file URL in a new tab for download, or redirect to dynamic page
          if (fileUrl) {
            window.open(fileUrl, '_blank');
          } else {
            window.open(`/competitions/get-certificate/${bestMatch.certificateSerialNumber}`, '_blank');
          }
        }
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