// src/components/mentoria/Mentoring.jsx

import MentoringCTA from './MentoringCTA';

import {
  MessageCircle,
  MessagesSquare,
  CalendarDays,
  Clock,
  Users,
  Video,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

// ======================================================
// BENEFÍCIOS DO ACOMPANHAMENTO INDIVIDUAL
// ======================================================

const mentoringBenefits = [
  'Esclarecimento de dúvidas sobre os conteúdos estudados',
  'Orientação para compreender os processos metalúrgicos',
  'Apoio na interpretação dos conceitos apresentados',
  'Desenvolvimento da autonomia no aprendizado',
];

// ======================================================
// RECURSOS DE ACOMPANHAMENTO COMPLEMENTARES
// ======================================================

const complementaryResources = [
  {
    icon: Users,
    category: 'Comunidade de alunos',
    title: 'Comunidade Garimpo Urbano',
    highlight: 'Participação vitalícia',
    description:
      'Faça parte do grupo de WhatsApp dos alunos, compartilhe experiências, acompanhe discussões e amplie sua rede de contatos.',
    note:
      'A participação vitalícia no grupo é independente do prazo de atendimento individual com o professor.',
  },
  {
    icon: Video,
    category: 'Experiências compartilhadas',
    title: 'Acervo da Mentoria',
    highlight: 'Encontros gravados',
    description:
      'Acesse as gravações de encontros realizados anteriormente, com discussões, esclarecimentos de dúvidas e experiências compartilhadas.',
    note:
      'Disponível durante o período de acesso à plataforma. Não inclui novos encontros ao vivo em grupo.',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Mentoring = () => {
  return (
    <section
      id="acompanhamento"
      aria-labelledby="mentoring-title"
      className="relative isolate overflow-hidden
        border-b border-[#B18C3E]/20
        bg-[#090909] text-[#F2F2F2]"
    >

      {/* FUNDO INSTITUCIONAL */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_top_center,#292318_0%,#171717_40%,#090909_80%)]"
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

        <div className="mx-auto mb-10 max-w-6xl
          text-center md:mb-14"
        >

          <div className="mb-4 inline-flex items-center gap-3">

            <span className="h-px w-8
              bg-[#B18C3E] sm:w-12"
            />

            <span className="text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              O diferencial da mentoria
            </span>

            <span className="h-px w-8
              bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="mentoring-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Conhecimento para evoluir.

            <span className="mt-2 block bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              Orientação para avançar.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Além de uma formação estruturada, a Mentoria
            Garimpo Urbano oferece acompanhamento
            individual para apoiar sua jornada
            de aprendizagem.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. PAINEL PRINCIPAL DE MENTORIA INDIVIDUAL   */}
        {/* ============================================= */}

        <article className="relative overflow-hidden
          rounded-2xl border border-[#B18C3E]/45
          bg-linear-to-br from-[#25231E]
          via-[#191919] to-[#111111]
          p-6 shadow-xl shadow-black/30
          sm:p-8 lg:p-10"
        >

          {/* Reflexo metálico superior */}

          <div
            aria-hidden="true"
            className="absolute inset-x-12 top-0 h-px
              bg-linear-to-r from-transparent
              via-[#E7C66A]/70 to-transparent"
          />

          {/* Iluminação decorativa */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-20 -top-20 h-96 w-96
              rounded-full bg-[#B18C3E]/5 blur-[120px]"
          />

          <div className="relative grid grid-cols-1
            items-center gap-8
            lg:grid-cols-[1.3fr_0.7fr]
            lg:gap-12"
          >

            {/* ========================================= */}
            {/* COLUNA ESQUERDA: PROPOSTA DE VALOR        */}
            {/* ========================================= */}

            <div>

              <div className="mb-6 flex flex-col
                items-center gap-4 text-center
                sm:flex-row sm:text-left"
              >

                <div className="flex h-16 w-16
                  shrink-0 items-center justify-center
                  rounded-xl border
                  border-[#B18C3E]/35
                  bg-[#B18C3E]/10"
                >

                  <MessagesSquare
                    className="h-8 w-8 text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="mb-2 text-[10px]
                    font-semibold uppercase
                    tracking-[0.18em]
                    text-[#E7C66A] sm:text-xs"
                  >
                    Acompanhamento individual
                  </p>

                  <h3 className="font-serif text-2xl
                    leading-tight tracking-tight
                    sm:text-3xl"
                  >
                    Orientação direta com o{' '}

                    <span className="text-[#E7C66A]">
                      Professor Goulart.
                    </span>

                  </h3>

                </div>

              </div>

              <div className="space-y-4 text-sm
                leading-relaxed text-[#C5C5C5]
                md:text-base"
              >

                <p>
                  Durante sua jornada de estudos,
                  é natural que surjam dúvidas,
                  questionamentos e a necessidade de
                  compreender melhor determinados conceitos.
                </p>

                <p>
                  Na Mentoria Garimpo Urbano, você conta
                  com um canal de atendimento privado
                  pelo WhatsApp com o professor,
                  dedicado às questões relacionadas
                  aos conteúdos da formação.
                </p>

              </div>

              {/* Benefícios do acompanhamento */}

              <ul className="mt-6 space-y-3
                border-t border-[#B18C3E]/20 pt-6"
              >

                {mentoringBenefits.map((benefit) => (

                  <li
                    key={benefit}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      className="mt-0.5 h-5 w-5
                        shrink-0 text-[#E7C66A]"
                      aria-hidden="true"
                    />

                    <span className="text-sm
                      leading-relaxed text-[#C5C5C5]"
                    >
                      {benefit}
                    </span>

                  </li>

                ))}

              </ul>

            </div>

            {/* ========================================= */}
            {/* COLUNA DIREITA: CONDIÇÕES DO ATENDIMENTO  */}
            {/* ========================================= */}

            <div className="grid grid-cols-1
              gap-3 sm:grid-cols-2 lg:grid-cols-1"
            >

              {/* Prazo de acompanhamento */}

              <div className="flex items-center
                gap-4 rounded-xl border
                border-[#B18C3E]/25
                bg-[#090909]/50 p-5"
              >

                <div className="flex h-12 w-12
                  shrink-0 items-center justify-center
                  rounded-lg border
                  border-[#B18C3E]/25
                  bg-[#B18C3E]/10"
                >

                  <CalendarDays
                    className="h-6 w-6 text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="font-serif text-3xl
                    leading-tight text-[#E7C66A]"
                  >
                    12 meses
                  </p>

                  <p className="mt-1 text-xs
                    leading-relaxed text-[#C5C5C5]"
                  >
                    Atendimento individual
                  </p>

                </div>

              </div>

              {/* Prazo máximo de resposta */}

              <div className="flex items-center
                gap-4 rounded-xl border
                border-[#B18C3E]/25
                bg-[#090909]/50 p-5"
              >

                <div className="flex h-12 w-12
                  shrink-0 items-center justify-center
                  rounded-lg border
                  border-[#B18C3E]/25
                  bg-[#B18C3E]/10"
                >

                  <Clock
                    className="h-6 w-6 text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="font-serif text-3xl
                    leading-tight text-[#E7C66A]"
                  >
                    3 dias úteis
                  </p>

                  <p className="mt-1 text-xs
                    leading-relaxed text-[#C5C5C5]"
                  >
                    Prazo máximo de resposta
                  </p>

                </div>

              </div>

              {/* Canal de atendimento */}

              <div className="flex items-center
                gap-4 rounded-xl border
                border-[#B18C3E]/25
                bg-[#090909]/50 p-5
                sm:col-span-2 lg:col-span-1"
              >

                <div className="flex h-12 w-12
                  shrink-0 items-center justify-center
                  rounded-lg border
                  border-[#B18C3E]/25
                  bg-[#B18C3E]/10"
                >

                  <MessageCircle
                    className="h-6 w-6 text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <p className="font-serif text-2xl
                    leading-tight text-[#E7C66A]"
                  >
                    WhatsApp
                  </p>

                  <p className="mt-1 text-xs
                    leading-relaxed text-[#C5C5C5]"
                  >
                    Canal privado com o professor
                  </p>

                </div>

              </div>

            </div>

          </div>

        </article>

        {/* ============================================= */}
        {/* 03. COMUNIDADE E ACERVO                      */}
        {/* ============================================= */}

        <div className="mt-5 grid grid-cols-1 gap-5
          md:grid-cols-2"
        >

          {complementaryResources.map((resource) => {

            const Icon = resource.icon;

            return (
              <article
                key={resource.title}
                className="relative flex h-full flex-col
                  overflow-hidden rounded-xl
                  border border-[#B18C3E]/25
                  bg-linear-to-br from-[#202020]
                  to-[#111111] p-6
                  transition-colors duration-300
                  hover:border-[#B18C3E]/60 md:p-8"
              >

                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 top-0 h-px
                    bg-linear-to-r from-transparent
                    via-[#B18C3E]/45 to-transparent"
                />

                {/* Identificação do recurso */}

                <div className="mb-5 flex
                  items-start gap-4"
                >

                  <div className="flex h-12 w-12
                    shrink-0 items-center justify-center
                    rounded-lg border
                    border-[#B18C3E]/25
                    bg-[#B18C3E]/10"
                  >

                    <Icon
                      className="h-6 w-6 text-[#E7C66A]"
                      aria-hidden="true"
                    />

                  </div>

                  <div>

                    <p className="mb-2 text-[10px]
                      font-semibold uppercase
                      tracking-wider text-[#E7C66A]"
                    >
                      {resource.category}
                    </p>

                    <h3 className="font-serif text-xl
                      leading-tight text-[#F2F2F2]
                      sm:text-2xl"
                    >
                      {resource.title}
                    </h3>

                  </div>

                </div>

                {/* Benefício principal */}

                <p className="font-serif text-xl
                  text-[#E7C66A] sm:text-2xl"
                >
                  {resource.highlight}
                </p>

                <p className="mb-5 mt-3 text-sm
                  leading-relaxed text-[#C5C5C5]"
                >
                  {resource.description}
                </p>

                {/* Condições do benefício */}

                <div className="mt-auto border-t
                  border-[#B18C3E]/20 pt-4"
                >

                  <p className="text-xs leading-relaxed
                    text-[#AFAFAF]"
                  >
                    {resource.note}
                  </p>

                </div>

              </article>
            );
          })}

        </div>

        {/* ============================================= */}
        {/* 04. PRINCÍPIO DO ACOMPANHAMENTO               */}
        {/* ============================================= */}

        <div className="mx-auto mt-10 max-w-4xl
          text-center md:mt-14"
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
            Aprenda no seu ritmo.{' '}

            <span className="text-[#E7C66A]">
              Avance com orientação.
            </span>

          </h3>

          <p className="mx-auto mt-4 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            O acompanhamento individual tem como
            propósito apoiar sua aprendizagem,
            esclarecer dúvidas e contribuir para
            que você desenvolva progressivamente
            sua autonomia.
          </p>

          {/* CTA de acompanhamento individual */}

          <div className="mt-7 flex justify-center">

            <MentoringCTA
              label="QUERO PARTICIPAR DA MENTORIA"
              href="#oferta"
              source="mentoring"
              variant="primary"
            />

          </div>

        </div>

        {/* ============================================= */}
        {/* 05. ESCOPO DA ORIENTAÇÃO EDUCACIONAL          */}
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
            O acompanhamento possui finalidade
            educacional e não substitui avaliações
            técnicas presenciais, supervisão
            profissional, serviços de emergência
            ou autorizações necessárias à execução
            de atividades metalúrgicas.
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

export default Mentoring;
