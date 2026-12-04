// src/app/(funil)/ebook/page.jsx
"use client";

import { useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircuitBoard,
  FlaskConical,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { emailValido, normalizarEmail } from '@/lib/validacoes';
import { captureUtms, getUtms } from '@/utils/utm';
import { trackLead } from '@/utils/tracking';

// ======================================================
// CONFIGURACAO DO FUNIL
// ======================================================

const LEAD_ORIGIN = 'Subdominio - Anuncio Ebook';
const EBOOK_HOST = 'ebook.mentoriagarimpourbano.com.br';
const PRIVACY_PATH = '/politica-de-privacidade';
const OFFICIAL_PRIVACY_URL = `https://www.mentoriagarimpourbano.com.br${PRIVACY_PATH}`;
const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';

// O contrato atual de /api/leads aceita nome + e-mail.
// A prévia de canais não integra entregas nem persiste consentimentos.
// Não habilitar esses canais sem homologar API, identidade e preferências.

const DELIVERY_CHANNELS = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'email', label: 'E-mail', icon: Mail },
  { id: 'both', label: 'WhatsApp e e-mail', icon: MessageCircle },
];

const LEARNING_ITEMS = [
  { icon: MapPin, title: 'Onde encontrar materiais de interesse', description: 'Reconheça possíveis fontes de resíduos eletrônicos.' },
  { icon: Search, title: 'Como identificar componentes', description: 'Entenda por que alguns componentes podem ter interesse econômico.' },
  { icon: CircuitBoard, title: 'Como funciona o Garimpo Urbano', description: 'Conheça o conceito de recuperação de valor a partir de materiais descartados.' },
  { icon: BookOpen, title: 'Fundamentos do mercado', description: 'Entenda o papel da triagem, da avaliação e da recuperação de metais preciosos.' },
  { icon: ShieldCheck, title: 'Conhecimento, segurança e planejamento', description: 'Compreenda a importância da formação técnica e das práticas responsáveis.' },
];

const FAQ_ITEMS = [
  { question: 'O e-book é realmente gratuito?', answer: 'Sim. O material é gratuito e não exige pagamento nem dados de cartão para solicitar o acesso.' },
  { question: 'Preciso ter experiência?', answer: 'Não. O e-book é uma introdução ao Garimpo Urbano, destinado também a quem está começando a conhecer o assunto.' },
  { question: 'Como vou receber o e-book?', answer: 'Nesta etapa, o link de acesso é enviado ao e-mail informado no cadastro. Confira a caixa de entrada e, se necessário, as pastas de spam e promoções.' },
  { question: 'O material ensina todo o processo de recuperação?', answer: 'O e-book apresenta fundamentos e possibilidades de atuação. Ele não substitui formação técnica, avaliação de riscos, instalações adequadas ou orientação profissional para executar processos de recuperação e refino.' },
];

const containerStyles = 'mx-auto w-full max-w-7xl px-5 sm:px-8';
const fieldStyles = `w-full min-h-12 rounded-lg border border-[#B18C3E]/30
  bg-[#090909] px-3.5 py-2.5 text-base text-[#F2F2F2]
  placeholder:text-[#858585] outline-none transition-colors
  focus:border-[#E7C66A] focus:ring-2 focus:ring-[#E7C66A]/35
  disabled:opacity-60`;
const ctaStyles = `inline-flex min-h-12 items-center justify-center gap-2
  rounded-lg bg-linear-to-r from-[#B18C3E] via-[#E7C66A] to-[#D4AF37]
  px-4 py-3 text-center text-sm font-bold text-[#090909]
  shadow-lg shadow-[#B18C3E]/10 transition-shadow hover:shadow-[#B18C3E]/25
  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C66A]
  disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none`;

function isEbookSubdomain(hostname) {
  return (
    hostname === EBOOK_HOST ||
    hostname.startsWith('ebook.localhost') ||
    hostname.startsWith('ebook.127.0.0.1')
  );
}

