'use client';

import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { getDeviceFingerprint } from '@/lib/fingerprint';

interface PdfFile {
  name: string;
  url: string;
}

interface ProtectedPdfViewerProps {
  token: string;
  productName: string;
  customerName: string;
  deviceFingerprintHash: string | null;
  userAgent: string;
}

/* eslint-disable @typescript-eslint/no-unused-vars */
export default function ProtectedPdfViewer({
  token,
  productName,
  customerName,
  deviceFingerprintHash: _deviceFingerprintHash,
}: ProtectedPdfViewerProps) {
  /* eslint-enable @typescript-eslint/no-unused-vars */
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfFiles, setPdfFiles] = useState<PdfFile[]>([]);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [totalPages, _setTotalPages] = useState(1);
  const [scale, setScale] = useState(1);
  const [deviceVerified, setDeviceVerified] = useState(false);

  // Verify device fingerprint
  const verifyDevice = useCallback(async () => {
    try {
      const currentFingerprint = await getDeviceFingerprint();

      const response = await fetch('/api/view/verify-device', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
          fingerprint: currentFingerprint,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'فشل التحقق من الجهاز');
      }

      if (data.verified) {
        setDeviceVerified(true);
        // Support both new multi-file and legacy single file response
        if (data.pdfFiles && data.pdfFiles.length > 0) {
          setPdfFiles(data.pdfFiles);
        } else if (data.pdfUrl) {
          setPdfFiles([{ name: productName, url: data.pdfUrl }]);
        }
        setLoading(false);
      } else {
        setError(data.message || 'هذا الرابط مخصص لجهاز آخر');
        setLoading(false);
      }
    } catch (err) {
      console.error('Device verification error:', err);
      setError('حدث خطأ في التحقق من الجهاز');
      setLoading(false);
    }
  }, [token, productName]);

  useEffect(() => {
    verifyDevice();
  }, [verifyDevice]);

  // Disable right-click
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  // Disable keyboard shortcuts for print/save
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && e.key === 'p') || // Ctrl+P (Print)
        (e.ctrlKey && e.key === 's') || // Ctrl+S (Save)
        (e.ctrlKey && e.key === 'c') || // Ctrl+C (Copy)
        (e.metaKey && e.key === 'p') || // Cmd+P (Mac Print)
        (e.metaKey && e.key === 's') || // Cmd+S (Mac Save)
        (e.metaKey && e.key === 'c') || // Cmd+C (Mac Copy)
        e.key === 'PrintScreen'
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Disable text selection
  useEffect(() => {
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
    
    return () => {
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white mx-auto mb-4 shadow-lg">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="object-contain"
            />
          </div>
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#7DD6A5] border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg">جاري تحميل المحتوى...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="rounded-xl"
            />
          </div>
          <div className="text-5xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            تعذر عرض المحتوى
          </h1>
          <p className="text-gray-600 mb-6">
            {error}
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، لدي مشكلة في عرض المحتوى')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold"
          >
            تواصل مع الدعم
          </a>
        </div>
      </div>
    );
  }

  if (!deviceVerified || pdfFiles.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="rounded-xl"
            />
          </div>
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            جاري التحقق من الجهاز
          </h1>
          <p className="text-gray-600 mb-6">
            يتم ربط المحتوى بجهازك لحمايته من المشاركة غير المصرح بها.
          </p>
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#7DD6A5] border-t-transparent mx-auto"></div>
        </div>
      </div>
    );
  }

  const currentFile = pdfFiles[selectedFileIndex];

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col" dir="rtl">
      {/* Header */}
      <header className="bg-gray-800 text-white py-3 px-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg overflow-hidden bg-white flex-shrink-0">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
          <h1 className="font-bold text-lg truncate max-w-[200px] md:max-w-none">
            {productName}
          </h1>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <span className="hidden md:inline">مرحباً، {customerName}</span>
          <div className="w-2 h-2 bg-[#7DD6A5] rounded-full"></div>
        </div>
      </header>

      {/* File Selector - Only show if multiple files */}
      {pdfFiles.length > 1 && (
        <div className="bg-gray-800 border-t border-gray-700 px-4 py-2">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-gray-400 text-sm whitespace-nowrap">الملفات:</span>
            {pdfFiles.map((file, index) => (
              <button
                key={index}
                onClick={() => setSelectedFileIndex(index)}
                className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  selectedFileIndex === index
                    ? 'bg-[#7DD6A5] text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {file.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Watermark */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 watermark-overlay"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 100px,
            rgba(0,0,0,0.02) 100px,
            rgba(0,0,0,0.02) 200px
          )`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] text-gray-900 text-6xl font-bold rotate-[-30deg] whitespace-nowrap">
          {customerName} - رشيقة
        </div>
      </div>

      {/* PDF Viewer Container */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
          {/* PDF Embed using iframe with restricted permissions */}
          <iframe
            src={`${currentFile.url}#toolbar=0&navpanes=0&scrollbar=1`}
            className="w-full h-[80vh] border-0"
            title={currentFile.name}
            sandbox="allow-scripts allow-same-origin"
            style={{
              pointerEvents: 'auto',
            }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 text-white py-3 px-4 flex items-center justify-center gap-4 sticky bottom-0">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 px-4 py-2 rounded-lg"
        >
          السابق
        </button>
        
        <span className="text-sm">
          صفحة {currentPage} من {totalPages}
        </span>
        
        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 px-4 py-2 rounded-lg"
        >
          التالي
        </button>

        <div className="border-r border-gray-600 h-6 mx-2"></div>

        <button
          onClick={() => setScale(Math.max(0.5, scale - 0.1))}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg"
        >
          -
        </button>
        
        <span className="text-sm w-16 text-center">
          {Math.round(scale * 100)}%
        </span>
        
        <button
          onClick={() => setScale(Math.min(2, scale + 0.1))}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg"
        >
          +
        </button>
      </div>

      {/* CSS for print protection */}
      <style jsx global>{`
        @media print {
          body * {
            display: none !important;
          }
          body::after {
            content: "الطباعة غير مسموح بها" !important;
            display: block !important;
            font-size: 48px !important;
            text-align: center !important;
            padding-top: 200px !important;
          }
        }
        
        ::selection {
          background: transparent;
        }
        
        ::-moz-selection {
          background: transparent;
        }
        
        img {
          -webkit-user-drag: none;
          user-drag: none;
        }
      `}</style>
    </div>
  );
}
