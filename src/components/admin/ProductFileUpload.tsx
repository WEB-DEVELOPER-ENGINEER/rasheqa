'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, FileText, Loader2, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export interface UploadedFile {
  id: string;
  name: string;
  path: string;
  sizeMb: number;
  uploadedAt: string;
}

interface ProductFileUploadProps {
  productId: string;
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
}

interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}

export default function ProductFileUpload({ productId, files, onFilesChange }: ProductFileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const validateFiles = (fileList: FileList): File[] => {
    const validFiles: File[] = [];
    const maxSize = 50 * 1024 * 1024; // 50MB

    Array.from(fileList).forEach(file => {
      if (file.type !== 'application/pdf') {
        toast.error(`${file.name}: يجب أن يكون الملف PDF`);
        return;
      }
      if (file.size > maxSize) {
        toast.error(`${file.name}: الحد الأقصى 50 ميجابايت`);
        return;
      }
      validFiles.push(file);
    });

    return validFiles;
  };

  const uploadFiles = async (filesToUpload: File[]) => {
    if (filesToUpload.length === 0) return;

    setUploading(true);
    setUploadProgress(filesToUpload.map(f => ({
      fileName: f.name,
      progress: 0,
      status: 'uploading' as const,
    })));

    const formData = new FormData();
    filesToUpload.forEach(file => formData.append('files', file));

    try {
      const response = await fetch(`/api/admin/products/${productId}/files`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'فشل في رفع الملفات');
      }

      // Update progress to success
      setUploadProgress(prev => prev.map(p => ({
        ...p,
        progress: 100,
        status: 'success' as const,
      })));

      // Update files list
      onFilesChange(data.allFiles || []);
      toast.success(`تم رفع ${data.uploadedFiles.length} ملف بنجاح`);

      // Show errors if any
      if (data.errors && data.errors.length > 0) {
        data.errors.forEach((err: string) => toast.error(err));
      }

      // Clear progress after delay
      setTimeout(() => setUploadProgress([]), 2000);
    } catch (error) {
      setUploadProgress(prev => prev.map(p => ({
        ...p,
        status: 'error' as const,
        error: error instanceof Error ? error.message : 'فشل في الرفع',
      })));
      toast.error(error instanceof Error ? error.message : 'فشل في رفع الملفات');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const validFiles = validateFiles(e.dataTransfer.files);
      uploadFiles(validFiles);
    }
  }, [productId]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const validFiles = validateFiles(e.target.files);
      uploadFiles(validFiles);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (fileId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الملف؟')) return;

    setDeletingId(fileId);
    try {
      const response = await fetch(
        `/api/admin/products/${productId}/files?fileId=${fileId}`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'فشل في حذف الملف');
      }

      onFilesChange(data.remainingFiles || []);
      toast.success('تم حذف الملف');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'فشل في حذف الملف');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          dragActive
            ? 'border-[#286CAF] bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          id="pdf-upload"
        />
        
        <div className="flex flex-col items-center gap-3">
          {uploading ? (
            <Loader2 className="w-12 h-12 text-[#286CAF] animate-spin" />
          ) : (
            <Upload className="w-12 h-12 text-gray-400" />
          )}
          
          <div>
            <label
              htmlFor="pdf-upload"
              className="text-[#286CAF] font-medium cursor-pointer hover:underline"
            >
              اختر ملفات PDF
            </label>
            <span className="text-gray-500"> أو اسحبها هنا</span>
          </div>
          
          <p className="text-sm text-gray-400">
            الحد الأقصى: 50 ميجابايت لكل ملف
          </p>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadProgress.length > 0 && (
        <div className="space-y-2">
          {uploadProgress.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                item.status === 'error' ? 'bg-red-50' :
                item.status === 'success' ? 'bg-green-50' : 'bg-gray-50'
              }`}
            >
              {item.status === 'uploading' && (
                <Loader2 className="w-5 h-5 text-[#286CAF] animate-spin flex-shrink-0" />
              )}
              {item.status === 'success' && (
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              )}
              {item.status === 'error' && (
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              )}
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {item.fileName}
                </p>
                {item.status === 'uploading' && (
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div
                      className="bg-[#286CAF] h-1.5 rounded-full transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
                {item.error && (
                  <p className="text-xs text-red-500 mt-1">{item.error}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Uploaded Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">
            الملفات المرفوعة ({files.length})
          </h4>
          
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg group"
              >
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-red-600" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {file.sizeMb} MB • {formatDate(file.uploadedAt)}
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={() => handleDelete(file.id)}
                  disabled={deletingId === file.id}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  title="حذف الملف"
                >
                  {deletingId === file.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {files.length === 0 && uploadProgress.length === 0 && (
        <p className="text-sm text-gray-500 text-center py-4">
          لم يتم رفع أي ملفات بعد
        </p>
      )}
    </div>
  );
}
