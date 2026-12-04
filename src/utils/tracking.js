// src/utils/tracking.js

// Helper central de rastreamento Garimpo Urbano.

// ======================================================
// EVENTOS PADRONIZADOS DA META
// ======================================================

export const trackEvent = (eventName, params = {}) => {
  if (
    typeof window === 'undefined' ||
    typeof window.fbq !== 'function'
  ) {
    return;
  }

  try {
    window.fbq('track', eventName, params);
  } catch (error) {
    console.warn('[Tracking]', eventName, error);
  }
};

// ======================================================
// EVENTOS PERSONALIZADOS DA META
// ======================================================

export const trackCustomEvent = (
  eventName,
  params = {},
) => {
  if (
    typeof window === 'undefined' ||
    typeof window.fbq !== 'function'
  ) {
    return;
  }

  try {
    window.fbq('trackCustom', eventName, params);
  } catch (error) {
    console.warn('[Tracking]', eventName, error);
  }
};

// ======================================================
// EVENTOS EXISTENTES DO FUNIL
// ======================================================

export const trackLead = (origem) =>
  trackEvent('Lead', {
    content_name: origem,
  });

export const trackContact = () =>
  trackEvent('Contact', {
    content_name: 'WhatsApp',
  });

export const trackViewContent = (
  nome,
  valor,
  moeda = 'BRL',
) =>
  trackEvent('ViewContent', {
    content_name: nome,
    content_category: 'pagina_vendas',
    value: valor,
    currency: moeda,
  });

export const trackInitiateCheckout = (
  oferta,
  valor,
  moeda = 'BRL',
) =>
  trackEvent('InitiateCheckout', {
    content_name: oferta,
    value: valor,
    currency: moeda,
  });

export const trackCompleteRegistration = () =>
  trackEvent('CompleteRegistration', {
    content_name: 'download_ebook',
  });

// ======================================================
// EVENTOS PERSONALIZADOS DA MENTORIA
// ======================================================

export const trackMentoringCTA = (
  source,
  destination = '#oferta',
) =>
  trackCustomEvent('MentoringCTAClick', {
    content_name: 'Mentoria Garimpo Urbano',
    cta_source: source,
    cta_destination: destination,
  });
