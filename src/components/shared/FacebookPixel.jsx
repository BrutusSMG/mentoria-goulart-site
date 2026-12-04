// src/components/shared/FacebookPixel.jsx

"use client";

import { captureUtms } from '@/utils/utm';
import { trackEvent } from '@/utils/tracking';
import Script from 'next/script';

import {
  usePathname,
  useSearchParams,
} from 'next/navigation';

import {
  useEffect,
  useRef,
} from 'react';

// ======================================================
// CONFIGURAÇÕES
// ======================================================

const FB_PIXEL_ID =
  process.env.NEXT_PUBLIC_FB_PIXEL_ID;

const PIXEL_ENABLED =
  process.env.NEXT_PUBLIC_FB_PIXEL_ENABLED === 'true'
  && /^\d+$/.test(FB_PIXEL_ID ?? '');

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const FacebookPixel = () => {

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const lastPageView = useRef(null);

  useEffect(() => {

    // Captura independente da disponibilidade do Pixel.

    captureUtms();

    if (!PIXEL_ENABLED) return;

    const handlePixelInitialized = () => {

      if (
        !window.__guMetaPixelInitialized ||
        typeof window.fbq !== 'function'
      ) {
        return;
      }

      const currentPage = window.location.pathname;

      // Evita PageViews consecutivos da mesma rota.

      if (lastPageView.current !== currentPage) {

        lastPageView.current = currentPage;

        trackEvent('PageView');

      }

      // Notifica os componentes dependentes
      // somente após a inicialização.

      if (!window.__guMetaPixelReady) {

        window.__guMetaPixelReady = true;

        window.dispatchEvent(
          new Event('gu:pixel-ready')
        );

      }

    };

    // Caso o script ainda não tenha sido executado.

    window.addEventListener(
      'gu:pixel-initialized',
      handlePixelInitialized,
    );

    // Caso o script já tenha sido executado.

    handlePixelInitialized();

    return () => {
      window.removeEventListener(
        'gu:pixel-initialized',
        handlePixelInitialized,
      );
    };

  }, [pathname, searchParams]);

  if (!PIXEL_ENABLED) return null;

  return (
    <Script
      id="fb-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}
          (window, document, 'script',
          'https://connect.facebook.net/en_US/fbevents.js');

          fbq('init', '${FB_PIXEL_ID}');

          window.__guMetaPixelInitialized = true;

          window.dispatchEvent(
            new Event('gu:pixel-initialized')
          );
        `,
      }}
    />
  );
};

export default FacebookPixel;
