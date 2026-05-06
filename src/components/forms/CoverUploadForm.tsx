'use client';

import { useState } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function CoverUploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      // Check file type (must be image)
      if (selectedFile.type.startsWith('image/')) {
        setFile(selectedFile);
      } else {
        alert('Please upload a valid image file (300dpi CMYK preferred).');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setStatus('uploading');
    
    // Simulate upload
    setTimeout(() => {
      setStatus('success');
      setFile(null);
    }, 2000);
  };

  return (
    <div className="glass-card p-8 max-w-2xl mx-auto">
      <h3 className="text-xl font-bold mb-6">Submit Your Cover Specs</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="label-field">Author Name</label>
          <input type="text" className="input-field" placeholder="e.g., Jane Doe" required />
        </div>
        <div>
          <label className="label-field">Book Title</label>
          <input type="text" className="input-field" placeholder="e.g., The Global Indie" required />
        </div>
        <div>
          <label className="label-field">Cover Assets (300dpi CMYK preferred)</label>
          <div className="relative border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-[#00A86B]/30 transition-colors cursor-pointer group">
            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              accept="image/*"
            />
            <div className="flex flex-col items-center">
              <svg className="w-10 h-10 text-[#C0C0C0] group-hover:text-[#00A86B] transition-colors mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-sm text-[#C0C0C0]">
                {file ? `File selected: ${file.name}` : 'Click or drag image assets to upload'}
              </p>
              <p className="text-xs text-[#C0C0C0]/50 mt-2">WebP, AVIF, JPEG, or PNG (Max 50MB)</p>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className={`w-full btn-primary justify-center ${status === 'uploading' ? 'opacity-50 pointer-events-none' : ''}`}
        >
          {status === 'uploading' ? 'Uploading...' : status === 'success' ? 'Submitted Successfully!' : 'Submit Specification'}
        </button>
        {status === 'success' && (
          <p className="text-sm text-[#00A86B] text-center">Our design team will contact you within 24 hours.</p>
        )}
      </form>
    </div>
  );
}
