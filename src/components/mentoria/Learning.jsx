// src/components/mentoria/Learning.jsx

"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import MentoringCTA from './MentoringCTA';

import {
  Compass,
  Brain,
  Lightbulb,
  TrendingUp,
  FlaskConical,
  Cpu,
  Gem,
  BriefcaseBusiness,
  Video,
  BookOpen,
  GraduationCap,
  Library,
  NotebookPen,
  CalendarDays,
  PlayCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from 'lucide-react';

// ======================================================
// CONFIGURAÇÕES
// ======================================================

// Altere para true após adicionar as 13 capas.
const SHOW_MODULE_COVERS = true;

const MODULE_COVER_PATH = '/mgu/modulos';

// ======================================================
// ESTRUTURA EDUCACIONAL DA MGU
// ======================================================

const learningModules = [
  {
    number: '01',
    icon: Compass,
    title: 'Boas-vindas e Orientações',
    category: 'Introdução à formação',
    description:
      'Conheça a proposta educacional, os recursos disponíveis e as orientações para organizar sua jornada de aprendizagem.',
    topics: [
      'Apresentação da formação',
      'Conhecendo o professor',
      'Orientações para os estudos',
      'Prazo de acesso e certificação',
    ],
  },
  {
    number: '02',
    icon: Brain,
    title: 'Metodologia e Autonomia Profissional',
    category: 'Aprender a aprender',
    description:
      'Desenvolva uma postura de aprendizagem orientada à compreensão dos processos e à autonomia profissional.',
    topics: [
      'Compreensão dos processos',
      'Controle da ansiedade no aprendizado',
      'Desenvolvimento da autonomia',
    ],
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Mentalidade e Perfil Empreendedor',
    category: 'Desenvolvimento comportamental',
    description:
      'Reflita sobre comportamentos, características pessoais e atitudes relacionadas ao desenvolvimento empreendedor.',
    topics: [
      'Mentalidade empreendedora',
      'Influências do ambiente',
      'Características do comportamento empreendedor',
      'Perfil comportamental',
    ],
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Mercado e Oportunidades',
    category: 'Visão de mercado',
    description:
      'Conheça o universo do Garimpo Urbano e as possibilidades de atuação na cadeia de reaproveitamento de materiais.',
    topics: [
      'O conceito de Garimpo Urbano',
      'Possibilidades de atuação',
      'Referências históricas de preços',
    ],
  },
  {
    number: '05',
    icon: FlaskConical,
    title: 'Fundamentos de Química e Metalurgia',
    category: 'Fundamentação científica',
    description:
      'Compreenda os princípios científicos que fundamentam os processos de recuperação e refino de metais.',
    topics: [
      'Estrutura atômica, molecular e cristalina',
      'Reações de oxidação e redução',
      'Ácidos, bases, sais e pH',
      'Precipitação e reatividade',
      'Fundamentos dos processos metalúrgicos',
    ],
  },
  {
    number: '06',
    icon: Cpu,
    title: 'Identificação e Seleção de Sucatas Eletrônicas',
    category: 'Conhecimento dos materiais',
    description:
      'Aprenda a reconhecer componentes eletrônicos e compreender o potencial econômico dos diferentes materiais.',
    topics: [
      'Identificação de sucatas eletrônicas',
      'Seleção de componentes',
      'Materiais de interesse econômico',
      'Referências para classificação de sucatas',
    ],
  },
  {
    number: '07',
    icon: Gem,
    title: 'Recuperação e Refino de Metais Preciosos',
    category: 'Especialização técnica',
    description:
      'Estude os processos metalúrgicos relacionados à recuperação e ao refino de metais preciosos provenientes de diferentes materiais.',
    topics: [
      'Fundamentos da recuperação de ouro e prata',
      'Estudo dos metais do grupo da platina',
      'Recuperação de metais de resíduos eletrônicos',
      'Processos aplicados a diferentes matérias-primas',
      'Equipamentos e infraestrutura',
      'Segurança e gerenciamento de resíduos',
    ],
  },
  {
    number: '08',
    icon: BriefcaseBusiness,
    title: 'Inteligência Emocional e Gestão de Negócios',
    category: 'Desenvolvimento empreendedor',
    description:
      'Amplie sua visão profissional por meio de conhecimentos relacionados ao desenvolvimento pessoal, planejamento e gestão.',
    topics: [
      'Inteligência emocional',
      'Desenvolvimento pessoal',
      'Planejamento de negócios',
      'Organização e gestão',
      'Visão comercial e empreendedora',
    ],
  },
  {
    number: '09',
    icon: Video,
    title: 'Acervo de Encontros da Mentoria',
    category: 'Experiências compartilhadas',
    description:
      'Explore as gravações de encontros realizados anteriormente na Mentoria Garimpo Urbano.',
    topics: [
      'Encontros anteriores gravados',
      'Discussões e esclarecimentos de dúvidas',
      'Experiências compartilhadas',
    ],
  },
  {
    number: '10',
    icon: BookOpen,
    title: 'Biblioteca Técnica - Livro Digital Garimpo Urbano',
    category: 'Material complementar',
    description:
      'Aprofunde seus estudos com o Guia Definitivo do Garimpo Urbano.',
    topics: [
      'Livro digital',
      'Material de consulta',
      'Complementação dos estudos',
    ],
  },
  {
    number: '11',
    icon: GraduationCap,
    title: 'Biblioteca Científica - Pesquisa Acadêmica do Professor',
    category: 'Referência acadêmica',
    description:
      'Conheça a pesquisa acadêmica desenvolvida pelo Professor Goulart na área de processos metalúrgicos.',
    topics: [
      'Trabalho acadêmico do professor',
      'Fundamentação científica',
      'Leitura complementar',
    ],
  },
  {
    number: '12',
    icon: Library,
    title: 'Biblioteca Empreendedora',
    category: 'Desenvolvimento profissional',
    description:
      'Amplie sua visão empreendedora por meio de materiais complementares de leitura.',
    topics: [
      'Mentalidade empreendedora',
      'Desenvolvimento profissional',
      'Reflexão sobre negócios',
    ],
  },
  {
    number: '13',
    icon: NotebookPen,
    title: 'Diário de Bordo - Desenvolvimento Pessoal e Profissional',
    category: 'Organização da aprendizagem',
    description:
      'Organize suas reflexões, acompanhe seu desenvolvimento e registre sua jornada de aprendizagem.',
    topics: [
      'Registro de aprendizados',
      'Reflexões pessoais e profissionais',
      'Organização de objetivos',
    ],
  },
];

// ======================================================
// INDICADORES DA FORMAÇÃO
// ======================================================

const indicators = [
  {
    icon: BookOpen,
    value: '13',
    description: 'Módulos de formação',
  },
  {
    icon: CalendarDays,
    value: '365 dias',
    description: 'Acesso à plataforma',
  },
  {
    icon: PlayCircle,
    value: 'Online',
    description: 'Aulas gravadas',
  },
];

// ======================================================
// COMPONENTE: CARD INDIVIDUAL DO MÓDULO
// ======================================================

const ModuleCard = ({ module }) => {
  const Icon = module.icon;

  return (
    <article
      className="group relative overflow-hidden
        rounded-xl border border-[#B18C3E]/25
        bg-linear-to-br from-[#202020] to-[#111111]
        p-3 transition-colors duration-300
        hover:border-[#B18C3E]/60 sm:p-2"
    >

      {/* Reflexo metálico superior */}

      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/45 to-transparent"
      />

      {/* Layout horizontal no mobile e vertical no desktop */}

      <div className="grid grid-cols-[96px_minmax(0,1fr)]
        items-center gap-4 sm:grid-cols-1 sm:gap-0"
      >

        {/* ============================================= */}
        {/* CAPA DO MÓDULO                               */}
        {/* ============================================= */}

        <div className="relative aspect-video w-full
          overflow-hidden rounded-lg border
          border-[#B18C3E]/15 bg-[#090909]"
        >

          {SHOW_MODULE_COVERS ? (

            <Image
              src={`${MODULE_COVER_PATH}/modulo-${module.number}.webp`}
              alt={`Capa do módulo ${module.number}: ${module.title}`}
              fill
              sizes="(max-width: 639px) 96px,
                (max-width: 1023px) 45vw,
                300px"
              className="object-contain"
              loading="lazy"
            />

          ) : (

            /* Representação temporária sem as capas */

            <div className="absolute inset-0 flex flex-col
              items-center justify-center gap-2
              bg-[radial-gradient(ellipse_at_center,#352B18_0%,#171717_50%,#090909_100%)]
              p-2 text-center sm:gap-4 sm:p-5"
            >

              <span className="text-[8px] font-semibold
                uppercase tracking-widest
                text-[#E7C66A] sm:text-xs"
              >
                Módulo {module.number}
              </span>

              <Icon
                className="h-8 w-8 text-[#E7C66A]
                  sm:h-16 sm:w-16"
                aria-hidden="true"
              />

              <div className="h-px w-8 bg-[#B18C3E]/50
                sm:w-12"
              />

              <p className="hidden font-serif text-lg
                leading-tight text-[#F2F2F2] sm:block"
              >
                {module.title}
              </p>

            </div>

          )}

        </div>

        {/* ============================================= */}
        {/* IDENTIFICAÇÃO DO MÓDULO                      */}
        {/* ============================================= */}

        <div className="min-w-0 sm:px-3 sm:pt-4
          sm:pb-3"
        >

          <p className="mb-2 text-[9px] font-semibold
            uppercase tracking-wider
            text-[#E7C66A] sm:text-[10px]"
          >
            Módulo {module.number}
          </p>

          <h4 className="font-serif text-base
            leading-tight text-[#F2F2F2]
            sm:text-lg xl:text-xl"
          >
            {module.title}
          </h4>

          <p className="mt-2 text-[11px]
            leading-relaxed text-[#AFAFAF] sm:text-xs"
          >
            {module.category}
          </p>

        </div>

      </div>

      {/* =============================================== */}
      {/* CONTEÚDO EXPANSÍVEL                             */}
      {/* =============================================== */}

      <details className="group/details mt-3 border-t
        border-[#B18C3E]/20 sm:mx-3 sm:mb-2"
      >

        <summary
          className="flex min-h-11 cursor-pointer
            list-none items-center justify-between
            gap-2 rounded-md py-3 text-xs
            font-semibold text-[#E7C66A]
            transition-colors hover:text-[#F4DEA0]
            focus-visible:outline-2
            focus-visible:outline-[#E7C66A]
            [&::-webkit-details-marker]:hidden"
        >

          <span>Conhecer conteúdo</span>

          <ChevronDown
            className="h-4 w-4 shrink-0
              transition-transform duration-300
              group-open/details:rotate-180
              motion-reduce:transition-none"
            aria-hidden="true"
          />

        </summary>

        <div className="pb-4">

          <p className="text-sm leading-relaxed
            text-[#C5C5C5]"
          >
            {module.description}
          </p>

          <p className="mb-3 mt-5 text-[10px]
            font-semibold uppercase tracking-wider
            text-[#E7C66A]"
          >
            Principais temas
          </p>

          <ul className="space-y-2">

            {module.topics.map((topic) => (

              <li
                key={topic}
                className="flex items-start gap-2"
              >

                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0
                    rounded-full bg-[#B18C3E]"
                />

                <span className="text-xs leading-relaxed
                  text-[#C5C5C5]"
                >
                  {topic}
                </span>

              </li>

            ))}

          </ul>

        </div>

      </details>

    </article>
  );
};

// ======================================================
// COMPONENTE: GRUPO DE MÓDULOS
// ======================================================

const ModuleGroup = ({
  title,
  subtitle,
  modules,
  gridClassName,
}) => {
  return (
    <div>

      <div className="mb-6">

        <h3 className="font-serif text-2xl
          leading-tight text-[#F2F2F2] sm:text-3xl"
        >
          {title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed
          text-[#AFAFAF]"
        >
          {subtitle}
        </p>

        <div className="mt-4 h-px w-14
          bg-[#B18C3E]"
        />

      </div>

      <div className={`grid grid-cols-1 items-start
        gap-4 sm:grid-cols-2 ${gridClassName}`}
      >

        {modules.map((module) => (

          <ModuleCard
            key={module.number}
            module={module}
          />

        ))}

      </div>

    </div>
  );
};

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Learning = () => {

  const [showAll, setShowAll] = useState(false);

  const catalogHeadingRef = useRef(null);

  // Módulos 05, 06, 07 e 08.

  const featuredModules = learningModules.slice(4, 8);

  const mainModules = learningModules.slice(0, 8);

  const complementaryModules = learningModules.slice(8);

  const handleToggleModules = () => {

    if (showAll) {
      setShowAll(false);

      catalogHeadingRef.current?.focus({
        preventScroll: true,
      });

      catalogHeadingRef.current?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });

      return;
    }

    setShowAll(true);
  };

  return (
    <section
      id="conteudo"
      aria-labelledby="learning-title"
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
          -z-10 bg-[radial-gradient(ellipse_at_top_center,#252117_0%,#171717_35%,#090909_80%)]"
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

        <div className="mx-auto mb-9 max-w-5xl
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
              Estrutura educacional
            </span>

            <span className="h-px w-8
              bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="learning-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Uma jornada completa de{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              aprendizagem.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Dos fundamentos científicos ao desenvolvimento
            técnico e empreendedor, uma formação organizada
            para ampliar progressivamente sua compreensão
            do Garimpo Urbano.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. INDICADORES DA FORMAÇÃO                   */}
        {/* ============================================= */}

        <div className="grid grid-cols-3
          gap-2 sm:gap-4"
        >

          {indicators.map((indicator) => {

            const Icon = indicator.icon;

            return (
              <div
                key={indicator.description}
                className="flex flex-col items-center
                  justify-center gap-2 rounded-xl
                  border border-[#B18C3E]/20
                  bg-linear-to-br from-[#202020]
                  to-[#111111] px-2 py-4 text-center
                  sm:p-5 lg:flex-row lg:gap-4
                  lg:text-left"
              >

                <div className="flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-lg border
                  border-[#B18C3E]/20
                  bg-[#B18C3E]/10 sm:h-12 sm:w-12"
                >

                  <Icon
                    className="h-5 w-5 text-[#E7C66A]
                      sm:h-6 sm:w-6"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="font-serif text-lg
                    leading-tight text-[#E7C66A]
                    sm:text-2xl"
                  >
                    {indicator.value}
                  </p>

                  <p className="mt-1 text-[10px]
                    leading-relaxed text-[#C5C5C5]
                    sm:text-xs"
                  >
                    {indicator.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

        {/* ============================================= */}
        {/* DIVISOR                                       */}
        {/* ============================================= */}

        <div
          aria-hidden="true"
          className="my-9 h-px bg-linear-to-r
            from-transparent via-[#B18C3E]/30
            to-transparent md:my-12"
        />

        {/* ============================================= */}
        {/* 03. CATÁLOGO EDUCACIONAL                      */}
        {/* ============================================= */}

        <div
          id="catalogo-modulos"
          ref={catalogHeadingRef}
          tabIndex={-1}
          className="scroll-mt-24"
        >

          {showAll ? (

            <div className="space-y-12">

              {/* Módulos principais */}

              <ModuleGroup
                title="Jornada principal de aprendizagem"
                subtitle="Módulos 01 a 08: desenvolvimento técnico, científico e empreendedor."
                modules={mainModules}
                gridClassName="lg:grid-cols-4"
              />

              {/* Acervo e materiais complementares */}

              <ModuleGroup
                title="Acervo e bibliotecas educacionais"
                subtitle="Módulos 09 a 13: encontros gravados, materiais de estudo e desenvolvimento pessoal."
                modules={complementaryModules}
                gridClassName="lg:grid-cols-3 xl:grid-cols-5"
              />

            </div>

          ) : (

            <ModuleGroup
              title="Destaques da formação"
              subtitle="Conheça alguns dos principais módulos da sua jornada educacional."
              modules={featuredModules}
              gridClassName="lg:grid-cols-4"
            />

          )}

        </div>

        {/* ============================================= */}
        {/* 04. CONTROLE DE EXPANSÃO                      */}
        {/* ============================================= */}

        <div className="mt-8 flex flex-col
          items-center gap-3"
        >

          <button
            type="button"
            onClick={handleToggleModules}
            aria-expanded={showAll}
            aria-controls="catalogo-modulos"
            className="inline-flex min-h-12
              items-center justify-center gap-3
              rounded-lg border
              border-[#B18C3E]/60
              bg-[#171717] px-6 py-3
              text-sm font-semibold text-[#E7C66A]
              transition-colors duration-300
              hover:border-[#E7C66A]
              hover:bg-[#252117]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#E7C66A]"
          >

            {showAll ? (

              <>
                Mostrar apenas os destaques

                <ChevronUp
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </>

            ) : (

              <>
                Explorar os 13 módulos

                <ChevronDown
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </>

            )}

          </button>

          <p className="text-center text-xs
            text-[#AFAFAF]"
          >
            Selecione um módulo para conhecer
            seus principais temas.
          </p>

        </div>

        {/* ============================================= */}
        {/* 05. ATUALIZAÇÕES DO TREINAMENTO               */}
        {/* ============================================= */}

        <div className="mt-10 flex flex-col items-center
          gap-4 rounded-xl border
          border-[#B18C3E]/25
          bg-linear-to-br from-[#202020]
          to-[#111111] p-6 text-center
          sm:flex-row sm:text-left md:p-8"
        >

          <div className="flex h-14 w-14 shrink-0
            items-center justify-center
            rounded-xl border
            border-[#B18C3E]/25
            bg-[#B18C3E]/10"
          >

            <BookOpen
              className="h-7 w-7 text-[#E7C66A]"
              aria-hidden="true"
            />

          </div>

          <div>

            <h3 className="font-serif text-xl
              text-[#E7C66A] sm:text-2xl"
            >
              Uma formação em evolução.
            </h3>

            <p className="mt-2 text-sm
              leading-relaxed text-[#C5C5C5]"
            >
              As atualizações do treinamento disponibilizadas
              durante seu período de acesso estão incluídas
              na Mentoria Garimpo Urbano.
            </p>

          </div>

          {/* CTA de formação */}

        </div>

        <div className="my-8 flex flex-col items-center gap-4 text-center md:my-10">

          <MentoringCTA
            label="QUERO TER ACESSO À FORMAÇÃO"
            href="#oferta"
            source="learning"
            variant="primary"
          />

          <p className="text-xs leading-relaxed text-[#AFAFAF]">
            13 módulos · 365 dias de acesso · Atualizações incluídas
          </p>

        </div>

        {/* ============================================= */}
        {/* 06. RESPONSABILIDADE TÉCNICA                  */}
        {/* ============================================= */}

        <div className="mt-5 flex items-start
          gap-3 rounded-lg border
          border-[#B18C3E]/15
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
            A formação possui finalidade educacional.
            A execução de processos metalúrgicos exige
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

export default Learning;
