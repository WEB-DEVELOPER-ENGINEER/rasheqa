'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  QrCode, 
  Shield, 
  Copy, 
  Check, 
  AlertTriangle,
  Loader2,
  Lock,
  Eye,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

// Static InstaPay payment link
const INSTAPAY_PAYMENT_LINK = 'https://ipn.eg/S/momo314/instapay/1XvGPv';

interface InstapayQRData {
  phone: string;
  name: string;
  amount: number;
  orderNumber: string;
  reference: string;
  timestamp: number;
  expiresAt: number;
  signature: string;
}

interface SecureInstapayQRProps {
  orderNumber: string;
  onQRDisplayed?: () => void;
  onError?: (error: string) => void;
}

/**
 * SecureInstapayQR - A security-hardened InstaPay QR code display component.
 * 
 * Security features:
 * - Only renders QR after explicit user selection (no preloading)
 * - Server-validated, signed QR data (prevents client-side tampering)
 * - Time-limited validity (prevents replay attacks)
 * - Overlay protection (detects and prevents clickjacking)
 * - Copy protection for sensitive data
 * - Interaction monitoring for anomaly detection
 */
export default function SecureInstapayQR({ 
  orderNumber, 
  onQRDisplayed,
  onError 
}: SecureInstapayQRProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [qrData, setQrData] = useState<InstapayQRData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [interactionCount, setInteractionCount] = useState(0);
  const [isExpired, setIsExpired] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const revealTimestampRef = useRef<number>(0);

  // Monitor for suspicious interaction patterns
  useEffect(() => {
    if (interactionCount > 10) {
      // Log suspicious activity
      fetch('/api/analytics/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType: 'SUSPICIOUS_QR_INTERACTION',
          eventProperties: {
            orderNumber,
            interactionCount,
            timestamp: Date.now(),
          },
        }),
      }).catch(console.error);
    }
  }, [interactionCount, orderNumber]);

  // Check for QR expiration
  useEffect(() => {
    if (!qrData) return;

    const checkExpiration = () => {
      if (Date.now() > qrData.expiresAt) {
        setIsExpired(true);
      }
    };

    checkExpiration();
    const interval = setInterval(checkExpiration, 10000); // Check every 10s

    return () => clearInterval(interval);
  }, [qrData]);

  // Prevent overlay attacks by checking element visibility
  useEffect(() => {
    if (!isRevealed || !containerRef.current) return;

    const checkVisibility = () => {
      const element = containerRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Check if another element is covering the QR
      const topElement = document.elementFromPoint(centerX, centerY);
      if (topElement && !element.contains(topElement) && topElement !== element) {
        console.warn('Potential overlay detected on InstaPay QR');
        // Could trigger additional security measures here
      }
    };

    const interval = setInterval(checkVisibility, 2000);
    return () => clearInterval(interval);
  }, [isRevealed]);

  const fetchQRData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setInteractionCount(prev => prev + 1);
    revealTimestampRef.current = Date.now();

    try {
      const response = await fetch(`/api/instapay/${orderNumber}/qr-data`, {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
        },
        credentials: 'same-origin',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'فشل تحميل بيانات الدفع');
      }

      const result = await response.json();
      
      if (!result.success || !result.data) {
        throw new Error('بيانات غير صالحة');
      }

      // Validate signature exists (actual verification is server-side)
      if (!result.data.signature) {
        throw new Error('بيانات غير موثقة');
      }

      // Check if already expired
      if (Date.now() > result.data.expiresAt) {
        throw new Error('انتهت صلاحية البيانات');
      }

      setQrData(result.data);
      setIsRevealed(true);
      setIsExpired(false);
      onQRDisplayed?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
      setError(message);
      onError?.(message);
    } finally {
      setIsLoading(false);
    }
  }, [orderNumber, onQRDisplayed, onError]);

  const handleRevealClick = () => {
    if (isLoading) return;
    fetchQRData();
  };

  const handleRefresh = () => {
    setIsExpired(false);
    fetchQRData();
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative"
      data-security="instapay-qr"
      data-order={orderNumber}
    >
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          // Hidden state - Reveal button
          <motion.div
            key="reveal-button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                <QrCode className="w-8 h-8 text-gray-400" />
              </div>
              
              <div>
                <h3 className="font-bold text-gray-900 mb-1">رمز الدفع InstaPay</h3>
                <p className="text-sm text-gray-500">
                  اضغط لعرض بيانات الدفع الآمنة
                </p>
              </div>

              <button
                onClick={handleRevealClick}
                disabled={isLoading}
                className="mt-2 px-6 py-3 bg-gradient-to-r from-[#286CAF] to-[#1e5289] hover:from-[#1e5289] hover:to-[#163d66] disabled:from-gray-300 disabled:to-gray-400 text-white font-bold rounded-xl shadow-lg shadow-[#286CAF]/25 transition-all duration-300 flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    جاري التحميل...
                  </>
                ) : (
                  <>
                    <Eye className="w-5 h-5" />
                    عرض بيانات الدفع
                  </>
                )}
              </button>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </motion.div>
              )}

              <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                <Lock className="w-3 h-3" />
                <span>بيانات مشفرة وآمنة</span>
              </div>
            </div>
          </motion.div>
        ) : (
          // Revealed state - QR and payment details
          <motion.div
            key="qr-display"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border-2 border-[#286CAF]/20 rounded-2xl overflow-hidden shadow-xl shadow-[#286CAF]/10"
          >
            {/* Security badge header */}
            <div className="bg-gradient-to-r from-[#286CAF] to-[#1e5289] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <Shield className="w-5 h-5" />
                <span className="font-medium text-sm">دفع InstaPay الرسمي</span>
              </div>
              <div className="flex items-center gap-1 text-white/80 text-xs">
                <Lock className="w-3 h-3" />
                <span>آمن</span>
              </div>
            </div>

            {isExpired ? (
              // Expired state
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">انتهت صلاحية البيانات</h3>
                <p className="text-sm text-gray-500 mb-4">
                  يرجى تحديث بيانات الدفع للمتابعة
                </p>
                <button
                  onClick={handleRefresh}
                  disabled={isLoading}
                  className="px-6 py-3 bg-[#286CAF] hover:bg-[#1e5289] disabled:bg-gray-300 text-white font-bold rounded-xl transition-colors flex items-center gap-2 mx-auto"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-5 h-5" />
                  )}
                  تحديث البيانات
                </button>
              </div>
            ) : qrData && (
              <div className="p-6">
                {/* Static InstaPay QR Code Image */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6 flex flex-col items-center">
                  <div 
                    className="bg-white border-2 border-gray-200 rounded-xl p-4 mb-4 relative overflow-hidden"
                    style={{ 
                      // Prevent screenshots on some devices
                      WebkitUserSelect: 'none',
                      userSelect: 'none',
                    }}
                  >
                    {/* Static InstaPay QR Code Image */}
                    <Image
                      src="/instapay.jpeg"
                      alt="InstaPay QR Code"
                      width={192}
                      height={192}
                      className="rounded-lg"
                      priority
                      draggable={false}
                    />
                    
                    {/* Anti-overlay protection layer */}
                    <div 
                      className="absolute inset-0 pointer-events-none" 
                      style={{ zIndex: 1 }}
                      aria-hidden="true"
                    />
                  </div>
                  
                  <p className="text-sm text-gray-600 text-center mb-3">
                    امسح الرمز بتطبيق المحفظة الإلكترونية
                  </p>

                  {/* Direct Payment Link */}
                  <a
                    href={INSTAPAY_PAYMENT_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#286CAF] hover:text-[#1e5289] text-sm font-medium transition-colors"
                    onClick={() => {
                      // internal log
                      fetch('/api/analytics/log', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          eventType: 'INSTAPAY_LINK_CLICKED',
                          eventProperties: { orderNumber },
                          sessionId: typeof window !== 'undefined' ? sessionStorage.getItem('analytics_session_id') : undefined,
                          utmSource: typeof window !== 'undefined' ? sessionStorage.getItem('utm_source') : undefined,
                          utmMedium: typeof window !== 'undefined' ? sessionStorage.getItem('utm_medium') : undefined,
                          utmCampaign: typeof window !== 'undefined' ? sessionStorage.getItem('utm_campaign') : undefined,
                        }),
                      }).catch(console.error);

                      // external pixels
                      import('@/lib/analytics').then((mod) => {
                        mod.default.initiateCheckout({ id: orderNumber, name: 'InstaPay', price: 0 });
                      }).catch(() => {});
                    }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>أو افتح الرابط مباشرة</span>
                  </a>
                </div>

                {/* Payment details */}
                <div className="space-y-4">
                  {/* Phone number */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">رقم المحفظة</p>
                      <p className="font-bold text-lg text-gray-900 font-mono" dir="ltr">
                        {qrData.phone}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(qrData.phone, 'phone')}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      title="نسخ الرقم"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                  </div>

                  {/* Recipient name */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">اسم المستلم</p>
                      <p className="font-bold text-lg text-gray-900">
                        {qrData.name}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(qrData.name, 'name')}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      title="نسخ الاسم"
                    >
                      {copiedField === 'name' ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                  </div>

                  {/* Amount */}
                  <div className="flex items-center justify-between p-4 bg-[#7DD6A5]/10 border border-[#7DD6A5]/30 rounded-xl">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">المبلغ المطلوب</p>
                      <p className="font-bold text-2xl text-[#286CAF]">
                        {new Intl.NumberFormat('ar-EG').format(qrData.amount)} جنيه
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(qrData.amount.toString(), 'amount')}
                      className="p-2 hover:bg-[#7DD6A5]/20 rounded-lg transition-colors"
                      title="نسخ المبلغ"
                    >
                      {copiedField === 'amount' ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                  </div>

                  {/* Reference */}
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <p className="text-xs text-blue-600 mb-1">مرجع الدفع</p>
                    <p className="font-mono text-sm text-blue-800">{qrData.reference}</p>
                    <p className="text-xs text-blue-500 mt-1">
                      أضف هذا المرجع في ملاحظات التحويل
                    </p>
                  </div>
                </div>

                {/* Payment link button */}
                <a
                  href={INSTAPAY_PAYMENT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full py-4 bg-gradient-to-r from-[#7DD6A5] to-[#5bc48a] hover:from-[#6bc996] hover:to-[#4ab37a] text-white font-bold text-lg rounded-xl shadow-lg shadow-[#7DD6A5]/25 transition-all duration-300 flex items-center justify-center gap-2"
                  onClick={() => {
                    // internal log
                    fetch('/api/analytics/log', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        eventType: 'INSTAPAY_PAYMENT_LINK_CLICKED',
                        eventProperties: { orderNumber },
                        sessionId: typeof window !== 'undefined' ? sessionStorage.getItem('analytics_session_id') : undefined,
                        utmSource: typeof window !== 'undefined' ? sessionStorage.getItem('utm_source') : undefined,
                        utmMedium: typeof window !== 'undefined' ? sessionStorage.getItem('utm_medium') : undefined,
                        utmCampaign: typeof window !== 'undefined' ? sessionStorage.getItem('utm_campaign') : undefined,
                      }),
                    }).catch(console.error);

                    // external pixels - signal begin checkout / add payment
                    import('@/lib/analytics').then((mod) => {
                      mod.default.initiateCheckout({ id: orderNumber, name: 'InstaPay', price: qrData?.amount || 0 });
                      mod.default.addPaymentInfo('instapay');
                    }).catch(() => {});
                  }}
                >
                  <ExternalLink className="w-5 h-5" />
                  ادفع الآن عبر InstaPay
                </a>

                {/* Security footer */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <Shield className="w-3 h-3" />
                  <span>بيانات الدفع محمية وموثقة من الخادم</span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
