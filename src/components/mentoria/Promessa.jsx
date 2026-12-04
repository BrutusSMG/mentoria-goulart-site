// src/components/mentoria/Promessa.jsx

import Image from 'next/image';

import {
  Cpu,
  Car,
  Gem,
  ScanLine,
  BatteryCharging,
  Factory,
  FlaskConical,
  PlayCircle,
  MessageCircle,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

// ======================================================
// FONTES DE METAIS PRECIOSOS
// ======================================================

const materials = [
  {
    icon: Cpu,
    title: 'Resíduos Eletrônicos',
    metal: 'Ouro · Prata',
    tone: 'gold',
    description:
      'Placas de circuito, processadores, memórias e componentes eletrônicos que podem conter metais de interesse econômico.',
  },
  {
    icon: Car,
    title: 'Catalisadores Automotivos',
    metal: 'Paládio · Platina · Ródio',
    tone: 'silver',
    description:
      'Componentes automotivos que podem conter metais do grupo da platina, utilizados em aplicações industriais.',
  },
  {
    icon: Gem,
    title: 'Resíduos de Joalheria',
    metal: 'Ouro · Prata',
    tone: 'gold',
    description:
      'Limalhas, ligas metálicas, peças danificadas e resíduos provenientes das atividades de ourivesaria.',
  },
  {
    icon: ScanLine,
    title: 'Radiografias Antigas',
    metal: 'Prata',
    tone: 'silver',
    description:
      'Filmes radiográficos convencionais que podem conter prata em sua composição.',
  },
  {
    icon: BatteryCharging,
    title: 'Baterias Específicas',
    metal: 'Prata',
    tone: 'silver',
    description:
      'Determinadas baterias de óxido de prata, utilizadas em relógios e pequenos dispositivos eletrônicos.',
  },
  {
    icon: Factory,
    title: 'Resíduos Industriais',
    metal: 'Metais diversos',
    tone: 'gold',
    description:
      'Materiais provenientes de diferentes atividades produtivas, cujo potencial depende da composição e da origem.',
  },
];

// ======================================================
// DIFERENCIAIS EDUCACIONAIS
// ======================================================

const benefits = [
  {
    icon: FlaskConical,
    title: 'Fundamentação Científica',
    description:
      'Compreenda os princípios químicos e metalúrgicos que fundamentam os processos de recuperação e refino.',
  },
  {
    icon: PlayCircle,
    title: 'Aprendizado no Seu Ritmo',
    description:
      'Estude por meio de aulas gravadas, organizadas em uma jornada progressiva de aprendizagem.',
  },
  {
    icon: MessageCircle,
    title: 'Orientação Individual',
    description:
      'Conte com 12 meses de acompanhamento privado pelo WhatsApp com o Professor Goulart.',
  },
  {
    icon: BookOpen,
    title: 'Biblioteca Educacional',
    description:
      'Aprofunde seus conhecimentos com o livro digital, a pesquisa acadêmica do professor e materiais complementares.',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const SecondaryPromise = () => {
  return (
    <section
      id="proposta-de-valor"
      aria-labelledby="promessa-title"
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
          bg-[radial-gradient(ellipse_at_top_left,#201C15_0%,#111111_35%,#090909_75%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40
          -left-40 -z-10 h-125 w-125 rounded-full
          bg-[#B18C3E]/5 blur-[150px]"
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
        {/* 01. CONHECIMENTO E PERCEPÇÃO DE VALOR          */}
        {/* ============================================= */}

        <div className="grid grid-cols-1 items-center
          gap-8 lg:grid-cols-2 lg:gap-16"
        >

          {/* Coluna de texto */}

          <div className="text-center lg:text-left">

            <div className="mb-4 inline-flex items-center gap-3">

              <span className="h-px w-8 bg-[#B18C3E]" />

              <span className="text-[10px] font-semibold
                uppercase tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                Conhecimento que transforma
              </span>

              <span className="h-px w-8 bg-[#B18C3E] lg:hidden" />

            </div>

            <h2
              id="promessa-title"
              className="font-serif
                text-[clamp(1.85rem,3vw,2.8rem)]
                leading-[1.2] tracking-tight"
            >
              O valor está nos materiais.

              <span className="mt-1 block bg-linear-to-r
                from-[#B18C3E] via-[#F4DEA0]
                to-[#D4AF37] bg-clip-text text-transparent"
              >
                A oportunidade, no conhecimento.
              </span>

            </h2>

            <div className="mx-auto my-5 h-px w-16
              bg-[#B18C3E] lg:mx-0"
            />

            <p className="text-base leading-relaxed
              text-[#C5C5C5] md:text-lg"
            >
              Aprender por meio de informações fragmentadas
              pode gerar dúvidas, desperdícios e decisões
              equivocadas.
            </p>

            <p className="mt-4 text-base leading-relaxed
              text-[#C5C5C5]"
            >
              A Mentoria Garimpo Urbano foi desenvolvida
              para organizar esse conhecimento, conectando{' '}

              <strong className="font-semibold text-[#E7C66A]">
                ciência, técnica e visão empreendedora
              </strong>

              {' '}em uma jornada estruturada de aprendizagem.
            </p>

            <p className="mt-4 text-sm leading-relaxed
              text-[#AFAFAF]"
            >
              Mais do que reproduzir técnicas, o objetivo
              é compreender os materiais, os fundamentos
              dos processos e as possibilidades de atuação
              nesse mercado.
            </p>

          </div>

          {/* Coluna da imagem */}

          <div className="relative mx-auto w-full max-w-[500px]">

            {/* Iluminação discreta */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3
                -z-10 rounded-3xl bg-[#B18C3E]/10 blur-3xl"
            />

            {/* Moldura institucional */}

            <div className="overflow-hidden rounded-2xl
              border border-[#B18C3E]/35 bg-[#171717]
              p-2 shadow-2xl shadow-black/50"
            >

              <div className="relative aspect-3/2
                overflow-hidden rounded-xl bg-[#090909]"
              >

                <Image
                  src="/promess2.webp"
                  alt="Representação do aprendizado sobre recuperação de metais preciosos"
                  fill
                  sizes="(max-width: 640px) 100vw, 500px"
                  className="object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0
                    bg-linear-to-t from-black/30
                    via-transparent to-transparent"
                />

                {/* Cantoneiras douradas */}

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

              <div className="flex items-center gap-3 px-4 py-4">

                <div className="h-8 w-0.5 shrink-0
                  bg-linear-to-b from-[#F4DEA0] to-[#B18C3E]"
                />

                <div>

                  <p className="font-serif text-lg
                    text-[#E7C66A] sm:text-xl"
                  >
                    Ciência aplicada ao Garimpo Urbano
                  </p>

                  <p className="mt-1 text-xs text-[#AFAFAF]">
                    Conhecimento, compreensão e autonomia
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ============================================= */}
        {/* DIVISOR ENTRE OS BLOCOS                       */}
        {/* ============================================= */}

        <div
          aria-hidden="true"
          className="my-12 h-px bg-linear-to-r
            from-transparent via-[#B18C3E]/30
            to-transparent md:my-16"
        />

        {/* ============================================= */}
        {/* 02. FONTES DE METAIS PRECIOSOS                */}
        {/* ============================================= */}

        <div>

          <div className="mx-auto mb-9 max-w-3xl text-center">

            <div className="mb-3 inline-flex items-center gap-3">

              <span className="h-px w-8 bg-[#B18C3E]" />

              <span className="text-[10px] font-semibold
                uppercase tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                Fontes de metais preciosos
              </span>

              <span className="h-px w-8 bg-[#B18C3E]" />

            </div>

            <h2 className="font-serif text-3xl
              leading-tight tracking-tight sm:text-4xl"
            >
              Um universo de{' '}

              <span className="text-[#E7C66A]">
                possibilidades.
              </span>

            </h2>

            <p className="mt-4 text-sm leading-relaxed
              text-[#C5C5C5] md:text-base"
            >
              Conheça os diferentes materiais estudados
              na formação e os metais de interesse
              presentes em determinadas composições.
            </p>

          </div>

          {/* Grid responsivo de materiais */}

          <div className="grid grid-cols-1 gap-4
            sm:grid-cols-2 lg:grid-cols-3"
          >

            {materials.map((item) => {
              const Icon = item.icon;
              const isGold = item.tone === 'gold';

              return (
                <article
                  key={item.title}
                  className="group relative flex h-full flex-col
                    overflow-hidden rounded-xl border
                    border-[#B18C3E]/20 bg-linear-to-br
                    from-[#202020] to-[#111111]
                    p-5 transition-colors duration-300
                    hover:border-[#B18C3E]/60 md:p-6"
                >

                  {/* Detalhe metálico superior */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px
                      bg-linear-to-r from-transparent
                      via-[#B18C3E]/45 to-transparent"
                  />

                  {/* Ícone */}

                  <div className="mb-5 flex h-12 w-12
                    items-center justify-center rounded-lg
                    border border-[#B18C3E]/25
                    bg-[#B18C3E]/8"
                  >

                    <Icon
                      className={`h-6 w-6 ${
                        isGold
                          ? 'text-[#E7C66A]'
                          : 'text-[#C0C0C0]'
                      }`}
                      aria-hidden="true"
                    />

                  </div>

                  {/* Título */}

                  <h3 className="font-serif text-xl
                    leading-tight text-[#F2F2F2]"
                  >
                    {item.title}
                  </h3>

                  {/* Identificação dos metais */}

                  <div className="mt-3">

                    <span className={`inline-flex rounded-md
                      border px-2.5 py-1
                      text-xs font-medium ${
                        isGold
                          ? 'border-[#B18C3E]/25 bg-[#B18C3E]/10 text-[#E7C66A]'
                          : 'border-[#C0C0C0]/20 bg-white/5 text-[#C0C0C0]'
                      }`}
                    >
                      {item.metal}
                    </span>

                  </div>

                  {/* Descrição */}

                  <p className="mt-4 text-sm leading-relaxed
                    text-[#C5C5C5]"
                  >
                    {item.description}
                  </p>

                </article>
              );
            })}

          </div>

          {/* Nota técnica */}

          <div className="mt-5 flex items-start gap-3
            rounded-lg border border-[#B18C3E]/15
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
              A presença, concentração, viabilidade econômica
              e recuperação dos metais dependem da composição
              dos materiais e das condições técnicas de
              processamento. A coleta e a comercialização
              são atividades distintas do processamento químico.
            </p>

          </div>

        </div>

        {/* ============================================= */}
        {/* 03. DIFERENCIAIS DA FORMAÇÃO                   */}
        {/* ============================================= */}

        <div className="relative mt-12 overflow-hidden
          rounded-2xl border border-[#B18C3E]/30
          bg-linear-to-br from-[#202020]
          via-[#171717] to-[#111111]
          p-6 md:mt-16 md:p-10"
        >

          {/* Iluminação do painel */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-20 -top-20 h-72 w-72 rounded-full
              bg-[#B18C3E]/5 blur-[100px]"
          />

          {/* Cabeçalho */}

          <div className="relative mb-8 text-center">

            <p className="mb-3 text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Nossa proposta educacional
            </p>

            <h2 className="font-serif text-3xl
              leading-tight tracking-tight sm:text-4xl"
            >
              O diferencial da{' '}

              <span className="text-[#E7C66A]">
                nossa formação.
              </span>

            </h2>

            <div className="mx-auto mt-4 h-px w-20
              bg-linear-to-r from-transparent
              via-[#B18C3E] to-transparent"
            />

          </div>

          {/* Grid de benefícios */}

          <div className="relative grid grid-cols-1
            gap-4 sm:grid-cols-2"
          >

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="flex items-start gap-4
                    rounded-xl border border-[#B18C3E]/15
                    bg-[#090909]/40 p-5
                    transition-colors duration-300
                    hover:border-[#B18C3E]/40"
                >

                  {/* Ícone */}

                  <div className="flex h-11 w-11 shrink-0
                    items-center justify-center rounded-lg
                    border border-[#B18C3E]/20
                    bg-[#B18C3E]/10"
                  >

                    <Icon
                      className="h-5 w-5 text-[#E7C66A]"
                      aria-hidden="true"
                    />

                  </div>

                  {/* Conteúdo */}

                  <div>

                    <h3 className="font-serif text-lg
                      leading-tight text-[#E7C66A] sm:text-xl"
                    >
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed
                      text-[#C5C5C5]"
                    >
                      {benefit.description}
                    </p>

                  </div>

                </article>
              );
            })}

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

export default SecondaryPromise;
