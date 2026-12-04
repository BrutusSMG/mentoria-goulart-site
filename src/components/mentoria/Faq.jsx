// src/components/mentoria/Faq.jsx

"use client";

import { useState } from 'react';
import MentoringCTA from './MentoringCTA';

import {
  HelpCircle,
  ChevronDown,
  BookOpen,
  MonitorPlay,
  MessagesSquare,
  CreditCard,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

// ======================================================
// CATEGORIAS E PERGUNTAS FREQUENTES
// ======================================================

const faqCategories = [
  {
    id: 'aprendizagem',
    label: 'Aprendizagem',
    icon: BookOpen,
    items: [
      {
        question: 'Preciso ter conhecimento prévio em química ou metalurgia?',
        answer:
          'Não. A formação foi estruturada para apresentar os fundamentos científicos e desenvolver seus conhecimentos progressivamente. Você pode iniciar os estudos mesmo sem experiência prévia. A execução de processos metalúrgicos, entretanto, exige preparação técnica, infraestrutura adequada e atendimento aos requisitos de segurança.',
      },
      {
        question: 'Preciso montar um laboratório para começar?',
        answer:
          'Não é necessário possuir um laboratório para iniciar os estudos. Existem diferentes possibilidades de atuação no Garimpo Urbano, como coleta, seleção e comercialização de materiais. A recuperação e o refino de metais exigem infraestrutura específica, avaliação de riscos e atendimento aos requisitos legais, ambientais e de segurança.',
      },
      {
        question: 'Posso desenvolver um negócio com esse conhecimento?',
        answer:
          'A formação aborda diferentes possibilidades de atuação no Garimpo Urbano, além de conteúdos relacionados ao planejamento, à gestão e ao desenvolvimento empreendedor. A viabilidade de um negócio depende de fatores como mercado, investimento, custos, preparação técnica e condições de operação. Não há garantia de resultados financeiros.',
      },
      {
        question: 'Qual é a metodologia de aprendizagem?',
        answer:
          'Nossa proposta educacional está organizada em seis etapas: conhecer, registrar, compreender, consolidar, esclarecer e aplicar. O objetivo é desenvolver sua capacidade de compreender os processos e tomar decisões fundamentadas, em vez de apenas reproduzir procedimentos.',
      },
    ],
  },

  {
    id: 'acesso',
    label: 'Acesso e conteúdo',
    icon: MonitorPlay,
    items: [
      {
        question: 'Como terei acesso à Mentoria Garimpo Urbano?',
        answer:
          'Após a confirmação do pagamento, você receberá por e-mail as instruções para acessar a plataforma educacional da Hotmart. Os conteúdos estarão disponíveis conforme o cronograma de liberação da formação.',
      },
      {
        question: 'Por quanto tempo terei acesso à plataforma?',
        answer:
          'Você terá 365 dias de acesso à plataforma educacional, contados a partir da confirmação da compra, respeitando o cronograma de disponibilização dos conteúdos. Durante esse período, poderá estudar e revisar as aulas disponíveis no seu próprio ritmo.',
      },
      {
        question: 'As aulas são ao vivo ou gravadas?',
        answer:
          'A formação é composta por aulas gravadas, permitindo que você organize seus estudos conforme sua disponibilidade. Também está incluído o acervo de encontros realizados anteriormente. A inscrição não contempla novos encontros ao vivo em grupo.',
      },
      {
        question: 'Receberei atualizações do treinamento?',
        answer:
          'Sim. As atualizações do treinamento disponibilizadas durante seu período de acesso à plataforma estão incluídas na formação, sem cobrança adicional.',
      },
    ],
  },

  {
    id: 'mentoria',
    label: 'Mentoria e comunidade',
    icon: MessagesSquare,
    items: [
      {
        question: 'Como funciona a mentoria individual?',
        answer:
          'Você terá 12 meses de atendimento privado pelo WhatsApp com o Professor Goulart, para esclarecimento de dúvidas e orientação relacionados aos conteúdos da formação. O acompanhamento possui finalidade educacional e não substitui supervisão técnica presencial ou atendimento de emergência.',
      },
      {
        question: 'Qual é o prazo de resposta do professor?',
        answer:
          'O prazo máximo de resposta no atendimento individual é de 3 dias úteis. Esse canal é destinado ao esclarecimento de dúvidas relacionadas aos conteúdos estudados durante o período de acompanhamento.',
      },
      {
        question: 'O acesso à comunidade de alunos é vitalício?',
        answer:
          'Sim. A participação no grupo de WhatsApp da comunidade Garimpo Urbano é vitalícia e independente do prazo de acesso à plataforma ou do atendimento individual com o professor. O encerramento desses períodos não implica o encerramento da sua participação na comunidade.',
      },
    ],
  },

  {
    id: 'inscricao',
    label: 'Inscrição e certificação',
    icon: CreditCard,
    items: [
      {
        question: 'Quais são as formas de pagamento?',
        answer:
          'A compra é processada pela Hotmart. As formas de pagamento e as condições de parcelamento disponíveis para sua inscrição serão apresentadas no checkout, antes da confirmação da compra.',
      },
      {
        question: 'Como funciona a garantia de 7 dias?',
        answer:
          'Caso decida não continuar com a formação, você poderá solicitar o reembolso integral da compra dentro do prazo de garantia de 7 dias, conforme as condições apresentadas no checkout. A solicitação pode ser realizada diretamente pela plataforma de reembolsos da Hotmart.',
        link: {
          href: 'https://refund.hotmart.com/',
          label: 'Plataforma de reembolsos da Hotmart',
        },
      },
      {
        question: 'Receberei um certificado de conclusão?',
        answer:
          'Ao concluir a formação e atender aos critérios de emissão, você poderá obter seu certificado digital de conclusão da Mentoria Garimpo Urbano. O documento possui finalidade educacional, corresponde à conclusão de curso livre e não confere habilitação profissional regulamentada, licença de operação ou comprovação de competência prática.',
      },
    ],
  },
];

// ======================================================
// COMPONENTE INDIVIDUAL DO ACORDEÃO
// ======================================================

const FaqItem = ({ item, id, isOpen, onToggle }) => {
  const buttonId = `faq-button-${id}`;
  const answerId = `faq-answer-${id}`;

  return (
    <div
      className={`overflow-hidden rounded-xl border
        bg-linear-to-br from-[#1D1D1D] to-[#141414]
        transition-colors duration-300
        ${
          isOpen
            ? 'border-[#B18C3E]/60'
            : 'border-[#B18C3E]/20 hover:border-[#B18C3E]/40'
        }`}
    >

      {/* Pergunta */}

      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={onToggle}
          className="flex w-full cursor-pointer
            items-center justify-between gap-4
            px-5 py-5 text-left
            focus-visible:outline-2
            focus-visible:outline-offset-[-3px]
            focus-visible:outline-[#E7C66A]
            sm:px-6"
        >

          <span
            className={`font-serif text-base
              leading-relaxed sm:text-xl
              ${
                isOpen
                  ? 'text-[#E7C66A]'
                  : 'text-[#F2F2F2]'
              }`}
          >
            {item.question}
          </span>

          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 shrink-0
              text-[#E7C66A]
              transition-transform duration-300
              motion-reduce:transition-none
              ${isOpen ? 'rotate-180' : ''}`}
          />

        </button>
      </h3>

      {/* Resposta */}

      <div
        id={answerId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="px-5 pb-6 sm:px-6"
      >

        <div className="mb-4 h-px w-full
          bg-linear-to-r from-[#B18C3E]/40
          to-transparent"
        />

        <p className="text-sm leading-relaxed
          text-[#C5C5C5] sm:text-base"
        >
          {item.answer}
        </p>

        {item.link && (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center
              gap-2 text-sm text-[#E7C66A]
              underline underline-offset-4
              hover:text-[#F4DEA0]
              focus-visible:outline-2
              focus-visible:outline-[#E7C66A]"
          >
            {item.link.label}

            <ArrowRight
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />

          </a>
        )}

      </div>

    </div>
  );
};

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Faq = () => {

  const [activeCategory, setActiveCategory] =
    useState('aprendizagem');

  const [openIndex, setOpenIndex] =
    useState(null);

  const currentCategory = faqCategories.find(
    (category) => category.id === activeCategory
  );

  function handleCategoryChange(categoryId) {
    setActiveCategory(categoryId);
    setOpenIndex(null);
  }

  function handleToggle(index) {
    setOpenIndex((previousIndex) =>
      previousIndex === index ? null : index
    );
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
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
          bg-[radial-gradient(ellipse_at_top_center,#292318_0%,#171717_40%,#090909_85%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 py-14
        sm:px-8 md:py-20"
      >

        {/* ============================================= */}
        {/* 01. CABEÇALHO DA SEÇÃO                        */}
        {/* ============================================= */}

        <div className="mx-auto mb-10 max-w-5xl
          text-center md:mb-12"
        >

          <div className="mx-auto mb-6 flex
            h-14 w-14 items-center justify-center
            rounded-xl border
            border-[#B18C3E]/30
            bg-[#B18C3E]/10"
          >

            <HelpCircle
              className="h-7 w-7 text-[#E7C66A]"
              aria-hidden="true"
            />

          </div>

          <div className="mb-4 inline-flex
            items-center gap-3"
          >

            <span
              aria-hidden="true"
              className="h-px w-8
                bg-[#B18C3E] sm:w-12"
            />

            <span className="text-[10px]
              font-semibold uppercase
              tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Perguntas frequentes
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8
                bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="faq-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Esclareça suas dúvidas.{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text
              text-transparent"
            >
              Decida com confiança.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed
            text-[#C5C5C5] md:text-base"
          >
            Conheça os detalhes da formação,
            do acompanhamento individual
            e das condições de inscrição
            antes de iniciar sua jornada.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. SELETOR DE CATEGORIAS                     */}
        {/* ============================================= */}

        <div className="mx-auto max-w-5xl">

          <div
            role="group"
            aria-label="Categorias de perguntas frequentes"
            className="mb-8 grid grid-cols-2
              gap-2 sm:gap-3 lg:grid-cols-4"
          >

            {faqCategories.map((category) => {

              const Icon = category.icon;

              const isActive =
                activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    handleCategoryChange(category.id)
                  }
                  className={`flex min-w-0
                    cursor-pointer flex-col
                    items-center justify-center
                    gap-2 rounded-xl border
                    px-3 py-4 text-center
                    transition-colors duration-300
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#E7C66A]
                    sm:flex-row sm:gap-3
                    ${
                      isActive
                        ? 'border-[#B18C3E]/70 bg-[#B18C3E]/12 text-[#E7C66A]'
                        : 'border-[#B18C3E]/20 bg-[#171717] text-[#AFAFAF] hover:border-[#B18C3E]/40 hover:text-[#E7C66A]'
                    }`}
                >

                  <Icon
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />

                  <span className="text-xs
                    font-semibold leading-relaxed
                    sm:text-sm"
                  >
                    {category.label}
                  </span>

                </button>
              );
            })}

          </div>

          {/* Identificação da categoria ativa */}

          <div className="mb-4 flex flex-wrap
            items-center justify-between gap-2 px-1"
          >

            <h3 className="font-serif text-xl
              text-[#E7C66A]"
            >
              {currentCategory.label}
            </h3>

            <span
              aria-live="polite"
              className="text-xs text-[#AFAFAF]"
            >
              {currentCategory.items.length} perguntas
            </span>

          </div>

          {/* =========================================== */}
          {/* 03. ACORDEÃO DE PERGUNTAS                   */}
          {/* =========================================== */}

          <div className="space-y-3">

            {currentCategory.items.map((item, index) => (

              <FaqItem
                key={`${currentCategory.id}-${index}`}
                id={`${currentCategory.id}-${index}`}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />

            ))}

          </div>

          <p className="mt-5 text-center text-xs
            leading-relaxed text-[#AFAFAF]"
          >
            Selecione uma categoria para explorar
            outros assuntos relacionados à formação.
          </p>

        </div>

        {/* ============================================= */}
        {/* 04. CONVITE FINAL À INSCRIÇÃO                */}
        {/* ============================================= */}

        <div className="relative mx-auto mt-12
          max-w-5xl overflow-hidden rounded-2xl
          border border-[#B18C3E]/35
          bg-linear-to-br from-[#25231E]
          via-[#191919] to-[#111111]
          px-6 py-9 text-center
          sm:px-10 md:mt-16 md:py-12"
        >

          <div
            aria-hidden="true"
            className="absolute inset-x-12 top-0 h-px
              bg-linear-to-r from-transparent
              via-[#E7C66A]/70 to-transparent"
          />

          <p className="mb-4 text-[10px]
            font-semibold uppercase
            tracking-[0.22em]
            text-[#E7C66A] sm:text-xs"
          >
            Comece sua jornada
          </p>

          <h3 className="font-serif text-2xl
            leading-tight tracking-tight
            sm:text-3xl md:text-4xl"
          >
            Seu próximo passo é{' '}

            <span className="text-[#E7C66A]">
              aprender.
            </span>

          </h3>

          <div className="mx-auto my-5 h-px w-20
            bg-linear-to-r from-transparent
            via-[#B18C3E]/60 to-transparent"
          />

          <p className="mx-auto max-w-2xl
            text-sm leading-relaxed
            text-[#C5C5C5] md:text-base"
          >
            Conheça as condições de inscrição
            e comece a desenvolver seus conhecimentos
            em recuperação e refino de metais preciosos,
            com uma formação estruturada
            e acompanhamento individual.
          </p>

          {/* Último CTA da página */}

          <div className="mt-7 flex justify-center">
            <MentoringCTA
              label="QUERO FAZER PARTE DA MENTORIA"
              href="#oferta"
              source="faq"
              variant="primary"
            />
          </div>

        </div>

        {/* ============================================= */}
        {/* 05. CANAL DE ESCLARECIMENTO                  */}
        {/* ============================================= */}

        <div className="mx-auto mt-8 max-w-3xl
          text-center"
        >

          <p className="text-sm leading-relaxed
            text-[#AFAFAF]"
          >
            Ainda possui alguma dúvida?
            Utilize nosso canal de atendimento
            pelo WhatsApp para obter mais informações
            sobre a formação.
          </p>

        </div>

      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/40 to-transparent"
      />

    </section>
  );
};

export default Faq;
