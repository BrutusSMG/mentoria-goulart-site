// src/components/mentoria/TrackViewContent.jsx

"use client";

import { useEffect, useRef } from 'react';

import {
  trackEvent,
  trackViewContent,
} from '@/utils/tracking';

const TrackViewContent = ({
  preco,
  moeda = 'BRL',
}) => {

  const eventSent = useRef(false);

  useEffect(() => {

    const sendViewContent = () => {

      // Evita duplicidade durante a mesma montagem.

      if (eventSent.current) {
        return;
      }

      // Aguarda a inicialização do Pixel.

      if (
        !window.__guMetaPixelReady ||
        typeof window.fbq !== 'function'
      ) {
        return;
      }

      const valor =
        preco === null ||
        preco === undefined ||
        String(preco).trim() === ''
          ? NaN
          : Number(preco);

      const precoValido =
        Number.isFinite(valor) && valor > 0;

      eventSent.current = true;

      if (precoValido) {

        trackViewContent(
          'Mentoria Garimpo Urbano',
          valor,
          moeda,
        );

      } else {

        // A página foi visualizada, mesmo que
        // o preço esteja indisponível.

        trackEvent('ViewContent', {
          content_name: 'Mentoria Garimpo Urbano',
          content_category: 'pagina_vendas',
        });

      }

    };

    // Caso o Pixel ainda esteja inicializando.

    window.addEventListener(
      'gu:pixel-ready',
      sendViewContent,
    );

    // Caso o Pixel já esteja disponível.

    sendViewContent();

    return () => {
      window.removeEventListener(
        'gu:pixel-ready',
        sendViewContent,
      );
    };

  }, [preco, moeda]);

  return null;
};

export default TrackViewContent;
