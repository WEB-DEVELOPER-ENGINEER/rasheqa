/**
 * Client-side analytics helper: fires to GTM dataLayer and direct pixels (Meta, TikTok).
 * 
 * ARCHITECTURE:
 * 1. Pushes to dataLayer for GTM orchestration (Single Source of Truth).
 * 2. Pushes directly to Meta (fbq) and TikTok (ttq) as a ROBUST FALLBACK.
 *    This ensures tracking works even if GTM tags are not yet configured.
 * 3. Logs to internal API for server-side correlation.
 */

/**
 * Hash a string using SHA-256 on the client side
 */
async function hashString(str: string): Promise<string> {
  if (!str) return '';
  const cleanStr = str.trim().toLowerCase();
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(cleanStr);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    console.error('Hashing error:', e);
    return '';
  }
}

// Type definitions
export type ProductLike = {
  id: string;
  name?: string;
  price?: number; // Price in main currency unit (e.g. 500 EGP)
  currency?: string;
  category?: string;
};

export type PurchaseData = {
  orderId: string;
  value: number; // Value in main currency unit (e.g. 500 EGP)
  currency?: string;
  productId: string;
  productName?: string;
  email?: string;
  phone?: string;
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
    fbq: any;
    ttq: any;
    mixpanel: any;
  }
}

export interface Analytics {
  pageView: (pageName?: string, data?: DataLayerEvent) => void;
  viewContent: (product: ProductLike) => void;
  initiateCheckout: (product: ProductLike, userData?: { email?: string; phone?: string }) => Promise<void>;
  addPaymentInfo: (method: string, product?: ProductLike, userData?: { email?: string; phone?: string }) => Promise<void>;
  placeOrder: (order: PurchaseData) => Promise<void>;
  purchase: (order: PurchaseData) => Promise<void>;
  track: (event: string, data?: DataLayerEvent) => void;
  ctaClick: (data: CTAClickData) => void;
  formStart: (data: FormEventData) => void;
  formSubmit: (data: FormEventData) => void;
  formError: (data: FormEventData) => void;
  error: (data: ErrorData) => void;
  scrollDepth: (depth: number, pageName?: string) => void;
  viewItemList: (products: ProductLike[], listName: string, listId?: string) => void;
  selectItem: (product: ProductLike, listName: string, position: number) => void;
  contentAccess: (data: {
    contentId: string;
    contentName: string;
    orderNumber: string;
    accessType: 'view' | 'download';
  }) => void;
}

type DataLayerEvent = Record<string, unknown>;

// Debug mode configuration
const DEBUG = typeof window !== 'undefined' && (
  localStorage.getItem('analytics_debug') === 'true' ||
  window.location.search.includes('debug_analytics=true')
);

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
    return '';
  }
}

/**
 * Initialize and get dataLayer array
 */
function getDataLayer(): DataLayerEvent[] {
  if (typeof window === 'undefined') return [];
  (window as any).dataLayer = (window as any).dataLayer || [];
  return (window as any).dataLayer;
}

/**
 * Ensure Pixel stubs exist so events are never lost
 */
function ensureStubs(): void {
  if (typeof window === 'undefined') return;

  // GTM dataLayer
  (window as any).dataLayer = (window as any).dataLayer || [];

  // Meta Pixel Stub
  if (!(window as any).fbq) {
    const n = (window as any).fbq = function (...args: any[]) {
      n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
    } as any;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
  }

  // TikTok Pixel Stub
  if (!(window as any).ttq) {
    (window as any).TiktokAnalyticsObject = 'ttq';
    const ttq = ((window as any).ttq = (window as any).ttq || []);
    ttq.methods = [
      'page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie',
    ];
    ttq.setAndDefer = function (t: any, e: any) {
      t[e] = function () {
        t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
      };
    };
    for (let i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
  }
}

// Initialize stubs immediately on import
if (typeof window !== 'undefined') {
  ensureStubs();
}

/**
 * Push event to dataLayer for GTM consumption
 */
function pushToDataLayer(event: string, data: DataLayerEvent = {}): void {
  ensureStubs();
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
 * Send event to internal analytics API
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

    fetch('/api/analytics/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType,
        eventProperties: sanitizeProperties(eventProperties),
        sessionId: getSessionId(),
        ...utm,
      }),
      keepalive: true,
    }).catch(() => { });
  } catch { }
}

