// src/components/mentoria/Testimonials.jsx

"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageSquareQuote,
  X,
} from 'lucide-react';

// ======================================================
// IMAGENS DOS DEPOIMENTOS
// ======================================================

const testimonialImages = Array.from(
  { length: 8 },
  (_, index) => {
    const number = String(index + 1).padStart(2, '0');

    return `depoimento-${number}.jpg`;
  }
);

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Testimonials = () => {

  // Configuração do carrossel Embla

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    slidesToScroll: 1,
  });

  // Estados do carrossel

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // Estado do modal

  const [activeImage, setActiveImage] = useState(null);

  const dialogRef = useRef(null);

  // ====================================================
  // CONTROLES DO CARROSSEL
  // ====================================================

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index) => {
    emblaApi?.scrollTo(index);
  }, [emblaApi]);

  // Atualiza os estados a partir da API do Embla.

  const updateCarousel = useCallback((api) => {
    setSelectedIndex(api.selectedScrollSnap());
    setScrollSnaps(api.scrollSnapList());
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  // ====================================================
  // SINCRONIZAÇÃO DO CARROSSEL
  // ====================================================

  useEffect(() => {

    if (!emblaApi) return;

    // Registra os eventos nativos do Embla.

    emblaApi.on('select', updateCarousel);
    emblaApi.on('reInit', updateCarousel);

    // Sincroniza o estado inicial após a renderização,
    // evitando setState síncrono dentro do useEffect.

    const frameId = requestAnimationFrame(() => {
      updateCarousel(emblaApi);
    });

    // Limpeza dos eventos e da atualização agendada.

    return () => {

      cancelAnimationFrame(frameId);

      emblaApi.off('select', updateCarousel);
      emblaApi.off('reInit', updateCarousel);

    };

  }, [emblaApi, updateCarousel]);

  // ====================================================
  // MODAL DE AMPLIAÇÃO
  // ====================================================

  const abrirDepoimento = (index) => {

    if (!dialogRef.current) return;

    setActiveImage(index);

    dialogRef.current.showModal();

  };

  const fecharDepoimento = () => {

    dialogRef.current?.close();

    setActiveImage(null);

  };

  // Bloqueia a rolagem enquanto o modal estiver aberto.

  useEffect(() => {

    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };

  }, [activeImage]);

  return (
    <>

      <section
        id="depoimentos-escritos"
        aria-labelledby="testimonials-title"
        className="relative isolate overflow-hidden
          border-b border-[#B18C3E]/20
          bg-[#090909] text-[#F2F2F2]"
      >

        {/* ============================================= */}
        {/* FUNDO INSTITUCIONAL                           */}
        {/* ============================================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
            -z-10 bg-[radial-gradient(ellipse_at_top_center,#201C15_0%,#111111_40%,#090909_80%)]"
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

          {/* =========================================== */}
          {/* CABEÇALHO                                   */}
          {/* =========================================== */}

          <div className="mx-auto mb-10 max-w-5xl text-center">

            {/* Ícone institucional */}

            <div className="mx-auto mb-5 flex h-13 w-13
              items-center justify-center rounded-xl
              border border-[#B18C3E]/25
              bg-[#B18C3E]/10"
            >

              <MessageSquareQuote
                className="h-6 w-6 text-[#E7C66A]"
                aria-hidden="true"
              />

            </div>

            {/* Identificação da seção */}

            <div className="mb-3 inline-flex items-center gap-3">

              <span className="h-px w-6 bg-[#B18C3E] sm:w-10" />

              <span className="text-[10px] font-semibold
                uppercase tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                Experiências compartilhadas
              </span>

              <span className="h-px w-6 bg-[#B18C3E] sm:w-10" />

            </div>

            {/* Título principal */}

            <h2
              id="testimonials-title"
              className="font-serif
                text-[clamp(1.85rem,3.2vw,3rem)]
                leading-tight tracking-tight"
            >
              Conhecimento que{' '}

              <span className="bg-linear-to-r
                from-[#B18C3E] via-[#F4DEA0]
                to-[#D4AF37] bg-clip-text text-transparent"
              >
                transforma trajetórias.
              </span>

            </h2>

            {/* Descrição */}

            <p className="mx-auto mt-4 max-w-3xl
              text-sm leading-relaxed
              text-[#C5C5C5] md:text-base"
            >
              Conheça as experiências de quem já faz parte
              da comunidade Garimpo Urbano e compartilhou
              sua jornada de aprendizagem com o Professor Goulart.
            </p>

            <div className="mx-auto mt-5 h-px w-24
              bg-linear-to-r from-transparent
              via-[#B18C3E] to-transparent"
            />

          </div>

          {/* =========================================== */}
          {/* CARROSSEL DE DEPOIMENTOS                    */}
          {/* =========================================== */}

          <div
            role="region"
            aria-label="Depoimentos dos alunos"
            aria-roledescription="carrossel"
          >

            {/* Viewport do Embla */}

            <div className="overflow-hidden" ref={emblaRef}>

              {/* Container dos slides */}

              <div className="-ml-4 flex touch-pan-y touch-pinch-zoom">

                {testimonialImages.map((imageName, index) => (

                  <div
                    key={imageName}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} de ${testimonialImages.length}`}
                    className="min-w-0 shrink-0 grow-0
                      basis-full pl-4
                      sm:basis-1/2
                      lg:basis-1/3
                      xl:basis-1/4"
                  >

                    {/* Card institucional */}

                    <article className="group relative
                      overflow-hidden rounded-xl border
                      border-[#B18C3E]/25
                      bg-linear-to-br from-[#202020]
                      to-[#111111] p-3
                      transition-colors duration-300
                      hover:border-[#B18C3E]/60"
                    >

                      {/* Reflexo metálico superior */}

                      <div
                        aria-hidden="true"
                        className="absolute inset-x-5 top-0 h-px
                          bg-linear-to-r from-transparent
                          via-[#B18C3E]/50 to-transparent"
                      />

                      {/* Botão de ampliação */}

                      <button
                        type="button"
                        onClick={() => abrirDepoimento(index)}
                        aria-label={`Ampliar depoimento ${index + 1}`}
                        className="block w-full rounded-lg text-left
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                          focus-visible:outline-[#E7C66A]"
                      >

                        {/* Imagem original */}

                        <div className="relative h-[440px]
                          w-full overflow-hidden rounded-lg
                          border border-white/5 bg-[#090909]
                          sm:h-[460px] xl:h-[480px]"
                        >

                          <Image
                            src={`/testimonials/${imageName}`}
                            alt={`Registro de conversa com aluno ${index + 1} do Garimpo Urbano`}
                            fill
                            sizes="(max-width: 640px) 90vw,
                              (max-width: 1024px) 45vw,
                              (max-width: 1280px) 30vw,
                              290px"
                            className="object-contain"
                            loading="lazy"
                          />

                        </div>

                        {/* Rodapé do card */}

                        <div className="flex items-center
                          justify-between gap-2 px-1 pt-3"
                        >

                          <span className="text-xs text-[#AFAFAF]">
                            Depoimento {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="inline-flex items-center
                            gap-1.5 text-xs font-medium
                            text-[#E7C66A]"
                          >

                            <Maximize2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />

                            Ampliar

                          </span>

                        </div>

                      </button>

                    </article>

                  </div>

                ))}

              </div>

            </div>

            {/* ========================================= */}
            {/* CONTROLES DE NAVEGAÇÃO                    */}
            {/* ========================================= */}

            <div className="mt-7 flex items-center
              justify-center gap-4 sm:gap-6"
            >

              {/* Botão anterior */}

              <button
                type="button"
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                aria-label="Depoimento anterior"
                className="flex h-11 w-11 shrink-0
                  items-center justify-center rounded-full
                  border border-[#B18C3E]/40
                  bg-[#171717] text-[#E7C66A]
                  transition-colors hover:border-[#E7C66A]
                  hover:bg-[#292929]
                  disabled:cursor-not-allowed
                  disabled:opacity-30
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#E7C66A]"
              >

                <ChevronLeft
                  className="h-5 w-5"
                  aria-hidden="true"
                />

              </button>

              {/* Indicadores de posição */}

              <div className="flex flex-wrap items-center
                justify-center gap-1"
              >

                {scrollSnaps.map((_, index) => (

                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollTo(index)}
                    aria-label={`Ir para posição ${index + 1}`}
                    aria-current={
                      index === selectedIndex ? 'true' : undefined
                    }
                    className="flex h-9 min-w-6 items-center
                      justify-center rounded-full
                      focus-visible:outline-2
                      focus-visible:outline-[#E7C66A]"
                  >

                    <span
                      aria-hidden="true"
                      className={`h-2 rounded-full transition-all
                        duration-300 motion-reduce:transition-none ${
                          index === selectedIndex
                            ? 'w-6 bg-[#E7C66A]'
                            : 'w-2 bg-[#B18C3E]/30'
                        }`}
                    />

                  </button>

                ))}

              </div>

              {/* Botão próximo */}

              <button
                type="button"
                onClick={scrollNext}
                disabled={!canScrollNext}
                aria-label="Próximo depoimento"
                className="flex h-11 w-11 shrink-0
                  items-center justify-center rounded-full
                  border border-[#B18C3E]/40
                  bg-[#171717] text-[#E7C66A]
                  transition-colors hover:border-[#E7C66A]
                  hover:bg-[#292929]
                  disabled:cursor-not-allowed
                  disabled:opacity-30
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#E7C66A]"
              >

                <ChevronRight
                  className="h-5 w-5"
                  aria-hidden="true"
                />

              </button>

            </div>

            {/* Orientação de navegação */}

            <p className="mt-3 text-center text-xs
              leading-relaxed text-[#AFAFAF]"
            >
              Deslize para explorar os relatos ou clique
              sobre uma imagem para ampliar.
            </p>

          </div>

          {/* =========================================== */}
          {/* NOTA SOBRE OS RELATOS                        */}
          {/* =========================================== */}

          <div className="mx-auto mt-8 max-w-3xl
            border-t border-[#B18C3E]/20 pt-5 text-center"
          >

            <p className="text-xs leading-relaxed
              text-[#AFAFAF] sm:text-sm"
            >
              Os depoimentos representam experiências
              individuais de alunos. Resultados podem variar
              conforme a dedicação, a preparação técnica,
              os materiais e as condições de atuação,
              não constituindo garantia de desempenho
              ou de resultados financeiros.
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

      {/* =============================================== */}
      {/* MODAL DE VISUALIZAÇÃO AMPLIADA                  */}
      {/* =============================================== */}

      <dialog
        ref={dialogRef}
        aria-label="Visualização ampliada do depoimento"
        onClose={() => setActiveImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            fecharDepoimento();
          }
        }}
        className="fixed inset-0 m-auto
          max-h-[94dvh] w-[calc(100%_-_2rem)]
          max-w-3xl overflow-auto rounded-2xl
          border border-[#B18C3E]/50
          bg-[#090909] p-3 text-[#F2F2F2]
          shadow-2xl backdrop:bg-black/95
          sm:p-4"
      >

        {/* Cabeçalho do modal */}

        <div className="mb-3 flex items-center
          justify-between gap-4"
        >

          <div>

            <p className="font-serif text-lg text-[#E7C66A]">
              Experiências dos alunos
            </p>

            {activeImage !== null && (

              <p className="mt-1 text-xs text-[#AFAFAF]">
                Depoimento {activeImage + 1} de {testimonialImages.length}
              </p>

            )}

          </div>

          {/* Botão de fechamento */}

          <button
            type="button"
            onClick={fecharDepoimento}
            aria-label="Fechar depoimento"
            className="flex h-11 w-11 shrink-0
              items-center justify-center rounded-lg
              border border-[#B18C3E]/40
              bg-[#171717] text-[#E7C66A]
              transition-colors hover:bg-[#292929]
              focus-visible:outline-2
              focus-visible:outline-[#E7C66A]"
          >

            <X className="h-5 w-5" aria-hidden="true" />

          </button>

        </div>

        {/* Imagem ampliada */}

        {activeImage !== null && (

          <div className="relative h-[min(72dvh,850px)]
            w-full overflow-hidden rounded-lg bg-black"
          >

            <Image
              src={`/testimonials/${testimonialImages[activeImage]}`}
              alt={`Depoimento ampliado do aluno ${activeImage + 1}`}
              fill
              sizes="(max-width: 768px) 90vw, 700px"
              className="object-contain"
              loading="eager"
            />

          </div>

        )}

      </dialog>

    </>
  );
};

export default Testimonials;
