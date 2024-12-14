"use client"; // Required to make this a client component

import { useState, useEffect } from 'react';
import * as pdfjsLib from 'pdfjs-dist/webpack'; // Correct import for Webpack
import { FiShare2 } from 'react-icons/fi'; // For the share icon

// Manually specify the worker path
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js'; // Point to your worker

export default function GetCertificateForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    teamId: ''
  });
  const [certificateUrl, setCertificateUrl] = useState(null);
  const [certificateImageUrl, setCertificateImageUrl] = useState(null);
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

  // Convert PDF to Image (first page only)
  const convertPdfToImage = async (pdfUrl) => {
    try {
      const loadingTask = pdfjsLib.getDocument(pdfUrl);
      const pdf = await loadingTask.promise;
      const page = await pdf.getPage(1);
      
      const viewport = page.getViewport({ scale: 2 }); // Adjust scale for better quality
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      
      const renderContext = {
        canvasContext: context,
        viewport: viewport
      };
      await page.render(renderContext).promise;
      
      return canvas.toDataURL('image/png');
    } catch (error) {
      console.error("Error converting PDF to image:", error);
      return null;
    }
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

    const { email, teamId } = formData;
    const encodedEmail = encodeURIComponent(email.trim()); // URL-safe encoding for email
    const certificatePath = `/certificates/${teamId}-${encodedEmail}.pdf`; // The path for the certificate file

    try {
      // Check if the certificate file exists
      const response = await fetch(certificatePath, { method: 'HEAD' });
      if (response.ok) {
        // Certificate exists
        setCertificateUrl(certificatePath);
        setErrorMessage("");

        const imageUrl = await convertPdfToImage(certificatePath);
        if (imageUrl) {
          setCertificateImageUrl(imageUrl);
        } else {
          setErrorMessage("Unable to generate certificate preview.");
        }
      } else {
        // Certificate not found
        setErrorMessage("Certificate not found. Please check your details.");
        setCertificateUrl(null);
        setCertificateImageUrl(null);
      }
    } catch (error) {
      console.error('Error checking for certificate:', error);
      setErrorMessage("Something went wrong. Please try again later.");
    }
  };

  const handleDownload = () => {
    if (certificateUrl) {
      const link = document.createElement('a');
      link.href = certificateUrl;
      link.download = certificateUrl.split('/').pop(); // Extract filename from URL
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Certificate Preview',
        text: 'Check out my certificate!',
        url: window.location.href // Share the current page URL
      }).catch((error) => console.error('Error sharing:', error));
    } else {
      alert('Sharing not supported on this device.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      {certificateImageUrl ? (
        <div className="w-full h-full flex flex-col items-center justify-center">
  <div className="w-full max-w-lg flex flex-col items-center">
    <img
      src={certificateImageUrl}
      alt="Certificate Preview"
      className="w-full h-auto max-w-md sm:max-w-xl lg:max-w-4xl xl:max-w-5xl object-contain rounded-lg shadow-lg"
    />

    <div className="mt-6 flex justify-center gap-4 w-full max-w-md">
      <button
        onClick={handleDownload}
        className="bg-blue-900 text-white py-2 px-6 rounded-md hover:bg-black transition w-full"
      >
        Download Certificate
      </button>
      <button
        onClick={handleShare}
        className="bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700 transition w-full flex items-center justify-center"
      >
        <FiShare2 className="mr-2" /> Share
      </button>
    </div>
  </div>
</div>

      
      ) : (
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
      )}
    </div>
  );
}
