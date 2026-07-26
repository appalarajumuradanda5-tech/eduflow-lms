import React, { useState, useRef, useMemo } from 'react';
import useStore from '../store/useStore';
import { FileText, Download, Trash2, UploadCloud } from 'lucide-react';

const MaterialTab = ({ courseId, isTeacher }) => {
  const allMaterials = useStore(state => state.materials);
  const materials = useMemo(() => allMaterials.filter(m => m.courseId === courseId), [allMaterials, courseId]);
  const addMaterial = useStore(state => state.addMaterial);
  const deleteMaterial = useStore(state => state.deleteMaterial);
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadProgress(0);
            
            // Add material to mock store
            addMaterial({
              courseId,
              title: file.name,
              type: file.type || 'application/octet-stream',
              size: file.size,
              uploadDate: new Date().toISOString()
            });
          }, 500);
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {isTeacher && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <UploadCloud className="text-indigo-600" />
            Upload Course Material
          </h3>
          
          <div 
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => !isUploading && fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
            {isUploading ? (
              <div>
                <p className="text-indigo-600 font-medium mb-3">Uploading... {uploadProgress}%</p>
                <div className="w-full bg-gray-200 rounded-full h-2 max-w-xs mx-auto">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 font-medium mb-1">Click or drag file to this area to upload</p>
                <p className="text-sm text-gray-500">Support for a single or bulk upload. Strictly prohibited from uploading company data or other banned files.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h3 className="font-semibold text-gray-800">Course Files ({materials.length})</h3>
        </div>
        
        {materials.length === 0 ? (
          <div className="p-8 text-center text-gray-500 italic">
            No materials uploaded yet.
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {materials.map(material => (
              <li key={material.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                    <FileText size={24} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{material.title}</p>
                    <p className="text-xs text-gray-500 flex gap-3">
                      <span>{formatSize(material.size)}</span>
                      <span>Uploaded {formatDate(material.uploadDate)}</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                    <Download size={18} />
                  </button>
                  {isTeacher && (
                    <button 
                      onClick={() => deleteMaterial(material.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MaterialTab;
