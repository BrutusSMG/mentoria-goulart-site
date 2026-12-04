// src/components/mentoria/Author.jsx

import Image from 'next/image';
import MentoringCTA from './MentoringCTA';

import {
  FlaskConical,
  GraduationCap,
  BookOpen,
  HeartHandshake,
  Quote,
} from 'lucide-react';

// ======================================================
// PILARES DA TRAJETÓRIA DO PROFESSOR
// ======================================================

const pillars = [
  {
    icon: FlaskConical,
    title: 'Experiência Prática',
    description:
      'Uma trajetória dedicada à recuperação e ao refino de metais preciosos.',
  },
  {
    icon: GraduationCap,
    title: 'Pesquisa Acadêmica',
    description:
      'Estudo dos fundamentos científicos e dos processos metalúrgicos.',
  },
  {
    icon: BookOpen,
    title: 'Missão Educacional',
    description:
      'Organizar e compartilhar conhecimentos para desenvolver a autonomia dos alunos.',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Author = () => {
  return (
    <section
      id="professor"
      aria-labelledby="author-title"
      className="relative isolate overflow-hidden
        border-b border-[#B18C3E]/20
        bg-[#090909] text-[#F2F2F2]"
    >

      {/* =============================================== */}
      {/* FUNDO INSTITUCIONAL                             */}
      {/* =============================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_top_left,#292318_0%,#171717_40%,#090909_80%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 top-20 -z-10 h-125 w-125
          rounded-full bg-[#B18C3E]/5 blur-[150px]"
      />

      {/* Linha dourada superior */}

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
          text-center md:mb-14"
        >

          <div className="mb-4 inline-flex items-center gap-3">

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

            <span className="text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Conheça seu mentor
            </span>

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

          </div>

          <h2
            id="author-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Uma trajetória de conhecimento.

            <span className="mt-2 block bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              Uma missão de ensinar.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Conheça a história por trás da Mentoria
            Garimpo Urbano e o propósito que orienta
            nossa formação.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. APRESENTAÇÃO DO PROFESSOR                 */}
        {/* ============================================= */}

        <div className="grid grid-cols-1 items-start gap-10
          lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
        >

          {/* =========================================== */}
          {/* COLUNA ESQUERDA: RETRATO                    */}
          {/* =========================================== */}

          <div className="relative mx-auto w-full max-w-[340px]">

            {/* Iluminação dourada discreta */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
                -inset-3 -z-10 rounded-3xl
                bg-[#B18C3E]/10 blur-3xl"
            />

            {/* Card institucional */}

            <figure className="overflow-hidden rounded-2xl
              border border-[#B18C3E]/35
              bg-[#171717] p-2
              shadow-2xl shadow-black/50"
            >

              {/* Fotografia */}

              <div className="relative aspect-square
                overflow-hidden rounded-xl bg-[#090909]"
              >

                <Image
                  src="/autor.webp"
                  alt="Retrato do Professor José Goulart Filho"
                  fill
                  sizes="(max-width: 400px) 90vw, 340px"
                  className="object-cover object-center"
                />

                {/* Gradiente sobre a fotografia */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0
                    bg-linear-to-t from-black/35
                    via-transparent to-transparent"
                />

                {/* Cantoneiras douradas */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute
                    left-3 top-3 h-7 w-7
                    border-l-2 border-t-2
                    border-[#E7C66A]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute
                    bottom-3 right-3 h-7 w-7
                    border-b-2 border-r-2
                    border-[#E7C66A]"
                />

              </div>

              {/* Identificação do professor */}

              <figcaption className="px-4 py-5 sm:px-5">

                <div className="flex items-center gap-3">

                  <div className="h-10 w-0.5 shrink-0
                    bg-linear-to-b from-[#F4DEA0]
                    to-[#B18C3E]"
                  />

                  <div>

                    <p className="font-serif text-xl
                      leading-tight text-[#E7C66A] sm:text-2xl"
                    >
                      José Goulart Filho
                    </p>

                    <p className="mt-1 text-xs text-[#AFAFAF]">
                      Mentor e educador do Garimpo Urbano
                    </p>

                  </div>

                </div>

                {/* Experiência profissional */}

                <div className="mt-5 flex items-center gap-4
                  border-t border-[#B18C3E]/20 pt-5"
                >

                  <span className="shrink-0 font-serif
                    text-4xl leading-none text-[#E7C66A]"
                  >
                    30+
                  </span>

                  <p className="text-xs leading-relaxed
                    text-[#C5C5C5]"
                  >
                    Anos de experiência em recuperação
                    de metais preciosos, conforme relato
                    do professor.
                  </p>

                </div>

              </figcaption>

            </figure>

          </div>

          {/* =========================================== */}
          {/* COLUNA DIREITA: TRAJETÓRIA                  */}
          {/* =========================================== */}

          <div className="text-left">

            <p className="mb-4 text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Experiência que se transforma em ensino
            </p>

            <h3 className="font-serif
              text-[clamp(1.65rem,2.5vw,2.5rem)]
              leading-tight tracking-tight"
            >
              O conhecimento que levei décadas{' '}

              <span className="text-[#E7C66A]">
                para construir.
              </span>

            </h3>

            <div className="mx-auto my-5 h-px w-16
              bg-[#B18C3E] lg:mx-0"
            />

            {/* Narrativa pessoal */}

            <div className="space-y-4 text-base
              leading-relaxed text-[#C5C5C5]"
            >

              <p>
                Quando comecei minha trajetória na
                recuperação de metais preciosos,
                as informações disponíveis eram
                escassas, fragmentadas e difíceis
                de acessar.
              </p>

              <p>
                Durante muitos anos, precisei aprender
                praticamente sozinho. As dificuldades,
                os erros e as perdas de materiais me
                levaram a buscar uma compreensão mais
                profunda dos processos metalúrgicos.
              </p>

              <p>
                Foi assim que decidi aprofundar meus
                conhecimentos por meio dos estudos
                acadêmicos, conectando{' '}

                <strong className="font-semibold text-[#E7C66A]">
                  experiência prática e fundamentação científica.
                </strong>

              </p>

            </div>

            {/* ========================================= */}
            {/* CITAÇÃO DO PROFESSOR                     */}
            {/* ========================================= */}

            <blockquote className="relative my-6 overflow-hidden
              rounded-xl border border-[#B18C3E]/25
              border-l-2 border-l-[#E7C66A]
              bg-linear-to-br from-[#202020]
              to-[#111111] p-5 text-left sm:p-6"
            >

              <Quote
                aria-hidden="true"
                className="absolute -right-2 -top-2
                  h-24 w-24 text-[#B18C3E]/8"
              />

              <Quote
                aria-hidden="true"
                className="relative mb-3 h-6 w-6
                  text-[#B18C3E]"
              />

              <p className="relative font-serif text-xl
                leading-relaxed text-[#E7C66A]
                sm:text-2xl"
              >
                &ldquo;Eu precisava entender não apenas
                como fazer, mas por que cada processo
                acontecia.&rdquo;
              </p>

              <footer className="relative mt-4 text-xs
                text-[#AFAFAF]"
              >
                Professor José Goulart Filho
              </footer>

            </blockquote>

            {/* Origem da mentoria */}

            <div className="space-y-4 text-base
              leading-relaxed text-[#C5C5C5]"
            >

              <p>
                Dessa experiência nasceu a{' '}

                <strong className="font-semibold text-[#F2F2F2]">
                  Mentoria Garimpo Urbano.
                </strong>

                {' '}Uma formação desenvolvida para
                organizar e compartilhar conhecimentos
                que levei décadas para construir.
              </p>

              <p>
                Meu objetivo é ajudar você a compreender
                os processos, desenvolver sua capacidade
                de análise e enxergar novas possibilidades
                de atuação, conectando aprendizado técnico
                e visão empreendedora.
              </p>

            </div>

          </div>

        </div>

        {/* ============================================= */}
        {/* 03. PILARES DA TRAJETÓRIA                     */}
        {/* ============================================= */}

        <div className="mt-10 grid grid-cols-1 gap-4
          md:mt-12 md:grid-cols-3"
        >

          {pillars.map((pillar) => {

            const Icon = pillar.icon;

            return (
              <article
                key={pillar.title}
                className="relative flex h-full items-start
                  gap-4 overflow-hidden rounded-xl
                  border border-[#B18C3E]/20
                  bg-linear-to-br from-[#202020]
                  to-[#111111] p-5
                  transition-colors duration-300
                  hover:border-[#B18C3E]/60"
              >

                {/* Reflexo metálico superior */}

                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0 h-px
                    bg-linear-to-r from-transparent
                    via-[#B18C3E]/45 to-transparent"
                />

                {/* Ícone */}

                <div className="flex h-12 w-12 shrink-0
                  items-center justify-center rounded-lg
                  border border-[#B18C3E]/25
                  bg-[#B18C3E]/10"
                >

                  <Icon
                    className="h-6 w-6 text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                {/* Texto */}

                <div>

                  <h3 className="font-serif text-xl
                    leading-tight text-[#E7C66A]"
                  >
                    {pillar.title}
                  </h3>

                  <p className="mt-2 text-sm
                    leading-relaxed text-[#C5C5C5]"
                  >
                    {pillar.description}
                  </p>

                </div>

              </article>
            );
          })}

        </div>

        {/* ============================================= */}
        {/* 04. COMPROMISSO EDUCACIONAL                   */}
        {/* ============================================= */}

        <div className="relative mt-10 overflow-hidden
          rounded-2xl border border-[#B18C3E]/30
          bg-linear-to-br from-[#202020]
          via-[#171717] to-[#111111]
          p-6 md:mt-12 md:p-10"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-20 -top-20 h-72 w-72
              rounded-full bg-[#B18C3E]/5 blur-[100px]"
          />

          <div className="relative mx-auto flex max-w-4xl
            flex-col items-center gap-5 text-center
            md:flex-row md:items-start md:gap-7
            md:text-left"
          >

            {/* Ícone institucional */}

            <div className="flex h-16 w-16 shrink-0
              items-center justify-center rounded-xl
              border border-[#B18C3E]/25
              bg-[#B18C3E]/10 md:h-20 md:w-20"
            >

              <HeartHandshake
                className="h-8 w-8 text-[#E7C66A]
                  md:h-10 md:w-10"
                aria-hidden="true"
              />

            </div>

            {/* Compromisso */}

            <div>

              <p className="mb-2 text-[10px]
                font-semibold uppercase tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                Nosso compromisso educacional
              </p>

              <h3 className="font-serif text-2xl
                leading-tight text-[#F2F2F2]
                sm:text-3xl"
              >
                Compartilhar conhecimento.
                {' '}

                <span className="text-[#E7C66A]">
                  Desenvolver autonomia.
                </span>

              </h3>

              <p className="mt-4 text-sm leading-relaxed
                text-[#C5C5C5] md:text-base"
              >
                Mais do que ensinar técnicas, nosso
                compromisso é oferecer uma formação
                estruturada, fundamentada no conhecimento
                e orientada ao desenvolvimento técnico
                e profissional de cada aluno.
              </p>

              <p className="mt-3 text-sm leading-relaxed
                text-[#AFAFAF]"
              >
                Na Mentoria Garimpo Urbano, você também
                conta com 12 meses de atendimento privado
                pelo WhatsApp com o Professor Goulart,
                com prazo de resposta de até 3 dias úteis.
              </p>

              {/* CTA de autoridade */}

              <div className="mt-7 flex justify-center md:justify-start">
                <MentoringCTA
                  label="QUERO APRENDER COM O PROFESSOR"
                  href="#oferta"
                  source="author"
                  variant="primary"
                />
              </div>

            </div>

          </div>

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

export default Author;
