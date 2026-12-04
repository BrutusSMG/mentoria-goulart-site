// src/components/mentoria/Offer.jsx

"use client";

import {
  BookOpen,
  CalendarDays,
  MessageCircle,
  Clock,
  Users,
  Video,
  Library,
  RefreshCw,
  Award,
  ShieldCheck,
  LockKeyhole,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';

import { trackInitiateCheckout } from '@/utils/tracking';
import { formatarPrecoProduto } from '@/lib/preco-produto';
import {
  captureUtms,
  getCheckoutParams,
} from '@/utils/utm';

// ======================================================
// CONFIGURAÇÕES COMERCIAIS
// ======================================================

const HOTMART_CHECKOUT_URL =
  'https://go.hotmart.com/J105438092D?ap=39b2';

// ======================================================
// BENEFÍCIOS DA FORMAÇÃO
// ======================================================

const offerBenefits = [
  {
    icon: BookOpen,
    title: '13 módulos de formação',
    description: 'Conhecimento técnico, científico e empreendedor.',
  },
  {
    icon: CalendarDays,
    title: '365 dias de acesso à plataforma',
    description: 'Estude no seu ritmo durante o período de acesso.',
  },
  {
    icon: MessageCircle,
    title: '12 meses de mentoria individual',
    description: 'Atendimento privado pelo WhatsApp com o Professor Goulart.',
    highlight: true,
  },
  {
    icon: Clock,
    title: 'Resposta em até 3 dias úteis',
    description: 'Prazo máximo de resposta no atendimento individual.',
  },
  {
    icon: Users,
    title: 'Participação vitalícia na comunidade',
    description: 'Grupo de WhatsApp dos alunos do Garimpo Urbano.',
  },
  {
    icon: Video,
    title: 'Acervo de encontros da mentoria',
    description: 'Gravações de encontros realizados anteriormente.',
  },
  {
    icon: Library,
    title: 'Recursos educacionais complementares',
    description: 'Livro digital, pesquisa acadêmica e desenvolvimento empreendedor.',
  },
  {
    icon: RefreshCw,
    title: 'Atualizações do treinamento',
    description: 'Atualizações disponibilizadas durante seu período de acesso.',
  },
  {
    icon: Award,
    title: 'Certificado digital de conclusão',
    description: 'Emitido mediante atendimento aos critérios de conclusão da formação.',
  },
];

// ======================================================
// CONSTRUÇÃO DO CHECKOUT COM UTMs
// ======================================================

const montarCheckoutComUtms = () => {
  const url = new URL(HOTMART_CHECKOUT_URL);

  const params = getCheckoutParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
};

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Offer = ({ preco, moeda = 'BRL' }) => {

  // Validação do preço recebido

  const valorTracking =
    preco === null ||
    preco === undefined ||
    String(preco).trim() === ''
      ? null
      : Number(preco);

  const precoValido =
    Number.isFinite(valorTracking) &&
    valorTracking > 0;

  const precoFormatado = precoValido
    ? formatarPrecoProduto(preco, moeda)
    : null;

  const ofertaDisponivel =
    precoValido && Boolean(precoFormatado);

  // ====================================================
  // CHECKOUT E RASTREAMENTO
  // ====================================================

  function handleCheckout(event) {

    event.preventDefault();

    if (!ofertaDisponivel) return;

    let checkoutUrl = HOTMART_CHECKOUT_URL;

    // Captura de UTMs.
    // Uma falha de atribuição não deve impedir a compra.

    try {
      captureUtms();
      checkoutUrl = montarCheckoutComUtms();
    } catch (error) {
      console.warn(
        'Não foi possível recuperar as UTMs do checkout.'
      );
    }

    // Rastreamento Meta.
    // Preserva a identificação original do produto.

    try {
      trackInitiateCheckout(
        'Curso Garimpo Urbano com Mentoria',
        valorTracking,
        moeda,
      );
    } catch (error) {
      console.warn(
        'Não foi possível registrar o início do checkout.'
      );
    }

    // Redirecionamento para a Hotmart.

    window.location.assign(checkoutUrl);
  }

  return (
    <section
      id="oferta"
      aria-labelledby="offer-title"
      className="relative isolate overflow-hidden
        scroll-mt-6 border-b border-[#B18C3E]/20
        bg-[#090909] text-[#F2F2F2]"
    >

      {/* =============================================== */}
      {/* FUNDO INSTITUCIONAL                             */}
      {/* =============================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
          -z-10
          bg-[radial-gradient(ellipse_at_top_center,#30291B_0%,#171717_40%,#090909_85%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/60 to-transparent"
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
              Invista no seu conhecimento
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8
                bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="offer-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Sua próxima conquista começa{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text
              text-transparent"
            >
              aqui.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed
            text-[#C5C5C5] md:text-base"
          >
            Formação técnica, desenvolvimento empreendedor
            e acompanhamento individual reunidos em uma
            jornada estruturada de aprendizagem.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. PAINEL PRINCIPAL DA OFERTA                */}
        {/* ============================================= */}

        <div className="relative overflow-hidden
          rounded-2xl border border-[#B18C3E]/45
          bg-linear-to-br from-[#24221D]
          via-[#191919] to-[#111111]
          p-5 shadow-2xl shadow-black/40
          sm:p-8 lg:p-10"
        >

          {/* Reflexo metálico */}

          <div
            aria-hidden="true"
            className="absolute inset-x-12 top-0 h-px
              bg-linear-to-r from-transparent
              via-[#E7C66A]/80 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-20 -top-20 h-96 w-96
              rounded-full bg-[#B18C3E]/5
              blur-[120px]"
          />

          <div className="relative grid grid-cols-1
            items-stretch gap-8
            lg:grid-cols-[1.15fr_0.85fr]
            lg:gap-10"
          >

            {/* ========================================= */}
            {/* COLUNA ESQUERDA: BENEFÍCIOS              */}
            {/* ========================================= */}

            <div className="min-w-0">

              <div className="mb-6">

                <p className="mb-3 text-[10px]
                  font-semibold uppercase
                  tracking-[0.2em]
                  text-[#E7C66A] sm:text-xs"
                >
                  Sua formação inclui
                </p>

                <h3 className="font-serif
                  text-[clamp(1.65rem,2.5vw,2.5rem)]
                  leading-tight tracking-tight"
                >
                  Mentoria{' '}

                  <span className="text-[#E7C66A]">
                    Garimpo Urbano
                  </span>

                </h3>

                <p className="mt-3 text-sm
                  leading-relaxed text-[#AFAFAF]"
                >
                  Conheça os recursos e benefícios
                  que fazem parte da sua inscrição.
                </p>

                <div className="mt-5 h-px w-16
                  bg-[#B18C3E]/60"
                />

              </div>

              {/* Lista de benefícios */}

              <ul className="space-y-2">

                {offerBenefits.map((benefit) => {

                  const Icon = benefit.icon;

                  return (
                    <li
                      key={benefit.title}
                      className={`flex items-start
                        gap-3 rounded-lg border p-3
                        ${
                          benefit.highlight
                            ? 'border-[#B18C3E]/40 bg-[#B18C3E]/8'
                            : 'border-transparent'
                        }`}
                    >

                      <div className="flex h-10 w-10
                        shrink-0 items-center
                        justify-center rounded-lg
                        border border-[#B18C3E]/20
                        bg-[#B18C3E]/10"
                      >

                        <Icon
                          className="h-5 w-5
                            text-[#E7C66A]"
                          aria-hidden="true"
                        />

                      </div>

                      <div className="min-w-0">

                        <p
                          className={`text-sm
                            font-semibold leading-relaxed
                            ${
                              benefit.highlight
                                ? 'text-[#E7C66A]'
                                : 'text-[#F2F2F2]'
                            }`}
                        >
                          {benefit.title}
                        </p>

                        <p className="mt-0.5 text-xs
                          leading-relaxed
                          text-[#AFAFAF]"
                        >
                          {benefit.description}
                        </p>

                      </div>

                    </li>
                  );
                })}

              </ul>

              {/* Condições complementares */}

              <p className="mt-5 border-t
                border-[#B18C3E]/20 pt-4
                text-xs leading-relaxed
                text-[#AFAFAF]"
              >
                A formação inclui o acervo de encontros
                anteriores, mas não inclui novos encontros
                ao vivo em grupo. Os recursos respeitam
                seus respectivos prazos de disponibilização.
              </p>

            </div>

            {/* ========================================= */}
            {/* COLUNA DIREITA: INVESTIMENTO E CHECKOUT   */}
            {/* ========================================= */}

            <div className="flex min-w-0
              flex-col justify-center"
            >

              <div className="relative overflow-hidden
                rounded-2xl border
                border-[#B18C3E]/35
                bg-[#090909]/80 px-5 py-8
                text-center sm:px-8 sm:py-10"
              >

                {/* Ícone institucional */}

                <div className="mx-auto mb-6 flex
                  h-16 w-16 items-center
                  justify-center rounded-xl
                  border border-[#B18C3E]/30
                  bg-[#B18C3E]/10"
                >

                  <GraduationCap
                    className="h-8 w-8
                      text-[#E7C66A]"
                    aria-hidden="true"
                  />

                </div>

                {/* Identificação da oferta */}

                <p className="text-[10px]
                  font-semibold uppercase
                  tracking-[0.18em]
                  text-[#E7C66A] sm:text-xs"
                >
                  Investimento na formação
                </p>

                {/* ===================================== */}
                {/* PREÇO DINÂMICO                        */}
                {/* ===================================== */}

                {ofertaDisponivel ? (

                  <>
                    <p className="mt-5 font-serif
                      text-[clamp(2.2rem,4.5vw,3.8rem)]
                      leading-tight tracking-tight
                      tabular-nums
                      bg-linear-to-r from-[#B18C3E]
                      via-[#F4DEA0] to-[#D4AF37]
                      bg-clip-text text-transparent"
                    >
                      {precoFormatado}
                    </p>

                    <p className="mx-auto mt-4
                      max-w-xs text-sm
                      leading-relaxed
                      text-[#C5C5C5]"
                    >
                      Consulte as condições de
                      parcelamento disponíveis
                      no checkout.
                    </p>
                  </>

                ) : (

                  <p className="mt-5 font-serif
                    text-2xl text-[#E7C66A]"
                  >
                    Preço indisponível no momento
                  </p>

                )}

                <div className="mx-auto my-7
                  h-px w-full bg-linear-to-r
                  from-transparent
                  via-[#B18C3E]/40 to-transparent"
                />

                {/* Resumo do principal diferencial */}

                <div className="mb-7 rounded-xl
                  border border-[#B18C3E]/20
                  bg-[#B18C3E]/5 p-4"
                >

                  <p className="font-serif text-xl
                    text-[#E7C66A] sm:text-2xl"
                  >
                    12 meses de acompanhamento
                  </p>

                  <p className="mt-2 text-xs
                    leading-relaxed text-[#C5C5C5]"
                  >
                    Atendimento individual com o
                    Professor Goulart incluído
                    na sua formação.
                  </p>

                </div>

                {/* ===================================== */}
                {/* BOTÃO PRINCIPAL DE CONVERSÃO          */}
                {/* ===================================== */}

                {ofertaDisponivel ? (

                  <a
                    href={HOTMART_CHECKOUT_URL}
                    onClick={handleCheckout}
                    className="group flex min-h-14
                      w-full items-center
                      justify-center gap-3
                      rounded-lg bg-linear-to-r
                      from-[#B18C3E]
                      via-[#E7C66A]
                      to-[#D4AF37]
                      px-4 py-5
                      text-sm font-extrabold
                      text-[#090909]
                      shadow-lg
                      shadow-[#B18C3E]/20
                      transition-shadow duration-300
                      hover:shadow-[#B18C3E]/40
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#E7C66A]
                      sm:text-base"
                  >

                    <span>
                      QUERO ENTRAR NA MENTORIA
                    </span>

                    <ArrowRight
                      className="h-5 w-5 shrink-0
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                        motion-reduce:transition-none
                        motion-reduce:transform-none"
                      aria-hidden="true"
                    />

                  </a>

                ) : (

                  <button
                    type="button"
                    disabled
                    className="w-full rounded-lg
                      border border-[#B18C3E]/20
                      bg-[#171717] px-4 py-5
                      text-sm font-semibold
                      text-[#AFAFAF]
                      cursor-not-allowed"
                  >
                    INSCRIÇÃO INDISPONÍVEL
                  </button>

                )}

                {/* ===================================== */}
                {/* SEGURANÇA COMERCIAL                   */}
                {/* ===================================== */}

                <div className="mt-6 flex flex-col
                  items-center gap-3"
                >

                  <div className="flex items-center
                    justify-center gap-2"
                  >

                    <LockKeyhole
                      className="h-4 w-4
                        shrink-0 text-[#B18C3E]"
                      aria-hidden="true"
                    />

                    <span className="text-xs
                      text-[#C5C5C5]"
                    >
                      Compra processada pela Hotmart
                    </span>

                  </div>

                  <div className="flex items-center
                    justify-center gap-2"
                  >

                    <ShieldCheck
                      className="h-4 w-4
                        shrink-0 text-[#B18C3E]"
                      aria-hidden="true"
                    />

                    <span className="text-xs
                      text-[#C5C5C5]"
                    >
                      Garantia de reembolso de 7 dias
                    </span>

                  </div>

                </div>

                <p className="mt-5 text-[11px]
                  leading-relaxed text-[#AFAFAF]"
                >
                  Consulte as condições comerciais
                  e de reembolso apresentadas no
                  checkout.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ============================================= */}
        {/* 03. FECHAMENTO INSTITUCIONAL                  */}
        {/* ============================================= */}

        <div className="mx-auto mt-10 max-w-4xl
          text-center"
        >

          <h3 className="font-serif text-2xl
            leading-tight sm:text-3xl"
          >
            Conhecimento especializado.{' '}

            <span className="text-[#E7C66A]">
              Orientação individual.
            </span>

          </h3>

          <p className="mx-auto mt-4 max-w-3xl
            text-sm leading-relaxed
            text-[#C5C5C5]"
          >
            Uma formação voltada à compreensão dos
            processos, ao desenvolvimento empreendedor
            e à construção da sua autonomia.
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

export default Offer;