/**
 * Sanitize properties to remove potential PII
 */
function sanitizeProperties(props: DataLayerEvent): DataLayerEvent {
  const piiPatterns: Record<string, RegExp> = {
    email: /[^@\s]+@[^@\s]+\.[^@\s]+/gi,
    phone: /\+?[0-9]{10,15}/g,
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
 */
export const analytics: Analytics = {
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

    // Direct Pixel Fallbacks
    if (typeof window !== 'undefined') {
      if (window.fbq) window.fbq('track', 'PageView');
      if (window.ttq) window.ttq.page();
      if (window.mixpanel) window.mixpanel.track('Page View', eventData);
    }
  },

  viewContent: (product: ProductLike): void => {
    const price = product.price || 0;
    const eventData: DataLayerEvent = {
      ecommerce: {
        value: price,
        currency: product.currency || 'EGP',
        items: [{
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: price,
          currency: product.currency || 'EGP',
        }],
      },
      tt_content_type: 'product',
    };

    pushToDataLayer('view_content', eventData);
    logInternal('VIEW_CONTENT', eventData);

    // Direct Pixel Fallbacks
    if (typeof window !== 'undefined') {
      if (window.fbq) {
        window.fbq('track', 'ViewContent', {
          content_ids: [product.id],
          content_name: product.name,
          content_type: 'product',
          value: price,
          currency: product.currency || 'EGP',
        });
      }
      if (window.ttq) {
        window.ttq.track('ViewContent', {
          contents: [{
            content_id: product.id,
            content_name: product.name,
            content_type: 'product',
          }],
          value: price,
          currency: product.currency || 'EGP',
        });
      }
    }
  },

  initiateCheckout: async (product: ProductLike, userData?: { email?: string; phone?: string }): Promise<void> => {
    const price = product.price || 0;

    // Prepare hashed user data for GTM/TikTok
    const hashedEmail = userData?.email ? await hashString(userData.email) : '';
    const hashedPhone = userData?.phone ? await hashString(userData.phone) : '';

    const eventData: DataLayerEvent = {
      user_data: {
        sha256_email_address: hashedEmail || undefined,
        sha256_phone_number: hashedPhone || undefined,
      },
      ecommerce: {
        value: price,
        currency: product.currency || 'EGP',
        items: [{
          item_id: product.id,
          item_name: product.name,
          price: price,
          currency: product.currency || 'EGP',
          quantity: 1,
        }],
      },
      tt_content_type: 'product',
    };

    pushToDataLayer('begin_checkout', eventData);
    logInternal('INITIATE_CHECKOUT', { ...eventData, ...userData });

    // Direct Pixel Fallbacks
    if (typeof window !== 'undefined') {
      if (window.fbq) {
        window.fbq('track', 'InitiateCheckout', {
          content_ids: [product.id],
          content_name: product.name,
          content_type: 'product',
          value: price,
          currency: product.currency || 'EGP',
        }, userData ? {
          em: userData.email,
          ph: userData.phone
        } : undefined);
      }
      if (window.ttq) {
        if (userData?.email || userData?.phone) {
          window.ttq.identify({
            email: userData.email,
            phone_number: userData.phone,
          });
        }
        window.ttq.track('InitiateCheckout', {
          contents: [{
            content_id: product.id,
            content_name: product.name,
            content_type: 'product',
          }],
          value: price,
          currency: product.currency || 'EGP',
        });
      }
    }
  },

  addPaymentInfo: async (method: string, product?: ProductLike, userData?: { email?: string; phone?: string }): Promise<void> => {
    const price = product?.price || 0;

    // Prepare hashed user data
    const hashedEmail = userData?.email ? await hashString(userData.email) : '';
    const hashedPhone = userData?.phone ? await hashString(userData.phone) : '';

    const eventData: DataLayerEvent = {
      payment_type: method,
      user_data: {
        sha256_email_address: hashedEmail || undefined,
        sha256_phone_number: hashedPhone || undefined,
      },
      ecommerce: {
        value: price,
        currency: product?.currency || 'EGP',
        items: product?.id ? [{
          item_id: product.id,
          item_name: product.name,
          price: price,
          currency: product.currency || 'EGP',
          quantity: 1,
        }] : [],
      },
      tt_content_type: 'product',
    };

    pushToDataLayer('add_payment_info', eventData);
    logInternal('ADD_PAYMENT_INFO', { ...eventData, ...userData });

    // Direct Pixel Fallbacks
    if (typeof window !== 'undefined') {
      if (window.fbq) {
        window.fbq('track', 'AddPaymentInfo', {
          content_ids: product?.id ? [product.id] : undefined,
          content_type: 'product',
          value: price,
          currency: product?.currency || 'EGP',
        }, userData ? {
          em: userData.email,
          ph: userData.phone
        } : undefined);
      }
      if (window.ttq) {
        if (userData?.email || userData?.phone) {
          window.ttq.identify({
            email: userData.email,
            phone_number: userData.phone,
          });
        }
        window.ttq.track('AddPaymentInfo', {
          contents: product?.id ? [{
            content_id: product.id,
            content_name: product.name,
            content_type: 'product',
          }] : undefined,
          value: price,
          currency: product?.currency || 'EGP',
        });
      }
    }
  },

  placeOrder: async (order: PurchaseData): Promise<void> => {
    const price = order.value;

    // Prepare hashed user data
    const hashedEmail = order.email ? await hashString(order.email) : '';
    const hashedPhone = order.phone ? await hashString(order.phone) : '';

    const eventData: DataLayerEvent = {
      user_data: {
        sha256_email_address: hashedEmail || undefined,
        sha256_phone_number: hashedPhone || undefined,
      },
      ecommerce: {
        transaction_id: order.orderId,
        value: price,
        currency: order.currency || 'EGP',
        items: [{
          item_id: order.productId,
          item_name: order.productName,
          price: price,
          quantity: 1,
        }],
      },
      tt_external_id: order.orderId,
      tt_content_type: 'product',
    };

    pushToDataLayer('place_order', eventData);
    logInternal('PLACE_ORDER', eventData);

    // Direct Pixel Fallbacks
    if (typeof window !== 'undefined') {
      // TikTok "PlaceAnOrder" is a standard event
      if (window.ttq) {
        if (order.email || order.phone || order.orderId) {
          window.ttq.identify({
            email: order.email,
            phone_number: order.phone,
            external_id: order.orderId,
          });
        }
        window.ttq.track('PlaceAnOrder', {
          contents: [{
            content_id: order.productId,
            content_name: order.productName,
            content_type: 'product',
            quantity: 1,
            price: price,
          }],
          value: price,
          currency: order.currency || 'EGP',
        });
      }
      // Meta doesn't have "PlaceOrder", usually mapped to "InitiateCheckout" or custom
      if (window.fbq) {
        window.fbq('trackCustom', 'PlaceOrder', {
          content_ids: [order.productId],
          content_name: order.productName,
          content_type: 'product',
          value: price,
          currency: order.currency || 'EGP',
          order_id: order.orderId,
        }, {
          em: order.email,
          ph: order.phone,
          external_id: order.orderId
        });
      }
    }
  },

  purchase: async (order: PurchaseData): Promise<void> => {
    const price = order.value;

    // Prepare hashed user data
    const hashedEmail = order.email ? await hashString(order.email) : '';
    const hashedPhone = order.phone ? await hashString(order.phone) : '';

    const eventData: DataLayerEvent = {
      user_data: {
        sha256_email_address: hashedEmail || undefined,
        sha256_phone_number: hashedPhone || undefined,
      },
      ecommerce: {
        transaction_id: order.orderId,
        value: price,
        currency: order.currency || 'EGP',
        items: [{
          item_id: order.productId,
          item_name: order.productName,
          price: price,
          quantity: 1,
        }],
      },
      tt_external_id: order.orderId,
      tt_content_type: 'product',
    };

    // Reset ecommerce first as per GTM best practice
    getDataLayer().push({ ecommerce: null });
    pushToDataLayer('purchase', eventData);
    logInternal('PURCHASE', eventData);

    // Direct Pixel Fallbacks
    if (typeof window !== 'undefined') {
      if (window.fbq) {
        window.fbq('track', 'Purchase', {
          content_ids: [order.productId],
          content_name: order.productName,
          content_type: 'product',
          value: price,
          currency: order.currency || 'EGP',
          transaction_id: order.orderId,
        }, {
          em: order.email,
          ph: order.phone,
          external_id: order.orderId
        });
      }
      if (window.ttq) {
        debugLog('TikTok', { event: 'Purchase', order });
        if (order.email || order.phone || order.orderId) {
          window.ttq.identify({
            email: order.email,
            phone_number: order.phone,
            external_id: order.orderId,
          });
        }
        const ttqParams = {
          content_id: order.productId,
          content_name: order.productName,
          content_type: 'product',
          quantity: 1,
          description: `شراء ${order.productName}`,
          value: price,
          currency: order.currency || 'EGP',
          contents: [{
            content_id: order.productId,
            content_name: order.productName,
            content_type: 'product',
            quantity: 1,
            price: price,
          }],
        };

        // Fire 'Purchase' event with all recommended parameters
        window.ttq.track('Purchase', ttqParams);
      }
    }
  },

  track: (eventName: string, data: DataLayerEvent = {}): void => {
    pushToDataLayer(eventName, data);
    logInternal(eventName.toUpperCase().replace(/-/g, '_'), data);

    if (typeof window !== 'undefined' && window.mixpanel) {
      window.mixpanel.track(eventName, data);
    }
  },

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

  formStart: (data: FormEventData): void => {
    const eventData: DataLayerEvent = {
      form_id: data.formId,
      form_name: data.formName,
      field_name: data.field,
    };

    pushToDataLayer('form_start', eventData);
    logInternal('FORM_START', eventData);
  },

  formSubmit: (data: FormEventData): void => {
    const eventData: DataLayerEvent = {
      form_id: data.formId,
      form_name: data.formName,
      success: data.success,
    };

    pushToDataLayer('form_submit', eventData);

    if (data.success) {
      pushToDataLayer('generate_lead', {
        form_id: data.formId,
        form_name: data.formName,
      });

      if (typeof window !== 'undefined') {
        if (window.fbq) window.fbq('track', 'Lead');
        if (window.ttq) window.ttq.track('SubmitForm');
      }
    }

    logInternal('FORM_SUBMIT', eventData);
  },

  formError: (data: FormEventData): void => {
    const eventData: DataLayerEvent = {
      form_id: data.formId,
      form_name: data.formName,
      errors: data.errors,
    };

    pushToDataLayer('form_error', eventData);
    logInternal('FORM_ERROR', eventData);
  },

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

  scrollDepth: (percent: number): void => {
    const eventData: DataLayerEvent = {
      scroll_percent: percent,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '',
      page_title: typeof document !== 'undefined' ? document.title : '',
    };

    pushToDataLayer('scroll_depth', eventData);
    logInternal('SCROLL_DEPTH', eventData);
  },

  viewItemList: (products: ProductLike[], listName: string, listId?: string): void => {
    const eventData: DataLayerEvent = {
      item_list_id: listId || listName.toLowerCase().replace(/\s+/g, '_'),
      item_list_name: listName,
      items: products.map((product, index) => ({
        item_id: product.id,
        item_name: product.name,
        index,
        price: product.price || 0,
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
          price: product.price || 0,
          currency: product.currency || 'EGP',
          item_category: product.category,
        })),
      },
    };

    pushToDataLayer('view_item_list', eventData);
    logInternal('VIEW_ITEM_LIST', { list_name: listName, item_count: products.length });
  },

  selectItem: (product: ProductLike, listName: string, position: number): void => {
    const price = product.price || 0;
    const eventData: DataLayerEvent = {
      item_list_name: listName,
      items: [{
        item_id: product.id,
        item_name: product.name,
        index: position,
        price: price,
        currency: product.currency || 'EGP',
        item_category: product.category,
      }],
      ecommerce: {
        item_list_name: listName,
        items: [{
          item_id: product.id,
          item_name: product.name,
          index: position,
          price: price,
          currency: product.currency || 'EGP',
          item_category: product.category,
        }],
      },
    };

    pushToDataLayer('select_item', eventData);
    logInternal('SELECT_ITEM', eventData);
  },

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

// Setup global error handler
if (typeof window !== 'undefined') {
  window.onerror = (message, source, lineno, colno, error) => {
    analytics.error({
      errorMessage: String(message),
      errorStack: error?.stack,
      errorType: 'uncaught_error',
      url: source || undefined,
      lineNo: lineno || undefined,
      columnNo: colno || undefined,
    });
    return false;
  };

  window.addEventListener('unhandledrejection', (event) => {
    analytics.error({
      errorMessage: event.reason?.message || String(event.reason),
      errorStack: event.reason?.stack,
      errorType: 'unhandled_promise_rejection',
    });
  });
}

export default analytics;
