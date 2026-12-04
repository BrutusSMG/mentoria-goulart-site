// src/app/(vendas)/mentoria/page.jsx

import { prisma } from '@/lib/prisma';

// ======================================================
// RASTREAMENTO
// ======================================================

import TrackViewContent from '@/components/mentoria/TrackViewContent';

// ======================================================
// COMPONENTES DA PÁGINA
// ======================================================

import Hero from '@/components/mentoria/Hero';
import Promessa from '@/components/mentoria/Promessa';
import Opportunity from '@/components/mentoria/Opportunity';
import Testimonials from '@/components/mentoria/Testimonials';
import Author from '@/components/mentoria/Author';
import Audience from '@/components/mentoria/Audience';
import Methodology from '@/components/mentoria/Methodology';
import Learning from '@/components/mentoria/Learning';
import Bonus from '@/components/mentoria/Bonus';
import Certificates from '@/components/mentoria/Certificates';
import Mentoring from '@/components/mentoria/Mentoring';
import Offer from '@/components/mentoria/Offer';
import VideoTestimonials from '@/components/mentoria/VideoTestimonials';
import Faq from '@/components/mentoria/Faq';

// ======================================================
// COMPONENTES TEMPORARIAMENTE DESATIVADOS
// ======================================================

// Urgency.jsx
// Guarantee.jsx
// ExitIntentHandler.jsx

// ======================================================
// SEO E METADADOS DA MENTORIA
// ======================================================

const SEO_TITLE =
  'Mentoria Garimpo Urbano | Recuperação e Refino de Metais Preciosos';

const SEO_DESCRIPTION =
  'Aprenda recuperação e refino de metais preciosos com 13 módulos de formação técnica e empreendedora e 12 meses de mentoria individual com o Professor Goulart.';

export const metadata = {

  title: {
    absolute: SEO_TITLE,
  },

  description: SEO_DESCRIPTION,

  keywords: [
    'mentoria garimpo urbano',
    'curso garimpo urbano',
    'recuperação de metais preciosos',
    'refino de metais preciosos',
    'recuperação de ouro',
    'refino de ouro',
    'recuperação de prata',
    'recuperação de paládio',
    'recuperação de platina',
    'recuperação de ródio',
    'reciclagem de sucata eletrônica',
    'metalurgia',
    'professor Goulart',
    'José Goulart Filho',
  ],

  alternates: {
    canonical: '/mentoria',
  },

  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/mentoria',
    siteName: 'Garimpo Urbano',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,

    images: [
      {
        url: '/og-image-new.jpg',
        width: 1200,
        height: 630,
        alt: 'Mentoria Garimpo Urbano - Formação em recuperação e refino de metais preciosos',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ['/og-image-new.jpg'],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

};

// ======================================================
// CONFIGURAÇÕES
// ======================================================

const PRODUCT_ID = 'prod_garimpo_mentoria';

// ======================================================
// PÁGINA DA MENTORIA GARIMPO URBANO
// ======================================================

export default async function MentoriaPage() {

  // Consulta dos dados comerciais da MGU

  const produto = await prisma.produto.findUnique({
    where: {
      id: PRODUCT_ID,
    },
    select: {
      preco: true,
      moeda: true,
    },
  });

  // Preparação dos dados para os Client Components

  const mentoria = {
    preco: produto?.preco?.toString() ?? null,
    moeda: produto?.moeda ?? 'BRL',
  };

  return (
    <>

      {/* Rastreamento de visualização do produto */}

      <TrackViewContent
        preco={mentoria.preco}
        moeda={mentoria.moeda}
      />

      {/* 01. Apresentação e proposta principal */}

      <Hero />
      <Promessa />

      {/* 02. Mercado e oportunidades */}

      <Opportunity />

      {/* 03. Confiança e autoridade */}

      <Testimonials />
      <Author />

      {/* 04. Identificação e metodologia */}

      <Audience />
      <Methodology />

      {/* 05. Estrutura educacional */}

      <Learning />
      <Bonus />
      <Certificates />

      {/* 06. Diferencial da mentoria */}

      <Mentoring />

      {/* 07. Oferta comercial */}

      <Offer
        preco={mentoria.preco}
        moeda={mentoria.moeda}
      />

      {/* 08. Reforço da confiança */}

      <VideoTestimonials />

      {/* 09. Esclarecimento e conversão final */}

      <Faq />

    </>
  );
}
