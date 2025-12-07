import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Check, Folder, Lock } from 'lucide-react';
import { useSession, signIn } from "next-auth/react";
import clsx from 'clsx';

export default function UploadDropzone() {
  const { data: session } = useSession();
  const [files, setFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState(new Set());
  const [isUploading, setIsUploading] = useState(false);
  const [styleName, setStyleName] = useState('');
  const [styleNameError, setStyleNameError] = useState('');

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      })
    );

    setFiles((prev) => [...prev, ...newFiles]);
    
    // Auto-select new files by default
    setSelectedFiles((prev) => {
      const newSet = new Set(prev);
      newFiles.forEach(f => newSet.add(f.id));
      return newSet;
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    disabled: !session
  });

  const toggleSelection = (id) => {
    setSelectedFiles((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const removeFile = (e, id) => {
    e.stopPropagation();
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setSelectedFiles((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const validateStyleName = () => {
    if (!styleName.trim()) {
        setStyleNameError('Style name is required');
        return false;
    }
    if (!/^[a-zA-Z0-9-_]+$/.test(styleName)) {
        setStyleNameError('Use only letters, numbers, hyphens, or underscores');
        return false;
    }
    setStyleNameError('');
    return true;
  };

  const uploadSelected = async () => {
    if (!session) return;
    if (!validateStyleName()) return;

    setIsUploading(true);
    const filesToUpload = files.filter(f => selectedFiles.has(f.id));
    
    try {
        for (const file of filesToUpload) {
            // 1. Get Presigned URL
            const res = await fetch('/api/s3-presign', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    name: file.name, 
                    type: file.type,
                    styleName: styleName
                })
            });
            
            if (!res.ok) {
                throw new Error(`Failed to get upload URL for ${file.name}`);
            }
            
            const { url } = await res.json();
            
            // 2. Upload to S3
            const uploadRes = await fetch(url, {
                method: 'PUT',
                body: file,
                headers: { 'Content-Type': file.type }
            });
            
            if (!uploadRes.ok) {
                 throw new Error(`Upload failed for ${file.name}`);
            }
        }
        alert(`Successfully uploaded ${filesToUpload.length} images to style "${styleName}"!`);
        
        // Cleanup success
        setFiles(prev => prev.filter(f => !selectedFiles.has(f.id)));
        setSelectedFiles(new Set());
        
    } catch (error) {
        console.error('Upload error:', error);
        alert('Upload failed. Check console for details.');
    } finally {
        setIsUploading(false);
    }
  };

  useEffect(() => {
    return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  }, [files]);

  if (!session) {
      return (
        <section className="w-full py-24 border-b border-neutral-800">
             <div className="max-w-7xl mx-auto px-4 text-center flex flex-col items-center justify-center gap-6">
                <Lock className="w-12 h-12 text-neutral-500" />
                <h2 className="text-3xl font-bold uppercase tracking-tighter">Authentication Required</h2>
                <p className="text-neutral-400 max-w-md">Please sign in to access the upload studio and manage your personalized models.</p>
                <button
                    onClick={() => signIn()}
                    className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors"
                >
                    Sign In
                </button>
             </div>
        </section>
      );
  }

  return (
    <section className="w-full py-12 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="w-full md:w-auto">
                <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">Upload Dataset</h2>
                <p className="text-neutral-400">Create a new style by uploading your training images.</p>
            </div>
            
            {files.length > 0 && (
                <div className="w-full md:w-auto flex flex-col md:flex-row items-end gap-4">
                    <div className="w-full md:w-64">
                        <label className="text-xs font-bold uppercase text-neutral-500 mb-1 block">
                            Style Name *
                        </label>
                        <input 
                            type="text" 
                            value={styleName}
                            onChange={(e) => setStyleName(e.target.value)}
                            placeholder="e.g., retro-cyberpunk"
                            className={clsx(
                                "w-full bg-neutral-900 border px-3 py-2 text-white text-sm focus:outline-none transition-colors",
                                styleNameError ? "border-red-500" : "border-neutral-700 focus:border-white"
                            )}
                        />
                        {styleNameError && <p className="text-red-500 text-xs mt-1">{styleNameError}</p>}
                    </div>
                    
                    <button
                        onClick={uploadSelected}
                        disabled={selectedFiles.size === 0 || isUploading}
                        className="w-full md:w-auto whitespace-nowrap bg-white text-black px-6 py-2 font-bold uppercase tracking-wider text-sm hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors h-[38px]"
                    >
                        {isUploading ? 'Uploading...' : `Upload Selected (${selectedFiles.size})`}
                    </button>
                </div>
            )}
        </div>

        {/* Dropzone */}
        <div
          {...getRootProps()}
          className={clsx(
            "border-2 border-dashed transition-colors duration-200 ease-in-out min-h-[200px] flex flex-col items-center justify-center cursor-pointer bg-neutral-900/50 p-8",
            isDragActive ? "border-white bg-neutral-900" : "border-neutral-800 hover:border-neutral-600"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-4 text-neutral-400">
             <div className="p-4 bg-neutral-800 rounded-full">
                {isDragActive ? <Folder className="w-8 h-8 text-white" /> : <Upload className="w-8 h-8" />}
             </div>
            {isDragActive ? (
              <p className="text-lg font-medium text-white">Drop the files here...</p>
            ) : (
              <div className="text-center">
                <p className="text-lg font-medium text-white mb-1">Drag & drop files here, or click to select</p>
                <p className="text-sm">Supports JPG, PNG, WEBP</p>
              </div>
            )}
          </div>
        </div>

        {/* Preview Grid */}
        {files.length > 0 && (
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {files.map((file) => {
                const isSelected = selectedFiles.has(file.id);
                return (
                    <div
                        key={file.id}
                        onClick={() => toggleSelection(file.id)}
                        className={clsx(
                            "group relative aspect-square bg-neutral-900 cursor-pointer overflow-hidden border-2 transition-all",
                            isSelected ? "border-white opacity-100" : "border-transparent opacity-60 hover:opacity-80"
                        )}
                    >
                        <img
                            src={file.preview}
                            alt={file.name}
                            className="w-full h-full object-cover"
                        />
                        
                        {/* Selection Indicator */}
                        <div className={clsx(
                            "absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center border",
                            isSelected ? "bg-white border-white" : "bg-black/50 border-white/50"
                        )}>
                            {isSelected && <Check className="w-4 h-4 text-black" />}
                        </div>

                        {/* Remove Button */}
                        <button
                            onClick={(e) => removeFile(e, file.id)}
                            className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-red-500/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
                            <p className="text-xs text-white truncate">{file.name}</p>
                            <p className="text-[10px] text-neutral-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                    </div>
                );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
