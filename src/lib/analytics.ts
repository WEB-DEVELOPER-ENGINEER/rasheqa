/**
 * Client-side analytics helper: fires to GTM dataLayer and internal /api/analytics/log.
 * 
 * ARCHITECTURE:
 * All events push to dataLayer ONLY. GTM is the single source of truth 
 * for orchestrating all downstream pixels (GA4, Meta, TikTok, etc.).
 * 
 * This approach provides:
 * - Single network overhead (GTM handles everything)
 * - Consistent event naming across platforms
 * - Centralized management through GTM UI
 * - Proper consent gating handled by GTM
 * - No duplicate pixel fires
 * 
 * IMPORTANT: Do not call window.fbq, window.gtag, etc. directly.
 * Configure all pixels in GTM container to fire based on dataLayer events.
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
    dataLayer: DataLayerEvent[];
  }
}

type DataLayerEvent = Record<string, unknown>;

// Debug mode configuration
const DEBUG = typeof localStorage !== 'undefined' &&
  localStorage.getItem('analytics_debug') === 'true';

/**
 * Debug logging for development
 */
function debugLog(event: string, data: unknown): void {
  if (DEBUG && typeof window !== 'undefined') {
    console.groupCollapsed(`📊 Analytics: ${event}`);
    console.log('Data:', data);
    console.log('Timestamp:', new Date().toISOString());
    console.groupEnd();
  }
}

/**
 * Get or create session ID for analytics correlation
 */
function getSessionId(): string {
  if (typeof window === 'undefined') return '';

  try {
    let sessionId = sessionStorage.getItem('analytics_session_id');
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem('analytics_session_id', sessionId);
    }
    return sessionId;
  } catch {
    // SessionStorage may be unavailable in some contexts
    return '';
  }
}

/**
 * Initialize and get dataLayer array
 */
function getDataLayer(): DataLayerEvent[] {
  if (typeof window === 'undefined') return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/**
 * Push event to dataLayer for GTM consumption
 * GTM triggers should be configured to fire appropriate pixels
 */
function pushToDataLayer(event: string, data: DataLayerEvent = {}): void {
  const dataLayer = getDataLayer();
  const payload: DataLayerEvent = {
    event,
    ...data,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
  };

  dataLayer.push(payload);
  debugLog(event, payload);
}

/**
 * Send event to internal analytics API for server-side storage
 * Non-blocking with error suppression
 */
async function logInternal(
  eventType: string,
  eventProperties: DataLayerEvent = {}
): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    const utm = {
      utmSource: sessionStorage.getItem('utm_source') || undefined,
      utmMedium: sessionStorage.getItem('utm_medium') || undefined,
      utmCampaign: sessionStorage.getItem('utm_campaign') || undefined,
    };

    // Non-blocking fetch - fire and forget
    fetch('/api/analytics/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType,
        eventProperties: sanitizeProperties(eventProperties),
        sessionId: getSessionId(),
        ...utm,
      }),
      // Use keepalive for reliable delivery during page unload
      keepalive: true,
    }).catch(() => {
      // Silently fail - analytics should never break user experience
    });
  } catch {
    // Silently fail
  }
}

/**
 * Sanitize properties to remove potential PII
 * Prevents accidental logging of sensitive information
 */
