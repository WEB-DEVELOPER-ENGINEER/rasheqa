/**
 * Client-side analytics helper: fires to GTM dataLayer, external pixels (if loaded),
 * and to internal /api/analytics/log.
 * 
 * Architecture: All events push to dataLayer first for GTM orchestration,
 * then fire to pixels as fallback for direct implementations.
 * 
 * Meant to be used from 'use client' components only.
 */

// Type definitions
export type ProductLike = { 
  id: string; 
  name?: string; 
  price?: number; 
  currency?: string;
  category?: string;
};

export type PurchaseData = { 
  orderId: string; 
  value: number; 
  currency?: string; 
  productId: string; 
  productName?: string;
};

export type FormEventData = {
  formId: string;
  formName?: string;
  field?: string;
  success?: boolean;
  errors?: string[];
};

export type CTAClickData = {
  buttonId?: string;
  buttonText?: string;
  location?: string;
  destination?: string;
};

export type ErrorData = {
  errorMessage: string;
  errorStack?: string;
  errorType?: string;
  componentName?: string;
  url?: string;
  lineNo?: number;
  columnNo?: number;
};

// Extend Window interface for type safety
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    fbq: (action: string, event: string, params?: Record<string, unknown>) => void;
    gtag: (...args: unknown[]) => void;
    ttq: {
      page: () => void;
      track: (event: string, params?: Record<string, unknown>) => void;
    };
    mixpanel?: {
      track: (event: string, props?: Record<string, unknown>) => void;
    };
  }
}

// Debug mode for development
const DEBUG = process.env.NODE_ENV === 'development';

function debugLog(platform: string, event: string, data: unknown) {
  if (DEBUG && typeof window !== 'undefined') {
    console.groupCollapsed(`📊 Analytics: ${platform} - ${event}`);
    console.log('Data:', data);
    console.log('Timestamp:', new Date().toISOString());
    console.groupEnd();
  }
}

function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  let sessionId = sessionStorage.getItem('analytics_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem('analytics_session_id', sessionId);
  }
  return sessionId;
}

function getDataLayer(): Record<string, unknown>[] {
  if (typeof window === 'undefined') return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function pushToDataLayer(event: string, data: Record<string, unknown> = {}) {
  const dataLayer = getDataLayer();
  const payload = {
    event,
    ...data,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
  };
  dataLayer.push(payload);
  debugLog('GTM DataLayer', event, payload);
}

async function logInternal(eventType: string, eventProperties: Record<string, unknown> = {}) {
  try {
    const utm = {
      utmSource: sessionStorage.getItem('utm_source') || undefined,
      utmMedium: sessionStorage.getItem('utm_medium') || undefined,
      utmCampaign: sessionStorage.getItem('utm_campaign') || undefined,
    };

    // Non-blocking fetch
    fetch('/api/analytics/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType,
        eventProperties: sanitizeProperties(eventProperties),
        sessionId: getSessionId(),
        ...utm,
      }),
    }).catch((err) => {
      if (DEBUG) console.error('Internal analytics log failed:', err);
    });
  } catch (err) {
    if (DEBUG) console.error('Internal analytics log failed:', err);
  }
}

/**
 * Sanitize properties to remove potential PII
 */
function sanitizeProperties(props: Record<string, unknown>): Record<string, unknown> {
  const piiPatterns = {
    email: /[^@\s]+@[^@\s]+\.[^@\s]+/gi,
    phone: /\+?[0-9]{10,15}/g,
  };

  const sanitized: Record<string, unknown> = {};
  
  Object.entries(props).forEach(([key, value]) => {
    if (typeof value === 'string') {
      let sanitizedValue = value;
      Object.entries(piiPatterns).forEach(([type, pattern]) => {
        if (pattern.test(sanitizedValue)) {
          sanitizedValue = `[REDACTED_${type.toUpperCase()}]`;
        }
      });
      sanitized[key] = sanitizedValue;
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeProperties(value as Record<string, unknown>);
    } else {
      sanitized[key] = value;
    }
  });

  return sanitized;
}

