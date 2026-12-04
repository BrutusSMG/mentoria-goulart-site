// src/components/mentoria/Audience.jsx

import {
  Compass,
  BriefcaseBusiness,
  Recycle,
  Cpu,
  Gem,
  FlaskConical,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';

// ======================================================
// PERFIS DO PÚBLICO-ALVO
// ======================================================

const audienceItems = [
  {
    icon: Compass,
    title: 'Iniciantes e Interessados',
    category: 'Descoberta e aprendizado',
    description:
      'Para quem deseja conhecer o universo do Garimpo Urbano, desenvolver novas habilidades e compreender os fundamentos da recuperação de metais preciosos, mesmo sem experiência prévia.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Empreendedores',
    category: 'Visão de negócio',
    description:
      'Para quem deseja explorar novas possibilidades de negócio, desenvolver autonomia profissional e compreender as oportunidades existentes na cadeia de reaproveitamento de materiais.',
  },
  {
    icon: Recycle,
    title: 'Coletores e Recicladores',
    category: 'Valorização de materiais',
    description:
      'Para quem já trabalha ou pretende trabalhar com coleta, seleção e comercialização de resíduos e deseja compreender melhor o potencial econômico dos diferentes materiais.',
  },
  {
    icon: Cpu,
    title: 'Técnicos em Eletrônica',
    category: 'Ampliação de conhecimentos',
    description:
      'Para profissionais de eletrônica, informática e manutenção que desejam conhecer os metais presentes nos componentes e identificar novas possibilidades de aproveitamento.',
  },
  {
    icon: Gem,
    title: 'Ourives e Joalheiros',
    category: 'Aproveitamento de recursos',
    description:
      'Para profissionais da ourivesaria e joalheria que desejam aprofundar seus conhecimentos sobre recuperação, reaproveitamento e refino de metais preciosos.',
  },
  {
    icon: FlaskConical,
    title: 'Profissionais da Área Técnica',
    category: 'Aperfeiçoamento técnico',
    description:
      'Para estudantes e profissionais de química, metalurgia e áreas relacionadas que desejam explorar aplicações desses conhecimentos na recuperação de metais preciosos.',
  },
];

// ======================================================
// CARACTERÍSTICAS VALORIZADAS NA FORMAÇÃO
// ======================================================

const characteristics = [
  'Curiosidade intelectual',
  'Dedicação ao aprendizado',
  'Visão empreendedora',
  'Responsabilidade técnica',
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Audience = () => {
  return (
    <section
      id="publico-alvo"
      aria-labelledby="audience-title"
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
          bg-[radial-gradient(ellipse_at_top_center,#201C15_0%,#111111_40%,#090909_80%)]"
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

          <div className="mb-4 inline-flex items-center gap-3">

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

            <span className="text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Encontre seu caminho
            </span>

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

          </div>

          <h2
            id="audience-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Para quem é a{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              Mentoria Garimpo Urbano?
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Diferentes trajetórias, experiências e objetivos.
            Um propósito em comum: transformar conhecimento
            em novas possibilidades.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. GRID DE PERFIS                            */}
        {/* ============================================= */}

        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >

          {audienceItems.map((item) => {

            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group relative flex h-full
                  flex-col overflow-hidden rounded-xl
                  border border-[#B18C3E]/20
                  bg-linear-to-br from-[#202020]
                  to-[#111111] p-5
                  transition-colors duration-300
                  hover:border-[#B18C3E]/60
                  md:p-6"
              >

                {/* Reflexo metálico superior */}

                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0 h-px
                    bg-linear-to-r from-transparent
                    via-[#B18C3E]/45 to-transparent"
                />

                {/* Ícone do perfil */}

                <div className="mb-5 flex h-12 w-12
                  items-center justify-center rounded-lg
                  border border-[#B18C3E]/25
                  bg-[#B18C3E]/10
                  transition-colors duration-300
                  group-hover:bg-[#B18C3E]/15"
                >

                  <Icon
                    className="h-6 w-6 text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                {/* Categoria */}

                <p className="mb-2 text-[10px]
                  font-semibold uppercase tracking-wider
                  text-[#E7C66A]"
                >
                  {item.category}
                </p>

                {/* Título */}

                <h3 className="font-serif text-xl
                  leading-tight text-[#F2F2F2]
                  md:text-2xl"
                >
                  {item.title}
                </h3>

                {/* Divisor */}

                <div
                  aria-hidden="true"
                  className="my-4 h-px w-10
                    bg-[#B18C3E]/50"
                />

                {/* Descrição */}

                <p className="text-sm leading-relaxed
                  text-[#C5C5C5]"
                >
                  {item.description}
                </p>

              </article>
            );
          })}

        </div>

        {/* ============================================= */}
        {/* 03. PERFIL COMPORTAMENTAL DO ALUNO            */}
        {/* ============================================= */}

        <div className="relative mt-10 overflow-hidden
          rounded-2xl border border-[#B18C3E]/30
          bg-linear-to-br from-[#202020]
          via-[#171717] to-[#111111]
          p-6 md:mt-12 md:p-10"
        >

          {/* Iluminação decorativa */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-20 -top-20 h-72 w-72
              rounded-full bg-[#B18C3E]/5
              blur-[100px]"
          />

          <div className="relative mx-auto flex max-w-5xl
            flex-col items-center gap-6 text-center
            md:flex-row md:items-start md:gap-8
            md:text-left"
          >

            {/* Ícone institucional */}

            <div className="flex h-16 w-16 shrink-0
              items-center justify-center rounded-xl
              border border-[#B18C3E]/25
              bg-[#B18C3E]/10
              md:h-20 md:w-20"
            >

              <GraduationCap
                className="h-8 w-8 text-[#E7C66A]
                  md:h-10 md:w-10"
                aria-hidden="true"
              />

            </div>

            {/* Conteúdo */}

            <div className="min-w-0 flex-1">

              <p className="mb-3 text-[10px]
                font-semibold uppercase tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                O que realmente importa
              </p>

              <h3 className="font-serif text-2xl
                leading-tight tracking-tight
                text-[#F2F2F2] sm:text-3xl"
              >
                Não importa de onde você começa.

                <span className="mt-1 block text-[#E7C66A]">
                  Importa como você evolui.
                </span>

              </h3>

              <p className="mt-4 text-sm leading-relaxed
                text-[#C5C5C5] md:text-base"
              >
                Você não precisa ter experiência prévia
                em química ou metalurgia para iniciar
                seus estudos. A formação foi estruturada
                para apresentar fundamentos e desenvolver
                conhecimentos progressivamente.
              </p>

              <p className="mt-3 text-sm leading-relaxed
                text-[#AFAFAF]"
              >
                Independentemente da sua trajetória
                profissional, valorizamos quatro
                características fundamentais:
              </p>

              {/* Características */}

              <ul className="mt-6 grid grid-cols-1
                gap-3 border-t border-[#B18C3E]/20
                pt-5 text-left sm:grid-cols-2"
              >

                {characteristics.map((item) => (

                  <li
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      className="h-5 w-5 shrink-0
                        text-[#E7C66A]"
                      aria-hidden="true"
                    />

                    <span className="text-sm
                      text-[#C5C5C5]"
                    >
                      {item}
                    </span>

                  </li>

                ))}

              </ul>

            </div>

          </div>

        </div>

        {/* ============================================= */}
        {/* 04. NOTA EDUCACIONAL                          */}
        {/* ============================================= */}

        <p className="mx-auto mt-6 max-w-3xl
          text-center text-xs leading-relaxed
          text-[#AFAFAF] sm:text-sm"
        >
          A ausência de experiência prévia não impede
          o início dos estudos. A execução de atividades
          metalúrgicas exige preparação técnica,
          infraestrutura adequada e atendimento aos
          requisitos ambientais e de segurança aplicáveis.
        </p>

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

export default Audience;
