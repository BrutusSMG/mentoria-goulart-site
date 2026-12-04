// src/components/mentoria/Opportunity.jsx

import Image from 'next/image';
import MentoringCTA from './MentoringCTA';

import {
  PackageSearch,
  Handshake,
  FlaskConical,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

// ======================================================
// POSSIBILIDADES DE ATUAÇÃO
// ======================================================

const opportunities = [
  {
    number: '01',
    icon: PackageSearch,
    title: 'Coleta e Seleção',
    category: 'Identificação e organização',
    description:
      'Aprenda a reconhecer materiais de interesse econômico, identificar componentes e organizar resíduos destinados à comercialização ou ao processamento especializado.',
    highlight:
      'Uma possibilidade de entrada no mercado sem realizar processos químicos.',
  },
  {
    number: '02',
    icon: Handshake,
    title: 'Comercialização',
    category: 'Visão de mercado',
    description:
      'Compreenda a cadeia de comercialização de resíduos, desenvolva relacionamentos com fornecedores e compradores e avalie oportunidades de negociação.',
    highlight:
      'Uma atuação voltada à gestão, negociação e circulação de materiais.',
  },
  {
    number: '03',
    icon: FlaskConical,
    title: 'Recuperação e Refino',
    category: 'Especialização técnica',
    description:
      'Estude os fundamentos químicos e metalúrgicos envolvidos na recuperação e no refino de metais preciosos provenientes de diferentes materiais.',
    highlight:
      'Uma atividade que exige preparação técnica, infraestrutura e responsabilidade.',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Opportunity = () => {
  return (
    <section
      id="oportunidades"
      aria-labelledby="opportunity-title"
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
          bg-[radial-gradient(ellipse_at_top_right,#292318_0%,#171717_40%,#090909_80%)]"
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
        {/* 01. TÍTULO PRINCIPAL                          */}
        {/* ============================================= */}

        <div className="mx-auto mb-10 max-w-5xl text-center
          md:mb-14"
        >

          <div className="mb-4 inline-flex items-center gap-3">

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

            <span className="text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Mercado e oportunidades
            </span>

            <span className="h-px w-8 bg-[#B18C3E] sm:w-12" />

          </div>

          <h2
            id="opportunity-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            O maior garimpo do século XXI
            não está nas montanhas.

            <span className="mt-2 block bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              Está nas cidades.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Uma nova perspectiva sobre os materiais,
            os recursos disponíveis e as possibilidades
            de atuação no Garimpo Urbano.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. A CADEIA DE VALOR                         */}
        {/* ============================================= */}

        <div className="grid grid-cols-1 items-center
          gap-8 lg:grid-cols-2 lg:gap-16"
        >

          {/* COLUNA DA IMAGEM */}

          <div className="relative mx-auto w-full max-w-[520px]">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3
                -z-10 rounded-3xl
                bg-[#B18C3E]/10 blur-3xl"
            />

            <figure className="overflow-hidden rounded-2xl
              border border-[#B18C3E]/35
              bg-[#171717] p-2 shadow-2xl shadow-black/50"
            >

              <div className="relative aspect-3/2
                overflow-hidden rounded-xl bg-[#090909]"
              >

                <Image
                  src="/opportunity2.webp"
                  alt="Componentes eletrônicos e resíduos
                    com potencial de reaproveitamento"
                  fill
                  sizes="(max-width: 640px) 100vw, 520px"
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

              <figcaption className="flex items-center
                gap-3 px-4 py-4"
              >

                <div className="h-9 w-0.5 shrink-0
                  bg-linear-to-b from-[#F4DEA0]
                  to-[#B18C3E]"
                />

                <div>

                  <p className="font-serif text-lg
                    text-[#E7C66A] sm:text-xl"
                  >
                    O potencial dos recursos urbanos
                  </p>

                  <p className="mt-1 text-xs text-[#AFAFAF]">
                    Reaproveitamento e economia circular
                  </p>

                </div>

              </figcaption>

            </figure>

          </div>

          {/* COLUNA DO TEXTO */}

          <div className="text-center lg:text-left">

            <p className="mb-4 text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Uma nova percepção de valor
            </p>

            <h3 className="font-serif
              text-[clamp(1.65rem,2.5vw,2.5rem)]
              leading-tight tracking-tight"
            >
              Onde muitos veem descarte,

              <span className="block text-[#E7C66A]">
                existe uma cadeia de valor.
              </span>

            </h3>

            <div className="mx-auto my-5 h-px
              w-16 bg-[#B18C3E] lg:mx-0"
            />

            <p className="text-base leading-relaxed
              text-[#C5C5C5] md:text-lg"
            >
              Equipamentos eletrônicos, componentes
              industriais e outros materiais descartados
              podem conter recursos de interesse econômico.
            </p>

            <p className="mt-4 text-base leading-relaxed
              text-[#C5C5C5]"
            >
              O Garimpo Urbano conecta{' '}

              <strong className="font-semibold text-[#E7C66A]">
                conhecimento especializado, reaproveitamento
                de recursos e visão empreendedora
              </strong>

              , criando diferentes possibilidades de
              atuação dentro dessa cadeia produtiva.
            </p>

            <p className="mt-4 text-sm leading-relaxed
              text-[#AFAFAF]"
            >
              Você não precisa começar necessariamente
              pela recuperação química dos metais.
              Existem outras formas de ingressar nesse
              mercado, de acordo com seus objetivos,
              recursos e preparação.
            </p>

          </div>

        </div>

        {/* ============================================= */}
        {/* DIVISOR                                       */}
        {/* ============================================= */}

        <div
          aria-hidden="true"
          className="my-12 h-px bg-linear-to-r
            from-transparent via-[#B18C3E]/30
            to-transparent md:my-16"
        />

        {/* ============================================= */}
        {/* 03. CAMINHOS DE ATUAÇÃO                       */}
        {/* ============================================= */}

        <div>

          <div className="mx-auto mb-9 max-w-3xl text-center">

            <div className="mb-3 inline-flex
              items-center gap-3"
            >

              <span className="h-px w-8 bg-[#B18C3E]" />

              <span className="text-[10px] font-semibold
                uppercase tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                Possibilidades de negócio
              </span>

              <span className="h-px w-8 bg-[#B18C3E]" />

            </div>

            <h3 className="font-serif text-3xl
              leading-tight tracking-tight sm:text-4xl"
            >
              Diferentes caminhos.{' '}

              <span className="text-[#E7C66A]">
                Novas possibilidades.
              </span>

            </h3>

            <p className="mt-4 text-sm leading-relaxed
              text-[#C5C5C5] md:text-base"
            >
              Conheça três formas de atuação no Garimpo
              Urbano, cada uma com suas características,
              responsabilidades e necessidades de investimento.
            </p>

          </div>

          {/* Grid dos caminhos de atuação */}

          <div className="grid grid-cols-1 gap-4
            md:grid-cols-3 lg:gap-5"
          >

            {opportunities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative flex h-full
                    flex-col overflow-hidden rounded-xl
                    border border-[#B18C3E]/25
                    bg-linear-to-br from-[#202020]
                    to-[#111111] p-6
                    transition-colors duration-300
                    hover:border-[#B18C3E]/60"
                >

                  {/* Reflexo metálico superior */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px
                      bg-linear-to-r from-transparent
                      via-[#B18C3E]/50 to-transparent"
                  />

                  {/* Ícone e numeração */}

                  <div className="mb-6 flex
                    items-center justify-between"
                  >

                    <div className="flex h-12 w-12
                      items-center justify-center
                      rounded-lg border
                      border-[#B18C3E]/25
                      bg-[#B18C3E]/10"
                    >

                      <Icon
                        className="h-6 w-6 text-[#E7C66A]"
                        aria-hidden="true"
                      />

                    </div>

                    <span
                      aria-hidden="true"
                      className="font-serif text-5xl
                        leading-none text-[#B18C3E]/40"
                    >
                      {item.number}
                    </span>

                  </div>

                  {/* Categoria */}

                  <p className="mb-2 text-[10px]
                    font-semibold uppercase tracking-wider
                    text-[#E7C66A]"
                  >
                    {item.category}
                  </p>

                  {/* Título */}

                  <h4 className="font-serif text-2xl
                    leading-tight text-[#F2F2F2]"
                  >
                    {item.title}
                  </h4>

                  {/* Descrição */}

                  <p className="mb-6 mt-4 text-sm
                    leading-relaxed text-[#C5C5C5]"
                  >
                    {item.description}
                  </p>

                  {/* Destaque inferior */}

                  <div className="mt-auto border-t
                    border-[#B18C3E]/20 pt-4"
                  >

                    <div className="flex items-start gap-2">

                      <ArrowRight
                        className="mt-0.5 h-4 w-4 shrink-0
                          text-[#B18C3E]"
                        aria-hidden="true"
                      />

                      <p className="text-xs leading-relaxed
                        text-[#E7C66A] sm:text-sm"
                      >
                        {item.highlight}
                      </p>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

          {/* Nota de responsabilidade */}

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
              Cada modalidade possui diferentes requisitos
              técnicos, econômicos, ambientais e legais.
              A viabilidade de um negócio depende da análise
              de mercado, dos custos, da infraestrutura
              e das condições de operação.
            </p>

          </div>

        </div>

        {/* ============================================= */}
        {/* 04. FECHAMENTO CONCEITUAL                     */}
        {/* ============================================= */}

        <div className="relative mt-12 overflow-hidden
          rounded-2xl border border-[#B18C3E]/30
          bg-linear-to-br from-[#202020]
          via-[#171717] to-[#111111]
          px-6 py-9 text-center md:mt-14 md:px-12 md:py-12"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-20 -top-20 h-72 w-72 rounded-full
              bg-[#B18C3E]/5 blur-[100px]"
          />

          <div className="relative">

            <p className="mb-3 text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-[#E7C66A] sm:text-xs"
            >
              Conhecimento antes do investimento
            </p>

            <h3 className="font-serif text-3xl
              leading-tight tracking-tight sm:text-4xl"
            >
              O primeiro investimento é o{' '}

              <span className="bg-linear-to-r
                from-[#B18C3E] via-[#F4DEA0]
                to-[#D4AF37] bg-clip-text text-transparent"
              >
                conhecimento.
              </span>

            </h3>

            <div className="mx-auto my-5 h-px w-20
              bg-linear-to-r from-transparent
              via-[#B18C3E] to-transparent"
            />

            <p className="mx-auto max-w-3xl text-base
              leading-relaxed text-[#C5C5C5]"
            >
              Antes de investir em equipamentos, materiais
              ou infraestrutura, compreenda como o mercado
              funciona, identifique suas possibilidades
              e desenvolva a capacidade de tomar decisões
              mais fundamentadas.
            </p>

            <p className="mx-auto mt-4 max-w-2xl
              text-sm leading-relaxed text-[#AFAFAF]"
            >
              Essa é a proposta da Mentoria Garimpo Urbano:
              conectar aprendizado técnico e desenvolvimento
              empreendedor para que você possa construir
              seu próprio caminho com responsabilidade.
            </p>

            {/* CTA de oportunidade */}

            <div className="mt-8 flex justify-center">
              <MentoringCTA
                label="QUERO EXPLORAR ESSE MERCADO"
                href="#oferta"
                source="opportunity"
                variant="primary"
              />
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

export default Opportunity;