export const analytics = {
  /**
   * Track page views - fires on initial load and SPA navigation
   */
  pageView: (pageName = document.title, data: Record<string, unknown> = {}) => {
    const eventData = {
      page_title: pageName,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '',
      page_location: typeof window !== 'undefined' ? window.location.href : '',
      page_referrer: typeof document !== 'undefined' ? document.referrer : '',
      ...data,
    };

    // Push to dataLayer for GTM (primary)
    pushToDataLayer('page_view', eventData);

    try {
      // Meta Pixel
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'PageView');
        debugLog('Meta Pixel', 'PageView', {});
      }
      // GA4 (fallback if not using GTM)
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'page_view', eventData);
        debugLog('GA4', 'page_view', eventData);
      }
      // TikTok
      if (typeof window !== 'undefined' && window.ttq?.page) {
        window.ttq.page();
        debugLog('TikTok', 'page', {});
      }
    } catch (e) {
      if (DEBUG) console.error('Pixel page view error:', e);
    }

    logInternal('PAGE_VIEW', eventData);
  },

  /**
   * Track product/content views
   */
  viewContent: (product: ProductLike) => {
    const eventData = {
      content_type: 'product',
      content_id: product.id,
      content_name: product.name,
      content_category: product.category,
      value: product.price,
      currency: product.currency || 'EGP',
    };

    pushToDataLayer('view_content', eventData);

    try {
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'ViewContent', {
          content_ids: [product.id],
          content_name: product.name,
          content_type: 'product',
          value: product.price,
          currency: product.currency || 'EGP',
        });
        debugLog('Meta Pixel', 'ViewContent', eventData);
      }
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'view_item', {
          items: [{ 
            item_id: product.id, 
            item_name: product.name, 
            price: product.price,
            item_category: product.category,
          }],
          value: product.price,
          currency: product.currency || 'EGP',
        });
        debugLog('GA4', 'view_item', eventData);
      }
      if (typeof window !== 'undefined' && window.ttq) {
        window.ttq.track('ViewContent', {
          content_id: product.id,
          content_name: product.name,
          value: product.price,
          currency: product.currency || 'EGP',
        });
        debugLog('TikTok', 'ViewContent', eventData);
      }
    } catch (e) {
      if (DEBUG) console.error('Pixel view content error:', e);
    }

    logInternal('VIEW_CONTENT', eventData);
  },

  /**
   * Track checkout initiation
   */
  initiateCheckout: (product: ProductLike) => {
    const eventData = {
      content_id: product.id,
      content_name: product.name,
      value: product.price,
      currency: product.currency || 'EGP',
    };

    pushToDataLayer('begin_checkout', eventData);

    try {
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'InitiateCheckout', {
          content_ids: [product.id],
          value: product.price,
          currency: product.currency || 'EGP',
        });
        debugLog('Meta Pixel', 'InitiateCheckout', eventData);
      }
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'begin_checkout', {
          items: [{ item_id: product.id, item_name: product.name, price: product.price }],
          value: product.price,
          currency: product.currency || 'EGP',
        });
        debugLog('GA4', 'begin_checkout', eventData);
      }
      if (typeof window !== 'undefined' && window.ttq) {
        window.ttq.track('InitiateCheckout', {
          content_id: product.id,
          value: product.price,
          currency: product.currency || 'EGP',
        });
        debugLog('TikTok', 'InitiateCheckout', eventData);
      }
    } catch (e) {
      if (DEBUG) console.error('Pixel initiate checkout error:', e);
    }

    logInternal('INITIATE_CHECKOUT', eventData);
  },

  /**
   * Track payment info addition
   */
  addPaymentInfo: (method: string) => {
    const eventData = {
      payment_type: method,
    };

    pushToDataLayer('add_payment_info', eventData);

    try {
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'AddPaymentInfo', { payment_type: method });
        debugLog('Meta Pixel', 'AddPaymentInfo', eventData);
      }
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'add_payment_info', { payment_type: method });
        debugLog('GA4', 'add_payment_info', eventData);
      }
      if (typeof window !== 'undefined' && window.ttq) {
        window.ttq.track('AddPaymentInfo', { payment_type: method });
        debugLog('TikTok', 'AddPaymentInfo', eventData);
      }
    } catch (e) {
      if (DEBUG) console.error('Pixel add payment info error:', e);
    }

    logInternal('ADD_PAYMENT_INFO', eventData);
  },

  /**
   * Track completed purchases
   */
  purchase: (order: PurchaseData) => {
    const eventData = {
      transaction_id: order.orderId,
      value: order.value,
      currency: order.currency || 'EGP',
      content_id: order.productId,
      content_name: order.productName,
    };

    pushToDataLayer('purchase', eventData);

    try {
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'Purchase', {
          content_ids: [order.productId],
          content_name: order.productName,
          value: order.value,
          currency: order.currency || 'EGP',
        });
        debugLog('Meta Pixel', 'Purchase', eventData);
      }
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'purchase', {
          transaction_id: order.orderId,
          value: order.value,
          currency: order.currency || 'EGP',
          items: [{ item_id: order.productId, item_name: order.productName, price: order.value }],
        });
        debugLog('GA4', 'purchase', eventData);
      }
      if (typeof window !== 'undefined' && window.ttq) {
        window.ttq.track('CompletePayment', {
          content_id: order.productId,
          value: order.value,
          currency: order.currency || 'EGP',
        });
        debugLog('TikTok', 'CompletePayment', eventData);
      }
    } catch (e) {
      if (DEBUG) console.error('Pixel purchase error:', e);
    }

    logInternal('PURCHASE', eventData);
  },

  /**
   * Track generic events (scroll depth, CTA clicks, etc.)
   */
  track: (eventName: string, data: Record<string, unknown> = {}) => {
    pushToDataLayer(eventName, data);
    
    // Also send to Mixpanel if available
    try {
      if (typeof window !== 'undefined' && window.mixpanel?.track) {
        window.mixpanel.track(eventName, data);
        debugLog('Mixpanel', eventName, data);
      }
    } catch (e) {
      if (DEBUG) console.error('Mixpanel track error:', e);
    }

    logInternal(eventName.toUpperCase().replace(/-/g, '_'), data);
  },

  /**
   * Track CTA button clicks
   */
  ctaClick: (data: CTAClickData) => {
    const eventData = {
      button_id: data.buttonId,
      button_text: data.buttonText,
      click_location: data.location,
      click_destination: data.destination,
    };

    pushToDataLayer('cta_click', eventData);
    logInternal('CTA_CLICK', eventData);
  },

  /**
   * Track form interactions
   */
  formStart: (data: FormEventData) => {
    const eventData = {
      form_id: data.formId,
      form_name: data.formName,
      field_name: data.field,
    };

    pushToDataLayer('form_start', eventData);
    logInternal('FORM_START', eventData);
  },

  formSubmit: (data: FormEventData) => {
    const eventData = {
      form_id: data.formId,
      form_name: data.formName,
      success: data.success,
    };

    pushToDataLayer('form_submit', eventData);

    // Track as Lead in Meta Pixel for successful form submissions
    if (data.success && typeof window !== 'undefined' && window.fbq) {
      try {
        window.fbq('track', 'Lead', { content_name: data.formName || data.formId });
        debugLog('Meta Pixel', 'Lead', eventData);
      } catch (e) {
        if (DEBUG) console.error('Meta Pixel Lead error:', e);
      }
    }

    logInternal('FORM_SUBMIT', eventData);
  },

  formError: (data: FormEventData) => {
    const eventData = {
      form_id: data.formId,
      form_name: data.formName,
      errors: data.errors,
    };

    pushToDataLayer('form_error', eventData);
    logInternal('FORM_ERROR', eventData);
  },

  /**
   * Track errors and exceptions
   */
  error: (data: ErrorData) => {
    const eventData = {
      error_message: data.errorMessage,
      error_type: data.errorType || 'javascript_error',
      error_stack: data.errorStack,
      component_name: data.componentName,
      page_url: data.url || (typeof window !== 'undefined' ? window.location.href : ''),
      line_number: data.lineNo,
      column_number: data.columnNo,
    };

    pushToDataLayer('exception', eventData);

    // GA4 exception tracking
    try {
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'exception', {
          description: data.errorMessage,
          fatal: false,
        });
        debugLog('GA4', 'exception', eventData);
      }
    } catch {
      // Silently fail - don't create infinite error loop
    }

    logInternal('ERROR', eventData);
  },

  /**
   * Track scroll depth milestones
   */
  scrollDepth: (percent: number) => {
    const eventData = {
      scroll_percent: percent,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '',
      page_title: typeof document !== 'undefined' ? document.title : '',
    };

    pushToDataLayer('scroll_depth', eventData);
    logInternal('SCROLL_DEPTH', eventData);
  },

  /**
   * Track when products are viewed in a list (homepage, category page)
   */
  viewItemList: (products: ProductLike[], listName: string, listId?: string) => {
    const eventData = {
      item_list_id: listId || listName.toLowerCase().replace(/\s+/g, '_'),
      item_list_name: listName,
      items: products.map((product, index) => ({
        item_id: product.id,
        item_name: product.name,
        index,
        price: product.price,
        currency: product.currency || 'EGP',
        item_category: product.category,
      })),
    };

    pushToDataLayer('view_item_list', eventData);
    
    try {
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'ViewCategory', {
          content_ids: products.map(p => p.id),
          content_type: 'product_group',
        });
        debugLog('Meta Pixel', 'ViewCategory', eventData);
      }
    } catch (e) {
      if (DEBUG) console.error('Pixel view item list error:', e);
    }

    logInternal('VIEW_ITEM_LIST', { list_name: listName, item_count: products.length });
  },

  /**
   * Track product clicks from lists
   */
  selectItem: (product: ProductLike, listName: string, position: number) => {
    const eventData = {
      item_list_name: listName,
      items: [{
        item_id: product.id,
        item_name: product.name,
        index: position,
        price: product.price,
        currency: product.currency || 'EGP',
        item_category: product.category,
      }],
    };

    pushToDataLayer('select_item', eventData);
    logInternal('SELECT_ITEM', eventData);
  },

  /**
   * Track content access (post-purchase)
   */
  contentAccess: (data: {
    contentId: string;
    contentName: string;
    orderNumber: string;
    accessType: 'view' | 'download';
  }) => {
    const eventData = {
      content_id: data.contentId,
      content_name: data.contentName,
      order_number: data.orderNumber,
      access_type: data.accessType,
    };

    pushToDataLayer('content_access', eventData);
    logInternal('CONTENT_ACCESS', eventData);
  },
};

// Setup global error handler for automatic error tracking
if (typeof window !== 'undefined') {
  // Catch unhandled errors
  window.onerror = (message, source, lineno, colno, error) => {
    analytics.error({
      errorMessage: String(message),
      errorStack: error?.stack,
      errorType: 'uncaught_error',
      url: source || undefined,
      lineNo: lineno || undefined,
      columnNo: colno || undefined,
    });
    return false; // Let the error propagate
  };

  // Catch unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    analytics.error({
      errorMessage: event.reason?.message || String(event.reason),
      errorStack: event.reason?.stack,
      errorType: 'unhandled_promise_rejection',
    });
  });
}

export default analytics;
