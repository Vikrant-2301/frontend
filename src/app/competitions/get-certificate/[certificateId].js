"use client"; // Ensure this component runs on the client side

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router'; // Import the router
import * as pdfjsLib from 'pdfjs-dist/webpack'; // For handling PDFs
import { FiShare2 } from 'react-icons/fi'; // For share icon

// Manually specify the worker path
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js'; // Path to worker

export default function GetCertificatePage() {
  const router = useRouter();
  const { certificateId } = router.query; // Extract the certificateId from the URL

  const [certificateUrl, setCertificateUrl] = useState(null);
  const [certificateImageUrl, setCertificateImageUrl] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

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

  // Fetch certificate details based on the certificateId
  useEffect(() => {
    if (certificateId) {
      const fetchCertificate = async () => {
        const certificatePath = `/certificates/${certificateId}.pdf`; // Certificate file path
        try {
          // Check if the certificate file exists
          const response = await fetch(certificatePath, { method: 'HEAD' });
          if (response.ok) {
            // Certificate exists, fetch and display it
            setCertificateUrl(certificatePath);
            setErrorMessage("");

            const imageUrl = await convertPdfToImage(certificatePath);
            if (imageUrl) {
              setCertificateImageUrl(imageUrl);
            } else {
              setErrorMessage("Unable to generate certificate preview.");
            }
          } else {
            setErrorMessage("Certificate not found.");
            setCertificateUrl(null);
            setCertificateImageUrl(null);
          }
        } catch (error) {
          console.error('Error fetching certificate:', error);
          setErrorMessage("Something went wrong. Please try again later.");
        }
      };

      fetchCertificate();
    }
  }, [certificateId]);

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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      {certificateImageUrl ? (
        <div className="w-full h-screen flex flex-col items-center justify-center bg-gray-100">
          <div className="w-full max-w-lg flex flex-col items-center">
            <img
              src={certificateImageUrl}
              alt="Certificate Preview"
              className="w-full h-auto max-w-md object-contain rounded-lg shadow-lg"
            />
            <div className="mt-4 flex justify-center gap-4 w-full max-w-md">
              <button
                onClick={handleDownload}
                className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition w-full"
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
          <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">Fetching Your Certificate...</h1>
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