function sanitizeProperties(props: DataLayerEvent): DataLayerEvent {
  const piiPatterns: Record<string, RegExp> = {
    email: /[^@\s]+@[^@\s]+\.[^@\s]+/gi,
    phone: /\+?[0-9]{10,15}/g,
    // Add credit card pattern for extra safety
    card: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
  };

  const sanitized: DataLayerEvent = {};

  for (const [key, value] of Object.entries(props)) {
    if (typeof value === 'string') {
      let sanitizedValue = value;
      for (const [type, pattern] of Object.entries(piiPatterns)) {
        if (pattern.test(sanitizedValue)) {
          sanitizedValue = `[REDACTED_${type.toUpperCase()}]`;
        }
      }
      sanitized[key] = sanitizedValue;
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeProperties(value as DataLayerEvent);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

/**
 * Analytics API
 * All methods push to dataLayer for GTM consumption
 */
export const analytics = {
  /**
   * Track page views - fires on initial load and SPA navigation
   * GTM trigger: Custom Event = "page_view"
   */
  pageView: (pageName = document.title, data: DataLayerEvent = {}): void => {
    const eventData: DataLayerEvent = {
      page_title: pageName,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '',
      page_location: typeof window !== 'undefined' ? window.location.href : '',
      page_referrer: typeof document !== 'undefined' ? document.referrer : '',
      ...data,
    };

    pushToDataLayer('page_view', eventData);
    logInternal('PAGE_VIEW', eventData);
  },

  /**
   * Track product/content views
   * GTM trigger: Custom Event = "view_content"
   * Maps to: GA4 view_item, Meta ViewContent, TikTok ViewContent
   */
  viewContent: (product: ProductLike): void => {
    const eventData: DataLayerEvent = {
      content_type: 'product',
      content_id: product.id,
      content_name: product.name,
      content_category: product.category,
      value: product.price,
      currency: product.currency || 'EGP',
      // E-commerce data layer format for GA4
      ecommerce: {
        items: [{
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price ? product.price / 100 : 0,
          currency: product.currency || 'EGP',
        }],
      },
    };

    pushToDataLayer('view_content', eventData);
    logInternal('VIEW_CONTENT', eventData);
  },

  /**
   * Track checkout initiation
   * GTM trigger: Custom Event = "begin_checkout"
   * Maps to: GA4 begin_checkout, Meta InitiateCheckout, TikTok InitiateCheckout
   */
  initiateCheckout: (product: ProductLike): void => {
    const eventData: DataLayerEvent = {
      content_id: product.id,
      content_name: product.name,
      value: product.price,
      currency: product.currency || 'EGP',
      ecommerce: {
        items: [{
          item_id: product.id,
          item_name: product.name,
          price: product.price ? product.price / 100 : 0,
          currency: product.currency || 'EGP',
        }],
        value: product.price ? product.price / 100 : 0,
        currency: product.currency || 'EGP',
      },
    };

    pushToDataLayer('begin_checkout', eventData);
    logInternal('INITIATE_CHECKOUT', eventData);
  },

  /**
   * Track payment info addition
   * GTM trigger: Custom Event = "add_payment_info"
   * Maps to: GA4 add_payment_info, Meta AddPaymentInfo
   */
  addPaymentInfo: (method: string): void => {
    const eventData: DataLayerEvent = {
      payment_type: method,
    };

    pushToDataLayer('add_payment_info', eventData);
    logInternal('ADD_PAYMENT_INFO', eventData);
  },

  /**
   * Track completed purchases
   * GTM trigger: Custom Event = "purchase"
   * Maps to: GA4 purchase, Meta Purchase, TikTok CompletePayment
   */
  purchase: (order: PurchaseData): void => {
    const eventData: DataLayerEvent = {
      transaction_id: order.orderId,
      value: order.value,
      currency: order.currency || 'EGP',
      content_id: order.productId,
      content_name: order.productName,
      ecommerce: {
        transaction_id: order.orderId,
        value: order.value / 100,
        currency: order.currency || 'EGP',
        items: [{
          item_id: order.productId,
          item_name: order.productName,
          price: order.value / 100,
          quantity: 1,
        }],
      },
    };

    pushToDataLayer('purchase', eventData);
    logInternal('PURCHASE', eventData);
  },

  /**
   * Track generic custom events
   * GTM trigger: Custom Event = {eventName}
   */
  track: (eventName: string, data: DataLayerEvent = {}): void => {
    pushToDataLayer(eventName, data);
    logInternal(eventName.toUpperCase().replace(/-/g, '_'), data);
  },

  /**
   * Track CTA button clicks
   * GTM trigger: Custom Event = "cta_click"
   */
  ctaClick: (data: CTAClickData): void => {
    const eventData: DataLayerEvent = {
      button_id: data.buttonId,
      button_text: data.buttonText,
      click_location: data.location,
      click_destination: data.destination,
    };

    pushToDataLayer('cta_click', eventData);
    logInternal('CTA_CLICK', eventData);
  },

  /**
   * Track form start (first interaction)
   * GTM trigger: Custom Event = "form_start"
   */
  formStart: (data: FormEventData): void => {
    const eventData: DataLayerEvent = {
      form_id: data.formId,
      form_name: data.formName,
      field_name: data.field,
    };

    pushToDataLayer('form_start', eventData);
    logInternal('FORM_START', eventData);
  },

  /**
   * Track form submission
   * GTM trigger: Custom Event = "form_submit"
   * On success, also triggers "generate_lead" for conversion tracking
   */
  formSubmit: (data: FormEventData): void => {
    const eventData: DataLayerEvent = {
      form_id: data.formId,
      form_name: data.formName,
      success: data.success,
    };

    pushToDataLayer('form_submit', eventData);

    // Push lead event for successful form submissions
    if (data.success) {
      pushToDataLayer('generate_lead', {
        form_id: data.formId,
        form_name: data.formName,
      });
    }

    logInternal('FORM_SUBMIT', eventData);
  },

  /**
   * Track form errors
   * GTM trigger: Custom Event = "form_error"
   */
  formError: (data: FormEventData): void => {
    const eventData: DataLayerEvent = {
      form_id: data.formId,
      form_name: data.formName,
      errors: data.errors,
    };

    pushToDataLayer('form_error', eventData);
    logInternal('FORM_ERROR', eventData);
  },

  /**
   * Track errors and exceptions
   * GTM trigger: Custom Event = "exception"
   */
  error: (data: ErrorData): void => {
    const eventData: DataLayerEvent = {
      error_message: data.errorMessage,
      error_type: data.errorType || 'javascript_error',
      error_stack: data.errorStack,
      component_name: data.componentName,
      page_url: data.url || (typeof window !== 'undefined' ? window.location.href : ''),
      line_number: data.lineNo,
      column_number: data.columnNo,
    };

    pushToDataLayer('exception', eventData);
    logInternal('ERROR', eventData);
  },

  /**
   * Track scroll depth milestones
   * GTM trigger: Custom Event = "scroll_depth"
   */
  scrollDepth: (percent: number): void => {
    const eventData: DataLayerEvent = {
      scroll_percent: percent,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '',
      page_title: typeof document !== 'undefined' ? document.title : '',
    };

    pushToDataLayer('scroll_depth', eventData);
    logInternal('SCROLL_DEPTH', eventData);
  },

  /**
   * Track product list views
   * GTM trigger: Custom Event = "view_item_list"
   */
  viewItemList: (products: ProductLike[], listName: string, listId?: string): void => {
    const eventData: DataLayerEvent = {
      item_list_id: listId || listName.toLowerCase().replace(/\s+/g, '_'),
      item_list_name: listName,
      items: products.map((product, index) => ({
        item_id: product.id,
        item_name: product.name,
        index,
        price: product.price ? product.price / 100 : 0,
        currency: product.currency || 'EGP',
        item_category: product.category,
      })),
      ecommerce: {
        item_list_id: listId || listName.toLowerCase().replace(/\s+/g, '_'),
        item_list_name: listName,
        items: products.map((product, index) => ({
          item_id: product.id,
          item_name: product.name,
          index,
          price: product.price ? product.price / 100 : 0,
          currency: product.currency || 'EGP',
          item_category: product.category,
        })),
      },
    };

    pushToDataLayer('view_item_list', eventData);
    logInternal('VIEW_ITEM_LIST', { list_name: listName, item_count: products.length });
  },

  /**
   * Track product clicks from lists
   * GTM trigger: Custom Event = "select_item"
   */
  selectItem: (product: ProductLike, listName: string, position: number): void => {
    const eventData: DataLayerEvent = {
      item_list_name: listName,
      items: [{
        item_id: product.id,
        item_name: product.name,
        index: position,
        price: product.price ? product.price / 100 : 0,
        currency: product.currency || 'EGP',
        item_category: product.category,
      }],
      ecommerce: {
        item_list_name: listName,
        items: [{
          item_id: product.id,
          item_name: product.name,
          index: position,
          price: product.price ? product.price / 100 : 0,
          currency: product.currency || 'EGP',
          item_category: product.category,
        }],
      },
    };

    pushToDataLayer('select_item', eventData);
    logInternal('SELECT_ITEM', eventData);
  },

  /**
   * Track content access (post-purchase)
   * GTM trigger: Custom Event = "content_access"
   */
  contentAccess: (data: {
    contentId: string;
    contentName: string;
    orderNumber: string;
    accessType: 'view' | 'download';
  }): void => {
    const eventData: DataLayerEvent = {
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
