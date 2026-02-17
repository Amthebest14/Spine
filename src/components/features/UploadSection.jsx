import React from 'react';

export function UploadSection({ onUpload }) {
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload && onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl">
      <div className="relative group bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-primary/30 hover:border-primary transition-all duration-300 shadow-soft-teal hover:shadow-lg p-10 cursor-pointer">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="size-20 bg-background-light dark:bg-gray-700 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="material-symbols-outlined text-4xl text-primary">cloud_upload</span>
          </div>
          <div className="space-y-2 text-center">
            <h3 className="text-xl font-bold text-text-main dark:text-white">Upload MRI Scan</h3>
            <p className="text-sm text-text-secondary">Drag and drop your MRI image (PNG/JPG) here</p>
          </div>
          <button className="mt-2 px-8 py-3 bg-primary hover:bg-primary-dark text-text-main font-bold rounded-lg transition-colors shadow-md w-full sm:w-auto">
            Select File
          </button>
        </div>
        {/* Hidden Input */}
        <input
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          aria-label="Upload MRI Image"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
        />
      </div>
      <p className="mt-4 text-xs text-text-secondary flex items-center justify-center gap-1">
        <span className="material-symbols-outlined text-base">lock</span>
        Files are processed locally when possible for maximum privacy.
      </p>
    </div>
  );
}
