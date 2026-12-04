// src/components/mentoria/Bonus.jsx

import {
  BookMarked,
  GraduationCap,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

// ======================================================
// RECURSOS EDUCACIONAIS COMPLEMENTARES
// ======================================================

const educationalResources = [
  {
    icon: BookMarked,
    category: 'Biblioteca técnica',
    title: 'Guia Definitivo do Garimpo Urbano',
    description:
      'Material complementar dedicado ao estudo da recuperação e do refino de ouro, prata, paládio, platina e ródio provenientes de diferentes materiais.',
    purpose:
      'Amplie sua compreensão dos conteúdos apresentados nas aulas e tenha uma referência complementar para seus estudos.',
    format: 'Livro digital',
  },
  {
    icon: GraduationCap,
    category: 'Biblioteca científica',
    title: 'Pesquisa Acadêmica do Professor',
    description:
      'Acesso ao trabalho de conclusão de curso desenvolvido pelo Professor José Goulart Filho na área de processos metalúrgicos.',
    purpose:
      'Conheça a perspectiva acadêmica e os fundamentos científicos relacionados à recuperação de metais preciosos.',
    format: 'Trabalho acadêmico',
  },
  {
    icon: TrendingUp,
    category: 'Desenvolvimento empreendedor',
    title: 'Empreendedor 4.0',
    description:
      'Conteúdos voltados ao desenvolvimento pessoal, à inteligência emocional, à mentalidade empreendedora, ao planejamento e à gestão de negócios.',
    purpose:
      'Desenvolva uma visão mais ampla sobre organização, tomada de decisões e possibilidades de atuação profissional.',
    format: 'Conteúdo integrado à formação',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Bonus = () => {
  return (
    <section
      id="recursos-educacionais"
      aria-labelledby="resources-title"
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
          bg-[radial-gradient(ellipse_at_top_left,#252117_0%,#171717_35%,#090909_80%)]"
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
          text-center md:mb-12"
        >

          <div className="mb-4 inline-flex
            items-center gap-3"
          >

            <span className="h-px w-8
              bg-[#B18C3E] sm:w-12"
            />

            <span className="text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Além das videoaulas
            </span>

            <span className="h-px w-8
              bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="resources-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Conhecimento que vai{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              além das aulas.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            A Mentoria Garimpo Urbano reúne recursos
            complementares para aprofundar seus estudos,
            conectar teoria e prática e ampliar sua
            visão técnica e empreendedora.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. RECURSOS EDUCACIONAIS                     */}
        {/* ============================================= */}

        <div className="grid grid-cols-1 gap-4
          lg:grid-cols-3 lg:gap-5"
        >

          {educationalResources.map((resource) => {

            const Icon = resource.icon;

            return (
              <article
                key={resource.title}
                className="group relative flex h-full
                  flex-col overflow-hidden rounded-xl
                  border border-[#B18C3E]/25
                  bg-linear-to-br from-[#202020]
                  to-[#111111] p-5
                  transition-colors duration-300
                  hover:border-[#B18C3E]/60 md:p-6"
              >

                {/* Reflexo metálico superior */}

                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0
                    h-px bg-linear-to-r
                    from-transparent
                    via-[#B18C3E]/50 to-transparent"
                />

                {/* ===================================== */}
                {/* IDENTIFICAÇÃO DO RECURSO              */}
                {/* ===================================== */}

                <div className="mb-5 flex items-center
                  gap-4 lg:flex-col lg:items-start"
                >

                  {/* Ícone institucional */}

                  <div className="flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-xl border
                    border-[#B18C3E]/25
                    bg-[#B18C3E]/10
                    transition-colors duration-300
                    group-hover:bg-[#B18C3E]/15
                    lg:h-16 lg:w-16"
                  >

                    <Icon
                      className="h-7 w-7 text-[#E7C66A]
                        lg:h-8 lg:w-8"
                      aria-hidden="true"
                    />

                  </div>

                  {/* Categoria e título */}

                  <div className="min-w-0">

                    <p className="mb-2 text-[10px]
                      font-semibold uppercase
                      tracking-wider text-[#E7C66A]"
                    >
                      {resource.category}
                    </p>

                    <h3 className="font-serif text-xl
                      leading-tight text-[#F2F2F2]
                      md:text-2xl"
                    >
                      {resource.title}
                    </h3>

                  </div>

                </div>

                {/* Divisor editorial */}

                <div
                  aria-hidden="true"
                  className="mb-5 h-px w-12
                    bg-[#B18C3E]/50"
                />

                {/* Descrição */}

                <p className="text-sm leading-relaxed
                  text-[#C5C5C5]"
                >
                  {resource.description}
                </p>

                {/* Finalidade educacional */}

                <p className="mb-6 mt-4 text-sm
                  leading-relaxed text-[#AFAFAF]"
                >
                  {resource.purpose}
                </p>

                {/* ===================================== */}
                {/* RODAPÉ DO CARD                       */}
                {/* ===================================== */}

                <div className="mt-auto border-t
                  border-[#B18C3E]/20 pt-4"
                >

                  <p className="mb-3 text-[10px]
                    font-semibold uppercase
                    tracking-wider text-[#AFAFAF]"
                  >
                    {resource.format}
                  </p>

                  <div className="inline-flex
                    items-center gap-2 rounded-md
                    border border-[#B18C3E]/20
                    bg-[#B18C3E]/10 px-3 py-2"
                  >

                    <CheckCircle2
                      className="h-4 w-4 shrink-0
                        text-[#E7C66A]"
                      aria-hidden="true"
                    />

                    <span className="text-xs
                      font-medium text-[#E7C66A]"
                    >
                      Incluído na formação
                    </span>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* ============================================= */}
        {/* 03. FECHAMENTO EDITORIAL                      */}
        {/* ============================================= */}

        <div className="mx-auto mt-10 max-w-3xl
          text-center md:mt-12"
        >

          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-px w-20
              bg-linear-to-r from-transparent
              via-[#B18C3E]/60 to-transparent"
          />

          <h3 className="font-serif text-2xl
            leading-tight text-[#F2F2F2]
            sm:text-3xl"
          >
            Estude. Consulte.{' '}

            <span className="text-[#E7C66A]">
              Aprofunde.
            </span>

          </h3>

          <p className="mt-4 text-sm leading-relaxed
            text-[#C5C5C5] md:text-base"
          >
            Diferentes recursos, um mesmo propósito:
            ampliar sua compreensão e apoiar seu
            desenvolvimento técnico, pessoal e empreendedor.
          </p>

          <p className="mt-4 text-xs leading-relaxed
            text-[#AFAFAF]"
          >
            Os recursos fazem parte da estrutura educacional
            da Mentoria Garimpo Urbano, sem cobrança adicional
            ao valor da formação e respeitando os respectivos
            prazos de disponibilização.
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

export default Bonus;
