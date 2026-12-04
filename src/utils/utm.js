// src/utils/utm.js

const UTM_KEY = 'gu_utm_params';

// Parâmetros tradicionais de campanhas

const UTM_FIELDS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

// Parâmetros específicos da Hotmart

const HOTMART_FIELDS = [
  'src',
  'sck',
];

// Parâmetros permitidos no armazenamento

const ATTRIBUTION_FIELDS = [
  ...UTM_FIELDS,
  ...HOTMART_FIELDS,
];

// ======================================================
// FUNÇÕES AUXILIARES
// ======================================================

const selectParams = (params, fields) => {
  const result = {};

  fields.forEach((field) => {
    const value = params[field];

    if (typeof value === 'string' && value.trim()) {
      result[field] = value.trim();
    }
  });

  return result;
};

const readAttribution = () => {
  if (typeof window === 'undefined') return {};

  try {
    const stored = sessionStorage.getItem(UTM_KEY);

    if (!stored) return {};

    const parsed = JSON.parse(stored);

    if (!parsed || typeof parsed !== 'object') {
      return {};
    }

    return selectParams(parsed, ATTRIBUTION_FIELDS);

  } catch {
    return {};
  }
};

// ======================================================
// CAPTURA DOS PARÂMETROS DE CAMPANHA
// ======================================================

export const captureUtms = () => {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(
    window.location.search
  );

  const found = {};

  ATTRIBUTION_FIELDS.forEach((field) => {
    const value = params.get(field);

    if (value && value.trim()) {
      found[field] = value.trim();
    }
  });

  // Mantém a última origem identificada na sessão.
  // URLs sem parâmetros não sobrescrevem a origem salva.

  if (Object.keys(found).length > 0) {
    try {
      sessionStorage.setItem(
        UTM_KEY,
        JSON.stringify(found)
      );
    } catch {
      // Falhas de armazenamento não interrompem a navegação.
    }
  }
};

// ======================================================
// UTMs PARA FORMULÁRIOS E INTEGRAÇÕES EXISTENTES
// ======================================================

export const getUtms = () => {
  return selectParams(
    readAttribution(),
    UTM_FIELDS
  );
};

// ======================================================
// PARÂMETROS PARA O CHECKOUT DA HOTMART
// ======================================================

export const getCheckoutParams = () => {
  return selectParams(
    readAttribution(),
    ATTRIBUTION_FIELDS
  );
};
