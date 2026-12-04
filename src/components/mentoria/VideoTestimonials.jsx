// src/components/mentoria/VideoTestimonials.jsx

"use client";

import { useState } from 'react';
import Image from 'next/image';
import MentoringCTA from './MentoringCTA';

import {
  PlayCircle,
  MessagesSquare,
  ArrowRight,
  ShieldCheck,
  X,
} from 'lucide-react';

// ======================================================
// CONFIGURAÇÃO DO VÍDEO
// ======================================================

const VIDEO_ID = 'TZyBu67Ep2A';

const VIDEO_THUMBNAIL =
  `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`;

const VIDEO_URL =
  `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1&controls=0&iv_load_policy=3&hl=pt-BR`;

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const VideoTestimonials = () => {

  const [loadVideo, setLoadVideo] = useState(false);

  return (
    <section
      id="depoimentos"
      aria-labelledby="video-testimonials-title"
      className="relative isolate overflow-hidden
        border-b border-[#B18C3E]/20
        bg-[#090909] text-[#F2F2F2]"
    >

      {/* =============================================== */}
      {/* FUNDO INSTITUCIONAL                             */}
      {/* =============================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
          -z-10
          bg-[radial-gradient(ellipse_at_center,#292318_0%,#171717_40%,#090909_80%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 py-14
        sm:px-8 md:py-20"
      >

        {/* ============================================= */}
        {/* 01. CABEÇALHO DA SEÇÃO                        */}
        {/* ============================================= */}

        <div className="mx-auto mb-10 max-w-5xl
          text-center md:mb-12"
        >

          {/* Ícone institucional */}

          <div className="mx-auto mb-6 flex h-14 w-14
            items-center justify-center rounded-xl
            border border-[#B18C3E]/25
            bg-[#B18C3E]/10"
          >

            <MessagesSquare
              className="h-7 w-7 text-[#E7C66A]"
              aria-hidden="true"
            />

          </div>

          {/* Identificação da seção */}

          <div className="mb-4 inline-flex
            items-center gap-3"
          >

            <span className="h-px w-6
              bg-[#B18C3E] sm:w-12"
            />

            <span className="text-[10px] font-semibold
              uppercase tracking-[0.18em]
              text-[#E7C66A] sm:text-xs"
            >
              Experiências reais de aprendizagem
            </span>

            <span className="h-px w-6
              bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="video-testimonials-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Diferentes histórias.{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text
              text-transparent"
            >
              Conhecimento em comum.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Conheça as experiências de alunos que
            compartilharam suas trajetórias de
            aprendizagem no Garimpo Urbano.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. APRESENTAÇÃO DO VÍDEO                     */}
        {/* ============================================= */}

        <div className="relative mx-auto w-full
          max-w-4xl"
        >

          {/* Iluminação dourada de fundo */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -inset-6 -z-10 rounded-3xl
              bg-[#B18C3E]/10 blur-3xl"
          />

          <figure className="relative overflow-hidden
            rounded-2xl border border-[#B18C3E]/40
            bg-[#171717] p-2
            shadow-2xl shadow-black/50"
          >

            {/* Reflexo metálico superior */}

            <div
              aria-hidden="true"
              className="absolute inset-x-12 top-0 h-px
                bg-linear-to-r from-transparent
                via-[#E7C66A]/60 to-transparent"
            />

            {/* ========================================= */}
            {/* PLAYER DE VÍDEO                          */}
            {/* ========================================= */}

            <div className="relative aspect-video
              w-full overflow-hidden rounded-xl
              bg-black"
            >

              {loadVideo ? (

                /* Player carregado somente após o clique */

                <iframe
                  className="absolute inset-0
                    h-full w-full border-0"
                  src={VIDEO_URL}
                  title="Depoimentos de alunos do Garimpo Urbano"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />

              ) : (

                /* Miniatura personalizada do player */

                <button
                  type="button"
                  onClick={() => setLoadVideo(true)}
                  aria-label="Reproduzir depoimentos dos alunos"
                  className="group absolute inset-0
                    block h-full w-full cursor-pointer
                    overflow-hidden rounded-xl
                    focus-visible:outline-2
                    focus-visible:outline-offset-[-4px]
                    focus-visible:outline-[#E7C66A]"
                >

                  {/* Miniatura original */}

                  <Image
                    src={VIDEO_THUMBNAIL}
                    alt="Apresentação dos depoimentos dos alunos"
                    fill
                    sizes="(max-width: 767px) 90vw,
                      (max-width: 1023px) 85vw,
                      896px"
                    className="object-contain
                      transition-transform duration-700
                      group-hover:scale-105
                      motion-reduce:transition-none
                      motion-reduce:transform-none"
                    loading="lazy"
                  />

                  {/* Sobreposição escura */}

                  <div className="absolute inset-0
                    bg-black/30 transition-colors
                    duration-300
                    group-hover:bg-black/15"
                  />

                  {/* Gradiente inferior */}

                  <div className="absolute inset-0
                    bg-linear-to-t from-black/80
                    via-transparent to-black/10"
                  />

                  {/* Detalhes dourados dos cantos */}

                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-4
                      h-7 w-7 border-l-2 border-t-2
                      border-[#E7C66A]/80
                      md:h-9 md:w-9"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 right-4
                      h-7 w-7 border-b-2 border-r-2
                      border-[#E7C66A]/80
                      md:h-9 md:w-9"
                  />

                  {/* Botão central de reprodução */}

                  <div className="absolute inset-0
                    flex items-center justify-center"
                  >

                    <div className="flex h-16 w-16
                      items-center justify-center
                      rounded-full border
                      border-[#E7C66A]
                      bg-[#090909]/85
                      shadow-[0_0_30px_rgba(177,140,62,0.20)]
                      backdrop-blur-sm
                      transition-transform duration-300
                      group-hover:scale-110
                      motion-reduce:transition-none
                      motion-reduce:transform-none
                      md:h-24 md:w-24"
                    >

                      <PlayCircle
                        className="h-8 w-8
                          text-[#E7C66A]
                          md:h-12 md:w-12"
                        aria-hidden="true"
                      />

                    </div>

                  </div>

                  {/* Identificação inferior do vídeo */}

                  <div className="absolute inset-x-4
                    bottom-4 text-center md:bottom-7"
                  >

                    <p className="text-xs font-semibold
                      text-white md:text-base"
                    >
                      Assista aos depoimentos dos alunos
                    </p>

                    <p className="mt-1 hidden text-xs
                      text-white/70 sm:block"
                    >
                      Experiências compartilhadas
                    </p>

                  </div>

                </button>

              )}

            </div>

            {/* ========================================= */}
            {/* IDENTIFICAÇÃO DO VÍDEO                    */}
            {/* ========================================= */}

            <figcaption className="flex flex-wrap
              items-center justify-between gap-4
              px-4 py-5 md:px-5"
            >

              <div className="flex min-w-0
                items-center gap-3"
              >

                <div className="h-11 w-0.5 shrink-0
                  bg-linear-to-b from-[#F4DEA0]
                  to-[#B18C3E]"
                />

                <div>

                  <h3 className="font-serif text-lg
                    leading-tight text-[#E7C66A]
                    md:text-2xl"
                  >
                    Vozes da comunidade Garimpo Urbano
                  </h3>

                  <p className="mt-1 text-xs
                    leading-relaxed text-[#AFAFAF]"
                  >
                    Relatos e experiências compartilhadas
                    pelos alunos
                  </p>

                </div>

              </div>

              {/* Controle para encerrar a reprodução */}

              {loadVideo && (

                <button
                  type="button"
                  onClick={() => setLoadVideo(false)}
                  className="inline-flex min-h-10
                    items-center gap-2 rounded-lg
                    border border-[#B18C3E]/30
                    bg-[#111111] px-3 py-2
                    text-xs text-[#E7C66A]
                    transition-colors
                    hover:border-[#E7C66A]
                    hover:bg-[#252117]
                    focus-visible:outline-2
                    focus-visible:outline-[#E7C66A]"
                >

                  <X
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Fechar vídeo

                </button>

              )}

            </figcaption>

          </figure>

        </div>

        {/* ============================================= */}
        {/* 03. TRANSIÇÃO PARA A OFERTA                   */}
        {/* ============================================= */}

        <div className="mx-auto mt-10 max-w-4xl
          text-center md:mt-12"
        >

          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-px w-20
              bg-linear-to-r from-transparent
              via-[#B18C3E]/60 to-transparent"
          />

          <h3 className="font-serif text-2xl
            leading-tight sm:text-3xl"
          >
            Sua próxima etapa começa com{' '}

            <span className="text-[#E7C66A]">
              conhecimento.
            </span>

          </h3>

          <p className="mx-auto mt-4 max-w-2xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Cada aluno possui sua própria trajetória.
            Conheça as condições de participação
            na Mentoria Garimpo Urbano e descubra
            como iniciar seus estudos.
          </p>

          {/* CTA de depoimentos em vídeo */}

          <div className="mt-8 flex justify-center">
            <MentoringCTA
              label="QUERO INICIAR MINHA JORNADA"
              href="#oferta"
              source="video_testimonials"
              variant="primary"
            />
          </div>

        </div>

        {/* ============================================= */}
        {/* 04. CONTEXTUALIZAÇÃO DOS DEPOIMENTOS           */}
        {/* ============================================= */}

        <div className="mx-auto mt-8 flex max-w-5xl
          items-start gap-3 rounded-lg
          border border-[#B18C3E]/15
          bg-[#171717]/60 px-4 py-4"
        >

          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0
              text-[#B18C3E]"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed
            text-[#AFAFAF] sm:text-sm"
          >
            Os depoimentos representam experiências
            individuais de alunos. Os resultados podem
            variar conforme a dedicação, a preparação
            técnica, os materiais e as condições de
            atuação, não constituindo garantia de
            desempenho ou resultados financeiros.
          </p>

        </div>

      </div>

      {/* Linha dourada inferior */}

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/40 to-transparent"
      />

    </section>
  );
};

export default VideoTestimonials;
