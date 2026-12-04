// src/components/mentoria/Hero.jsx

"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import MentoringCTA from './MentoringCTA';

import {
  PlayCircle,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  CalendarDays,
  MessageCircle,
  Clock,
  X,
} from 'lucide-react';

// ======================================================
// CONFIGURAÇÕES
// ======================================================

const VIDEO_ID = 'VY128RgvSzY';

// Habilitado para validação local.
const VIDEO_APROVADO = true;

const beneficios = [
  {
    icon: BookOpen,
    valor: '13',
    descricao: 'Módulos de formação',
  },
  {
    icon: CalendarDays,
    valor: '365 dias',
    descricao: 'Acesso à plataforma',
  },
  {
    icon: MessageCircle,
    valor: '12 meses',
    descricao: 'Mentoria individual',
  },
  {
    icon: Clock,
    valor: '3 dias úteis',
    descricao: 'Prazo máximo de resposta',
  },
];

// ======================================================
// COMPONENTE HERO
// ======================================================

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dialogRef = useRef(null);

  // Bloqueia a rolagem enquanto o vídeo estiver aberto.
  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  const abrirVideo = () => {
    if (!VIDEO_APROVADO || !dialogRef.current) return;

    dialogRef.current.showModal();
    setIsModalOpen(true);
  };

  const fecharVideo = () => {
    dialogRef.current?.close();
    setIsModalOpen(false);
  };

  const scrollToSection = (event, id) => {
    const element = document.getElementById(id);

    if (!element) return;

    event.preventDefault();

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    element.scrollIntoView({
      behavior: reducedMotion ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden border-b
          border-[#B18C3E]/25 bg-[#090909] text-[#F2F2F2]"
      >

        {/* ============================================= */}
        {/* FUNDO INSTITUCIONAL                           */}
        {/* ============================================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10
            bg-[radial-gradient(ellipse_at_top_right,#292318_0%,#171717_40%,#090909_80%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-48
            -z-10 h-150 w-150 rounded-full
            bg-[#B18C3E]/10 blur-[150px]"
        />

        {/* Linha dourada superior */}

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px
            bg-linear-to-r from-transparent
            via-[#E7C66A]/60 to-transparent"
        />

        {/* ============================================= */}
        {/* CONTAINER PRINCIPAL                           */}
        {/* ============================================= */}

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">

          {/* =========================================== */}
          {/* TÍTULO CENTRALIZADO                         */}
          {/* =========================================== */}

          <div className="mb-8 text-center lg:mb-10">

            {/* Identificação institucional */}

            <div className="mb-3 inline-flex items-center gap-3">

              <span className="h-px w-6 bg-[#B18C3E] sm:w-10" />

              <span className="text-[10px] font-semibold uppercase
                tracking-[0.22em] text-[#E7C66A] sm:text-xs"
              >
                Mentoria Garimpo Urbano
              </span>

              <span className="h-px w-6 bg-[#B18C3E] sm:w-10" />

            </div>

            {/* Título em largura total */}

            <h1
              id="hero-title"
              className="font-serif
                text-[clamp(1.85rem,3.2vw,3.25rem)]
                font-medium leading-[1.15] tracking-tight
                text-[#F2F2F2] lg:whitespace-nowrap"
            >
              Aprenda recuperação e refino de{' '}

              <span className="bg-linear-to-r from-[#B18C3E]
                via-[#F4DEA0] to-[#D4AF37]
                bg-clip-text text-transparent"
              >
                metais preciosos.
              </span>

            </h1>

            {/* Metais contemplados */}

            <p className="mt-3 text-sm font-medium
              tracking-wide text-[#E7C66A] sm:text-base"
            >
              Ouro · Prata · Paládio · Platina · Ródio
            </p>

            <div className="mx-auto mt-5 h-px w-24
              bg-linear-to-r from-transparent
              via-[#B18C3E] to-transparent"
            />

          </div>

          {/* =========================================== */}
          {/* CONTEÚDO EM DUAS COLUNAS                    */}
          {/* =========================================== */}

          <div className="grid grid-cols-1 items-center
            gap-8 lg:grid-cols-2 lg:gap-14"
          >

            {/* ========================================= */}
            {/* COLUNA ESQUERDA                           */}
            {/* ========================================= */}

            <div className="text-center lg:text-left">

              {/* Diferencial pedagógico */}

              <h2 className="font-serif text-2xl leading-tight
                tracking-tight text-[#F2F2F2] xl:text-3xl"
              >
                Aprenda o{' '}
                <span className="text-[#E7C66A]">porquê,</span>
                {' '}não apenas o como.
              </h2>

              <div className="mx-auto my-4 h-px w-14
                bg-[#B18C3E] lg:mx-0"
              />

              {/* Proposta de valor */}

              <p className="mx-auto max-w-xl text-base
                leading-relaxed text-[#C5C5C5]
                lg:mx-0 lg:text-lg"
              >
                Uma formação que integra conhecimento técnico,
                desenvolvimento empreendedor e acompanhamento
                individual com o{' '}

                <strong className="font-semibold text-[#F2F2F2]">
                  Professor Goulart.
                </strong>
              </p>

              <p className="mx-auto mt-3 max-w-xl text-sm
                leading-relaxed text-[#AFAFAF] lg:mx-0"
              >
                Conheça as oportunidades do Garimpo Urbano,
                compreenda os processos metalúrgicos e
                desenvolva sua autonomia com conhecimento
                e responsabilidade.
              </p>

              {/* ======================================= */}
              {/* BOTÕES CTA                              */}
              {/* ======================================= */}

              <div className="mt-7 flex w-full flex-col
                items-stretch gap-3
                sm:flex-row sm:flex-wrap sm:items-center
                justify-center lg:justify-start"
              >

                <MentoringCTA
                  label="CONHECER A MENTORIA"
                  href="#oferta"
                  source="hero"
                  variant="primary"
                />

                <MentoringCTA
                  label="Depoimentos dos alunos"
                  href="#depoimentos"
                  source="hero_depoimentos"
                  variant="secondary"
                />

              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#AFAFAF]">
                Formação online · Sem exigência de experiência
                prévia para iniciar os estudos
              </p>

            </div>

            {/* ========================================= */}
            {/* COLUNA DIREITA: VÍDEO                     */}
            {/* ========================================= */}

            <div className="relative mx-auto w-full max-w-[520px]">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3
                  -z-10 rounded-3xl bg-[#B18C3E]/10 blur-3xl"
              />

              {/* Moldura institucional */}

              <div className="overflow-hidden rounded-2xl border
                border-[#B18C3E]/40 bg-[#171717] p-2
                shadow-2xl shadow-black/50"
              >

                <div className="relative aspect-video
                  overflow-hidden rounded-xl bg-[#090909]"
                >

                  {/* Miniatura do vídeo */}

                  <Image
                    src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                    alt="Professor Goulart apresentando a Mentoria Garimpo Urbano"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 520px"
                    className="object-cover"
                  />

                  {/* Gradiente da fotografia */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0
                      bg-linear-to-t from-black/40
                      via-transparent to-transparent"
                  />

                  {/* Botão de reprodução */}

                  {VIDEO_APROVADO && (
                    <button
                      type="button"
                      onClick={abrirVideo}
                      aria-label="Assistir à apresentação da mentoria"
                      className="group absolute inset-0 z-10
                        flex items-center justify-center
                        bg-black/15 transition hover:bg-black/30
                        focus-visible:outline-2
                        focus-visible:outline-inset
                        focus-visible:outline-[#E7C66A]"
                    >

                      <span className="flex h-16 w-16
                        items-center justify-center rounded-full
                        border border-[#E7C66A] bg-black/80
                        shadow-[0_0_30px_rgba(177,140,62,0.3)]
                        transition-transform group-hover:scale-110
                        motion-reduce:transform-none
                        md:h-18 md:w-18"
                      >

                        <PlayCircle
                          className="h-10 w-10 text-[#E7C66A]"
                          aria-hidden="true"
                        />

                      </span>

                      <span className="absolute inset-x-0 bottom-5
                        text-center text-xs font-semibold
                        text-white drop-shadow-md sm:text-sm"
                      >
                        Assista à apresentação da mentoria
                      </span>

                    </button>
                  )}

                  {/* Detalhes dourados */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute
                      left-3 top-3 h-7 w-7 border-l-2
                      border-t-2 border-[#E7C66A]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute
                      bottom-3 right-3 h-7 w-7 border-b-2
                      border-r-2 border-[#E7C66A]"
                  />

                </div>

                {/* Identificação do professor */}

                <div className="flex items-center gap-3 px-3 py-3
                  sm:px-4 sm:py-4"
                >

                  <div className="h-9 w-0.5 shrink-0
                    bg-linear-to-b from-[#F4DEA0] to-[#B18C3E]"
                  />

                  <div>

                    <h2 className="font-serif text-lg
                      text-[#E7C66A] sm:text-xl"
                    >
                      Professor José Goulart Filho
                    </h2>

                    <p className="mt-1 text-xs text-[#AFAFAF]">
                      Mentor e responsável pelo conteúdo educacional
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* =========================================== */}
          {/* INDICADORES COMPACTOS                       */}
          {/* =========================================== */}

          <div className="mt-8 grid grid-cols-2 gap-3
            lg:mt-10 lg:grid-cols-4"
          >

            {beneficios.map((beneficio) => {
              const Icon = beneficio.icon;

              return (
                <div
                  key={beneficio.descricao}
                  className="rounded-xl border border-[#B18C3E]/20
                    bg-linear-to-br from-[#202020] to-[#111111]
                    px-3 py-4 transition-colors
                    hover:border-[#B18C3E]/60
                    sm:px-4"
                >

                  <div className="flex flex-col items-center gap-2
                    text-center xl:flex-row xl:gap-4 xl:text-left"
                  >

                    {/* Ícone */}

                    <div className="flex h-10 w-10 shrink-0
                      items-center justify-center rounded-lg
                      border border-[#B18C3E]/20
                      bg-[#B18C3E]/10"
                    >

                      <Icon
                        className="h-5 w-5 text-[#E7C66A]"
                        aria-hidden="true"
                      />

                    </div>

                    {/* Informações */}

                    <div>

                      <p className="font-serif text-xl
                        leading-tight text-[#E7C66A] sm:text-2xl"
                      >
                        {beneficio.valor}
                      </p>

                      <p className="mt-1 text-[11px]
                        leading-relaxed text-[#C5C5C5] sm:text-xs"
                      >
                        {beneficio.descricao}
                      </p>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* =========================================== */}
          {/* GARANTIA E PLATAFORMA                       */}
          {/* =========================================== */}

          <div className="mt-5 flex flex-wrap items-center
            justify-center gap-2 text-center text-xs text-[#AFAFAF]"
          >

            <ShieldCheck
              className="h-4 w-4 text-[#B18C3E]"
              aria-hidden="true"
            />

            <span>Compra processada pela Hotmart</span>

            <span aria-hidden="true">·</span>

            <span>Garantia de 7 dias</span>

          </div>

          <p className="mx-auto mt-3 max-w-3xl text-center
            text-xs leading-relaxed text-[#AFAFAF]"
          >
            A execução de processos metalúrgicos exige preparação,
            infraestrutura adequada e observância das normas
            ambientais e de segurança aplicáveis.
          </p>

        </div>

        {/* Linha dourada inferior */}

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px
            bg-linear-to-r from-transparent
            via-[#B18C3E]/60 to-transparent"
        />

      </section>

      {/* ================================================ */}
      {/* MODAL NATIVO DO VÍDEO                            */}
      {/* ================================================ */}

      {VIDEO_APROVADO && (
        <dialog
          ref={dialogRef}
          aria-label="Apresentação da Mentoria Garimpo Urbano"
          onClose={() => setIsModalOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              fecharVideo();
            }
          }}
          className="fixed inset-0 m-auto
            w-[calc(100%_-_2rem)] max-w-5xl max-h-[90dvh]
            overflow-auto rounded-2xl border border-[#B18C3E]/50
            bg-[#090909] p-2 text-white shadow-2xl
            backdrop:bg-black/95"
        >

          <div className="relative">

            <div className="mb-2 flex justify-end">

              <button
                type="button"
                onClick={fecharVideo}
                aria-label="Fechar vídeo"
                className="rounded-lg border border-[#B18C3E]/40
                  bg-[#171717] p-2 text-[#E7C66A]
                  transition hover:bg-[#292929]
                  focus-visible:outline-2
                  focus-visible:outline-[#E7C66A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

            </div>

            <div className="aspect-video overflow-hidden rounded-xl">

              {isModalOpen && (
                <iframe
                  className="h-full w-full border-0"
                  src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1&controls=0&iv_load_policy=3&hl=pt-BR`}
                  title="Apresentação da Mentoria Garimpo Urbano"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write;
                    encrypted-media; gyroscope; picture-in-picture;
                    web-share"
                  allowFullScreen
                />
              )}

            </div>

          </div>

        </dialog>
      )}

    </>
  );
};

export default Hero;
