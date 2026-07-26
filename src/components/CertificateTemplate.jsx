import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import { Download, Award, Loader2, AlertCircle } from 'lucide-react';

const CertificateTemplate = ({ studentName, courseTitle, instructorName, issueDate, certificateId }) => {
  const certificateRef = useRef(null);
  const [error, setError] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    setIsDownloading(true);
    setError('');

    try {
      // Small delay to ensure any fonts/images are fully rendered
      await new Promise(r => setTimeout(r, 100));

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // High quality
        backgroundColor: '#ffffff',
        useCORS: true
      });

      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
      
      const sanitize = (str) => str.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      pdf.save(`${sanitize(studentName)}_certificate_${sanitize(courseTitle)}.pdf`);
    } catch (err) {
      console.error('Technical Error: Failed to generate PDF raster:', err);
      setError('We couldn\'t generate your certificate right now. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const formattedDate = new Date(issueDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="flex flex-col items-center gap-6 relative">
      {error && (
        <div className="w-full max-w-md p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2 text-sm font-medium animate-in fade-in slide-in-from-top-4">
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}

      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-75 disabled:cursor-wait"
      >
        {isDownloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
        {isDownloading ? 'Generating PDF...' : 'Download Certificate (PDF)'}
      </button>

      {/* Certificate Container - explicitly sized for A4 landscape proportions (approx 1.414 ratio) */}
      <div className="w-full max-w-[1000px] overflow-x-auto pb-4 custom-scrollbar">
        <div 
          ref={certificateRef}
          className="relative bg-white text-gray-900 border-[12px] border-indigo-900 shrink-0 mx-auto"
          style={{ width: '900px', height: '636px', padding: '24px' }}
        >
          {/* Decorative Inner Border */}
          <div className="absolute inset-4 border-4 border-indigo-200 border-double pointer-events-none"></div>
          <div className="absolute inset-8 border border-indigo-100 pointer-events-none"></div>

          {/* Background subtle pattern/watermark */}
          <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
            <Award size={400} className="text-indigo-900" />
          </div>

          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-12">
            
            <div className="mb-8 text-indigo-800">
              <Award size={64} className="mx-auto" />
            </div>

            <h1 className="text-sm font-bold tracking-[0.3em] uppercase text-indigo-900 mb-6">
              Certificate of Completion
            </h1>

            <p className="text-lg text-gray-600 italic mb-4">
              This is to proudly certify that
            </p>

            <h2 className="text-5xl font-extrabold text-gray-900 mb-6 font-serif tracking-tight border-b-2 border-indigo-100 pb-4 px-12 inline-block">
              {studentName}
            </h2>

            <p className="text-lg text-gray-600 italic mb-4">
              has successfully completed the course
            </p>

            <h3 className="text-3xl font-bold text-indigo-700 mb-12 max-w-2xl leading-tight">
              {courseTitle}
            </h3>

            <div className="flex w-full justify-between items-end mt-auto pt-8 border-t border-gray-100">
              <div className="text-left w-64">
                <p className="text-sm text-gray-500 mb-1">Date Issued</p>
                <p className="font-bold text-gray-900 border-b border-gray-300 pb-1">{formattedDate}</p>
              </div>

              <div className="text-center w-64">
                <div className="mb-2">
                  {/* Signature Placeholder - cursive font style */}
                  <p className="font-serif italic text-2xl text-indigo-900/80 -rotate-3">{instructorName}</p>
                </div>
                <p className="font-bold text-gray-900 border-t border-gray-300 pt-1">Course Instructor</p>
              </div>
            </div>

            <div className="absolute bottom-6 left-12 text-xs text-gray-400 font-mono">
              ID: {certificateId}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateTemplate;
