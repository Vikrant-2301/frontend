// src/components/ui/FileInput.jsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function FileInput({ onChange }) {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    if (onChange) onChange(e);
  };

  return (
    <div>
      <input
        type="file"
        className="hidden"
        id="profilePicture"
        onChange={handleFileChange}
      />
      <label
        htmlFor="profilePicture"
        className="w-full flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 p-4 rounded-md hover:bg-gray-100"
      >
        {selectedFile ? (
          <span className="text-sm text-gray-600">{selectedFile.name}</span>
        ) : (
          <span className="text-sm text-gray-500">Choose a file</span>
        )}
      </label>
      {selectedFile && (
        <Button
          variant="default"
          onClick={() => setSelectedFile(null)}
          className="mt-2 w-full"
        >
          Remove
        </Button>
      )}
    </div>
  );
}
