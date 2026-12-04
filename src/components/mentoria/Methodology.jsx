// src/components/mentoria/Methodology.jsx

import {
  BookOpen,
  NotebookPen,
  Brain,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

// ======================================================
// ETAPAS DA JORNADA DE APRENDIZAGEM
// ======================================================

const methodologySteps = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Conhecer',
    description:
      'Explore os conceitos, os materiais e os fundamentos apresentados nas aulas.',
  },
  {
    number: '02',
    icon: NotebookPen,
    title: 'Registrar',
    description:
      'Organize suas anotações, observações e dúvidas ao longo dos estudos.',
  },
  {
    number: '03',
    icon: Brain,
    title: 'Compreender',
    description:
      'Entenda os princípios científicos e por que os processos acontecem.',
  },
  {
    number: '04',
    icon: Layers,
    title: 'Consolidar',
    description:
      'Revise os conteúdos e estabeleça conexões entre os conhecimentos adquiridos.',
  },
  {
    number: '05',
    icon: MessageCircle,
    title: 'Esclarecer',
    description:
      'Compartilhe suas dúvidas e busque orientação com o professor.',
  },
  {
    number: '06',
    icon: ShieldCheck,
    title: 'Aplicar',
    description:
      'Utilize o conhecimento de forma consciente, planejada e responsável.',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Methodology = () => {
  return (
    <section
      id="metodologia"
      aria-labelledby="methodology-title"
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
          bg-[radial-gradient(ellipse_at_center,#252117_0%,#171717_35%,#090909_80%)]"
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
        {/* 01. CABEÇALHO                                 */}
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
              Nossa metodologia
            </span>

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

          </div>

          <h2
            id="methodology-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Aprender é mais do que{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              reproduzir técnicas.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Nossa proposta é orientar você na construção
            do conhecimento, conectando teoria, reflexão,
            compreensão e aplicação responsável.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. JORNADA DE APRENDIZAGEM                   */}
        {/* ============================================= */}

        <div className="relative overflow-hidden
          rounded-2xl border border-[#B18C3E]/25
          bg-linear-to-br from-[#202020]
          via-[#171717] to-[#111111]
          px-5 py-8 sm:p-8 lg:py-12"
        >

          {/* Identificação da jornada */}

          <div className="mb-8 text-center lg:mb-12">

            <p className="mb-2 text-[10px]
              font-semibold uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Seis etapas de aprendizagem
            </p>

            <h3 className="font-serif text-2xl
              leading-tight text-[#F2F2F2] sm:text-3xl"
            >
              Do conhecimento à{' '}

              <span className="text-[#E7C66A]">
                autonomia.
              </span>

            </h3>

          </div>

          {/* Linha do tempo responsiva */}

          <ol className="relative grid grid-cols-1
            lg:grid-cols-6"
          >

            {methodologySteps.map((step, index) => {

              const Icon = step.icon;
              const isLast = index === methodologySteps.length - 1;

              return (
                <li
                  key={step.number}
                  className="relative grid grid-cols-[48px_minmax(0,1fr)]
                    items-start gap-4 pb-7
                    last:pb-0 lg:flex lg:flex-col
                    lg:items-center lg:gap-0
                    lg:px-3 lg:pb-0"
                >

                  {/* Linha de conexão entre as etapas */}

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute
                        left-6 top-6 h-full w-px
                        -translate-x-1/2
                        bg-[#B18C3E]/40
                        lg:left-1/2 lg:top-6
                        lg:h-px lg:w-full
                        lg:translate-x-0
                        lg:bg-linear-to-r
                        lg:from-[#B18C3E]/50
                        lg:to-[#E7C66A]/30"
                    />
                  )}

                  {/* Ícone de cada etapa */}

                  <div className="relative z-10 flex h-12 w-12
                    shrink-0 items-center justify-center
                    rounded-full border border-[#B18C3E]/60
                    bg-[#252117]
                    shadow-[0_0_20px_rgba(177,140,62,0.08)]"
                  >

                    <Icon
                      className="h-6 w-6 text-[#E7C66A]"
                      aria-hidden="true"
                    />

                  </div>

                  {/* Conteúdo da etapa */}

                  <div className="relative min-w-0
                    pt-0.5 text-left
                    lg:mt-5 lg:text-center"
                  >

                    <p className="mb-1 text-[10px]
                      font-semibold uppercase
                      tracking-[0.18em] text-[#E7C66A]"
                    >
                      Etapa {step.number}
                    </p>

                    <h4 className="font-serif text-xl
                      leading-tight text-[#F2F2F2]
                      xl:text-2xl"
                    >
                      {step.title}
                    </h4>

                    <p className="mt-2 text-sm
                      leading-relaxed text-[#C5C5C5]"
                    >
                      {step.description}
                    </p>

                  </div>

                </li>
              );
            })}

          </ol>

          {/* Orientação complementar */}

          <p className="mx-auto mt-8 max-w-2xl
            border-t border-[#B18C3E]/20 pt-6
            text-center text-xs leading-relaxed
            text-[#AFAFAF] sm:text-sm lg:mt-10"
          >
            A aprendizagem não precisa ser linear.
            Você pode retornar aos conteúdos, revisar
            conceitos e esclarecer dúvidas sempre que
            necessário, durante seu período de acesso.
          </p>

        </div>

        {/* ============================================= */}
        {/* 03. PRINCÍPIO EDUCACIONAL                     */}
        {/* ============================================= */}

        <div className="mx-auto mt-10 max-w-4xl
          text-center md:mt-12"
        >

          <p className="mb-3 text-[10px]
            font-semibold uppercase tracking-[0.22em]
            text-[#E7C66A] sm:text-xs"
          >
            Nosso princípio educacional
          </p>

          <h3 className="font-serif text-2xl
            leading-tight tracking-tight sm:text-3xl"
          >
            O objetivo é desenvolver{' '}

            <span className="text-[#E7C66A]">
              autonomia,
            </span>

            {' '}não dependência.

          </h3>

          <p className="mx-auto mt-4 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Mais do que memorizar procedimentos,
            queremos que você desenvolva a capacidade
            de compreender os materiais, interpretar
            os processos e tomar decisões fundamentadas.
          </p>

          <div className="mx-auto my-6 h-px w-16
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

          <p className="font-serif text-xl
            text-[#E7C66A] sm:text-2xl"
          >
            Aprenda o porquê, não apenas o como.
          </p>

        </div>

        {/* ============================================= */}
        {/* 04. RESPONSABILIDADE NA APLICAÇÃO             */}
        {/* ============================================= */}

        <div className="mx-auto mt-8 flex max-w-4xl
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
            A compreensão teórica é uma etapa da formação.
            A aplicação de processos metalúrgicos exige
            preparação técnica, avaliação de riscos,
            infraestrutura adequada e atendimento aos
            requisitos legais, ambientais e de segurança.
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

export default Methodology;