// A política está no domínio principal, não sob /ebook.
// No localhost, permite testar a rota jurídica já existente no trabalho local.
function getPrivacyHref() {
  const { hostname, href } = window.location;

  if (hostname === EBOOK_HOST) return OFFICIAL_PRIVACY_URL;

  if (isEbookSubdomain(hostname)) {
    const url = new URL(href);
    url.hostname = hostname.slice('ebook.'.length);
    url.pathname = PRIVACY_PATH;
    url.search = '';
    url.hash = '';
    return url.href;
  }

  return PRIVACY_PATH;
}

function getServerPrivacyHref() {
  return OFFICIAL_PRIVACY_URL;
}

// O hostname não muda durante a vida útil desta página.
function subscribeToHostname() {
  return () => {};
}

function PrivacyLink({ href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#E7C66A] underline underline-offset-4
        hover:text-[#F4DEA0] focus-visible:outline-2 focus-visible:outline-[#E7C66A]"
    >
      Política de Privacidade
    </a>
  );
}

function SectionHeading({ eyebrow, title, id, description }) {
  return (
    <div className="mx-auto mb-7 max-w-3xl text-center md:mb-10">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C66A] sm:text-xs">
        {eyebrow}
      </p>
      <h2 id={id} className="font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.15] tracking-tight text-[#F2F2F2]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#C5C5C5] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function SignupLink({ className = '' }) {
  return (
    <a href="#cadastro" className={`${ctaStyles} ${className}`}>
      QUERO RECEBER MEU E-BOOK GRATUITO
      <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
    </a>
  );
}

// ======================================================
// FORMULARIO OPERACIONAL: CONTRATO LEGADO POR E-MAIL
// ======================================================

function EbookLeadForm({ privacyHref }) {
  const router = useRouter();
  const requestInProgress = useRef(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const busy = status === 'loading' || status === 'success';

  async function handleSubscribe(event) {
    event.preventDefault();

    if (honeypot || requestInProgress.current) return;

    const normalizedEmail = normalizarEmail(email);
    const normalizedName = nome.trim();

    if (!normalizedName || !emailValido(normalizedEmail)) {
      setErrorMessage('Informe seu primeiro nome e um e-mail válido.');
      setStatus('error');
      return;
    }

    requestInProgress.current = true;
    setErrorMessage('');
    setStatus('loading');

    try {
      captureUtms();

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: normalizedName,
          email: normalizedEmail,
          telefone_secundario: honeypot,
          origem: LEAD_ORIGIN,
          utms: getUtms(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !(data.sucesso || data.success)) {
        throw new Error('Cadastro não confirmado');
      }
    } catch {
      requestInProgress.current = false;
      setErrorMessage('Não foi possível concluir seu cadastro. Confira seus dados e tente novamente.');
      setStatus('error');
      return;
    }

    // A conversão só é registrada após confirmação da API.
    setStatus('success');
    trackLead(LEAD_ORIGIN);

    const destination = isEbookSubdomain(window.location.hostname)
      ? '/obrigado'
      : '/ebook/obrigado';

    router.push(destination);
  }

  return (
    <form onSubmit={handleSubscribe} className="space-y-3.5" aria-busy={busy}>
      <div>
        <label htmlFor="ebook-nome" className="mb-1.5 block text-sm font-medium text-[#F2F2F2]">
          Seu primeiro nome
        </label>
        <input
          id="ebook-nome"
          name="nome"
          type="text"
          autoComplete="given-name"
          required
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          disabled={busy}
          placeholder="Ex.: João"
          className={fieldStyles}
        />
      </div>

      <div>
        <label htmlFor="ebook-email" className="mb-1.5 block text-sm font-medium text-[#F2F2F2]">
          Seu e-mail
        </label>
        <input
          id="ebook-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={busy}
          placeholder="voce@email.com"
          className={fieldStyles}
        />
      </div>

      <input
        type="text"
        name="telefone_secundario"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
      />

      {status === 'error' && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-950/30 p-3 text-sm leading-relaxed text-red-200">
          {errorMessage}
        </p>
      )}

      <button type="submit" disabled={busy} className={`${ctaStyles} w-full`}>
        {busy ? (
          <>
            {status === 'loading' && <Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin motion-reduce:animate-none" />}
            <span>{status === 'loading' ? 'ENVIANDO SOLICITAÇÃO...' : 'CADASTRO CONFIRMADO'}</span>
          </>
        ) : (
          <>
            <span>QUERO RECEBER MEU E-BOOK GRATUITO</span>
            <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
          </>
        )}
      </button>

      <p className="text-xs leading-relaxed text-[#AFAFAF]">
        Ao solicitar o e-book, você informa seus dados para o envio do material. Consulte a nossa{' '}
        <PrivacyLink href={privacyHref} />.
      </p>

      {status === 'success' && (
        <p role="status" className="text-sm text-[#E7C66A]">
          Cadastro confirmado. Redirecionando...
        </p>
      )}
    </form>
  );
}

// ======================================================
// PROTOTIPO LOCAL: SEM POST, SEM TRACKING, SEM PERSISTENCIA
// ======================================================

function DeliveryPrototype({ privacyHref }) {
  const [channel, setChannel] = useState('whatsapp');
  const [marketingEmail, setMarketingEmail] = useState(false);
  const [marketingWhatsapp, setMarketingWhatsapp] = useState(false);
  const needsEmail = channel === 'email' || channel === 'both';
  const needsWhatsapp = channel === 'whatsapp' || channel === 'both';

  function changeChannel(nextChannel) {
    setChannel(nextChannel);
    if (nextChannel === 'whatsapp') setMarketingEmail(false);
    if (nextChannel === 'email') setMarketingWhatsapp(false);
  }

  // Intencionalmente sem elemento form e sem mecanismo de envio.
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-[#B18C3E]/40 bg-[#B18C3E]/10 p-3 text-xs leading-relaxed text-[#E7C66A]">
        Prévia local de interface. A entrega por WhatsApp e o registro de preferências ainda não estão integrados. Nenhum dado será enviado ou armazenado por esta prévia.
      </p>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium text-[#F2F2F2]">Como você deseja receber o e-book?</legend>
        {DELIVERY_CHANNELS.map(({ id, label, icon: Icon }) => (
          <label key={id} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm ${channel === id ? 'border-[#E7C66A] bg-[#B18C3E]/10 text-[#F2F2F2]' : 'border-[#B18C3E]/25 bg-[#090909] text-[#C5C5C5]'}`}>
            <input type="radio" name="preview-channel" value={id} checked={channel === id} onChange={() => changeChannel(id)} className="h-4 w-4 shrink-0 accent-[#E7C66A]" />
            <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#E7C66A]" />
            <span>{label}{id === 'whatsapp' && <span className="ml-2 text-xs text-[#E7C66A]">Preferencial</span>}</span>
          </label>
        ))}
      </fieldset>

      <div>
        <label htmlFor="preview-nome" className="mb-1.5 block text-sm font-medium">Seu primeiro nome</label>
        <input id="preview-nome" type="text" required autoComplete="off" placeholder="Ex.: João" className={fieldStyles} />
      </div>

      {needsEmail && (
        <div>
          <label htmlFor="preview-email" className="mb-1.5 block text-sm font-medium">Seu e-mail</label>
          <input id="preview-email" type="email" inputMode="email" required autoComplete="off" placeholder="voce@email.com" className={fieldStyles} />
        </div>
      )}

      {needsWhatsapp && (
        <div>
          <label htmlFor="preview-whatsapp" className="mb-1.5 block text-sm font-medium">Seu WhatsApp com DDD</label>
          <input id="preview-whatsapp" type="tel" inputMode="tel" required autoComplete="off" placeholder="(41) 99999-9999" className={fieldStyles} />
        </div>
      )}

      <fieldset className="space-y-2 rounded-lg border border-[#B18C3E]/20 p-3">
        <legend className="px-1 text-xs font-medium text-[#E7C66A]">Preferências de comunicação (opcionais)</legend>
        <p className="text-xs leading-relaxed text-[#C5C5C5]">Você poderá escolher se deseja receber conteúdos educativos, novidades e comunicações comerciais. Essa escolha não condiciona a entrega do e-book.</p>
        {needsEmail && (
          <label className="flex cursor-pointer items-start gap-2 py-1 text-sm text-[#C5C5C5]">
            <input type="checkbox" checked={marketingEmail} onChange={(event) => setMarketingEmail(event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#E7C66A]" />
            Aceito receber comunicações por e-mail.
          </label>
        )}
        {needsWhatsapp && (
          <label className="flex cursor-pointer items-start gap-2 py-1 text-sm text-[#C5C5C5]">
            <input type="checkbox" checked={marketingWhatsapp} onChange={(event) => setMarketingWhatsapp(event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#E7C66A]" />
            Aceito receber comunicações por WhatsApp.
          </label>
        )}
      </fieldset>

      <button type="button" disabled className={`${ctaStyles} w-full`}>PRÉVIA LOCAL: ENVIO DESATIVADO</button>
      <p className="text-xs leading-relaxed text-[#AFAFAF]">Consulte a <PrivacyLink href={privacyHref} />.</p>
    </div>
  );
}

// ======================================================
// LANDING PAGE
// ======================================================

export default function EbookLandingPage() {
  const [previewChannels, setPreviewChannels] = useState(false);
  const privacyHref = useSyncExternalStore(subscribeToHostname, getPrivacyHref, getServerPrivacyHref);
  const showPrototype = IS_DEVELOPMENT && previewChannels;

  return (
    <div className="min-h-screen bg-[#090909] font-sans text-[#F2F2F2] selection:bg-[#E7C66A] selection:text-[#090909]">
      {/* Layout raiz já fornece o elemento main. */}
      <header className="border-b border-[#B18C3E]/20 bg-[#090909]">
        <div className={`${containerStyles} flex items-center justify-center py-2.5 sm:py-3`}>
          <Image
            src="/logo_fundoTransparentered.png"
            alt="Garimpo Urbano"
            width={150}
            height={50}
            loading="eager"
            className="h-auto max-h-12 w-auto max-w-[110px] object-contain sm:max-h-14 sm:max-w-[140px]"
          />
        </div>
      </header>

      {/* 01. HERO E CAPTACAO */}
      <section id="hero" aria-labelledby="ebook-title" className="relative isolate border-b border-[#B18C3E]/20 bg-[radial-gradient(ellipse_at_top_left,#292318_0%,#171717_35%,#090909_75%)]">
        <div className={`${containerStyles} grid items-center gap-6 py-6 sm:gap-8 sm:py-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:py-16`}>
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#E7C66A] sm:mb-4 sm:text-xs">
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[#B18C3E]" />
              E-book gratuito · Garimpo Urbano
            </p>
            <h1 id="ebook-title" className="font-serif text-[clamp(2rem,5.6vw,3.9rem)] leading-[1.08] tracking-tight">
              Descubra o valor escondido no{' '}
              <span className="text-[#E7C66A]">lixo eletrônico.</span>
            </h1>

            <div className="mt-4 grid grid-cols-[88px_minmax(0,1fr)] items-center gap-3 sm:mt-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[200px_minmax(0,1fr)]">
              <Image
                src="/capa-ebook-3D.png"
                alt="Capa 3D do e-book Como transformar lixo eletrônico em OURO"
                width={300}
                height={420}
                sizes="(max-width: 639px) 88px, (max-width: 1023px) 150px, 200px"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full object-contain drop-shadow-xl"
              />
              <div className="min-w-0">
                <p className="text-sm leading-relaxed text-[#C5C5C5] sm:text-base lg:text-lg">
                  Conheça os fundamentos do Garimpo Urbano e descubra por que equipamentos descartados podem representar oportunidades de negócio.
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#F2F2F2] sm:mt-4 sm:space-y-2 sm:text-sm">
                  <li className="flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#E7C66A]" /> Identificação de materiais de interesse</li>
                  <li className="flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#E7C66A]" /> Fundamentos e visão de mercado</li>
                </ul>
              </div>
            </div>
          </div>

          <div id="cadastro" className="relative w-full scroll-mt-5 rounded-2xl border border-[#B18C3E]/35 bg-linear-to-br from-[#202020] via-[#171717] to-[#111111] p-4 shadow-xl shadow-black/25 sm:p-7">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-[#E7C66A]/60 to-transparent" />
            <div className="mb-4">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E7C66A]">
                <Mail aria-hidden="true" className="h-4 w-4" /> {showPrototype ? 'Prévia dos canais' : 'Entrega por e-mail'}
              </div>
              <h2 className="font-serif text-2xl leading-tight text-[#F2F2F2] sm:text-[1.75rem]">Receba seu e-book gratuito</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#C5C5C5]">
                {showPrototype ? 'Conheça as opções planejadas para o novo funil.' : 'Preencha seus dados para solicitar o material.'}
              </p>
            </div>

            {showPrototype ? <DeliveryPrototype privacyHref={privacyHref} /> : <EbookLeadForm privacyHref={privacyHref} />}

            {IS_DEVELOPMENT && (
              <button
                type="button"
                onClick={() => setPreviewChannels((previous) => !previous)}
                aria-pressed={showPrototype}
                className="mt-4 text-xs text-[#E7C66A] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#E7C66A]"
              >
                {showPrototype ? 'Voltar ao formulário operacional' : 'Desenvolvimento: visualizar canais futuros (sem envio)'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 02. A DESCOBERTA */}
      <section aria-labelledby="discovery-title" className="border-b border-[#B18C3E]/20 bg-[#111111]">
        <div className={`${containerStyles} grid items-center gap-7 py-12 md:grid-cols-2 md:gap-12 md:py-16`}>
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C66A] sm:text-xs">A descoberta</p>
            <h2 id="discovery-title" className="font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.15] tracking-tight">
              Nem tudo que é descartado <span className="text-[#E7C66A]">perdeu seu valor.</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#C5C5C5] md:text-base">
              <p>Computadores, placas eletrônicas e outros equipamentos podem conter metais de interesse, como ouro, prata e paládio, além de materiais que podem retornar à cadeia produtiva.</p>
              <p>O Garimpo Urbano envolve conhecer esses materiais, avaliar suas possibilidades de reaproveitamento e compreender o contexto técnico e econômico da recuperação.</p>
              <p className="border-l-2 border-[#B18C3E] pl-3 text-[#F2F2F2]">O potencial depende da composição, do volume, dos custos, do mercado e das condições de recuperação. Não é garantia de retorno financeiro.</p>
            </div>
          </div>
          <figure className="overflow-hidden rounded-xl border border-[#B18C3E]/25 bg-[#090909] p-2">
            <Image src="/image3.jpg" alt="Componentes de equipamentos eletrônicos" width={450} height={350} sizes="(max-width: 767px) 90vw, 45vw" className="h-auto w-full rounded-lg object-cover" />
          </figure>
        </div>
      </section>

      {/* 03. CONTEUDO DO MATERIAL */}
      <section aria-labelledby="learning-title" className="border-b border-[#B18C3E]/20 bg-[#090909]">
        <div className={`${containerStyles} py-12 md:py-16`}>
          <SectionHeading eyebrow="Dentro do e-book" title="O que você vai aprender" id="learning-title" description="Uma introdução ao conhecimento técnico e à visão de mercado que sustentam o Garimpo Urbano." />
          <ul className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_ITEMS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3 rounded-xl border border-[#B18C3E]/20 bg-[#171717] p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B18C3E]/25 bg-[#B18C3E]/10">
                  <Icon aria-hidden="true" className="h-5 w-5 text-[#E7C66A]" />
                </span>
                <div>
                  <h3 className="font-serif text-lg leading-tight text-[#E7C66A]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C5C5C5]">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04. AUTORIDADE: CONTEUDO INSTITUCIONAL DA MGU, SEM OFERTA PAGA */}
      <section aria-labelledby="author-title" className="border-b border-[#B18C3E]/20 bg-[radial-gradient(ellipse_at_top_left,#292318_0%,#171717_35%,#090909_85%)]">
        <div className={`${containerStyles} py-12 md:py-16`}>
          <div className="mx-auto grid max-w-5xl items-center gap-7 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
            <figure className="mx-auto w-full max-w-[250px] overflow-hidden rounded-xl border border-[#B18C3E]/35 bg-[#171717] p-2 md:max-w-[300px]">
              <Image src="/autor.webp" alt="Retrato do Professor José Goulart Filho" width={340} height={340} sizes="(max-width: 767px) 250px, 300px" className="aspect-square h-auto w-full rounded-lg object-cover" />
              <figcaption className="px-3 py-4">
                <p className="font-serif text-xl leading-tight text-[#E7C66A]">José Goulart Filho</p>
                <p className="mt-1 text-xs text-[#AFAFAF]">Mentor e educador do Garimpo Urbano</p>
              </figcaption>
            </figure>
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C66A] sm:text-xs">Conheça o autor</p>
              <h2 id="author-title" className="font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.15] tracking-tight">
                Uma trajetória de conhecimento.<br />
                <span className="text-[#E7C66A]">Uma missão de ensinar.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C5C5C5] md:text-base">O Prof. Goulart dedica sua trajetória à recuperação e ao refino de metais preciosos, conectando experiência prática e estudos acadêmicos dos processos metalúrgicos.</p>
              <p className="mt-3 text-sm leading-relaxed text-[#C5C5C5] md:text-base">Seu propósito educacional é organizar e compartilhar esse conhecimento para desenvolver a capacidade de análise e a autonomia de quem deseja conhecer o Garimpo Urbano.</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#E7C66A]">
                <span className="flex items-center gap-2"><FlaskConical aria-hidden="true" className="h-5 w-5 shrink-0" /> Experiência prática</span>
                <span className="flex items-center gap-2"><GraduationCap aria-hidden="true" className="h-5 w-5 shrink-0" /> Estudos acadêmicos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. FAQ E CTA FINAL */}
      <section aria-labelledby="faq-title" className="bg-[#090909]">
        <div className={`${containerStyles} py-12 md:py-16`}>
          <SectionHeading eyebrow="Antes de solicitar" title="Dúvidas frequentes" id="faq-title" />
          <div className="mx-auto max-w-3xl space-y-3">
            {FAQ_ITEMS.map(({ question, answer }) => (
              <details key={question} className="group rounded-xl border border-[#B18C3E]/20 bg-[#171717] open:border-[#B18C3E]/45">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-4 text-sm font-medium text-[#F2F2F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A] [&::-webkit-details-marker]:hidden sm:px-5 sm:text-base">
                  {question}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#E7C66A] group-open:rotate-180" />
                </summary>
                <p className="border-t border-[#B18C3E]/15 px-4 py-4 text-sm leading-relaxed text-[#C5C5C5] sm:px-5">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mx-auto mt-9 max-w-3xl rounded-2xl border border-[#B18C3E]/35 bg-linear-to-br from-[#202020] to-[#111111] p-5 text-center sm:mt-12 sm:p-9">
            <h3 className="font-serif text-2xl leading-tight text-[#F2F2F2] sm:text-3xl">O primeiro passo é conhecer.</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#C5C5C5] sm:text-base">Solicite gratuitamente o e-book e comece a compreender o valor que pode existir nos resíduos eletrônicos.</p>
            <SignupLink className="mt-5 w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#B18C3E]/20 bg-[#090909]">
        <div className={`${containerStyles} space-y-3 py-6 text-center text-xs leading-relaxed text-[#AFAFAF]`}>
          <p>© {new Date().getFullYear()} Garimpo Urbano. Todos os direitos reservados.</p>
          <p><PrivacyLink href={privacyHref} /></p>
        </div>
      </footer>
    </div>
  );
}
