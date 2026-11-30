"use client";

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Award, BookOpen, Check, ChevronDown, Cpu, FlaskConical, Gem, GraduationCap, MessageCircle, Recycle, ShieldCheck, Users, PlayCircle } from 'lucide-react';
import { trackInitiateCheckout } from '@/utils/tracking';
import { captureUtms, getUtms } from '@/utils/utm';
import { formatarPrecoProduto } from '@/lib/preco-produto';

const CHECKOUT_URL = 'https://go.hotmart.com/J105438092D?dp=1&src=brevo-email-5';
// Ativar somente após validação do link, oferta, turma e conteúdos de segurança.
const CHECKOUT_ENABLED = process.env.NEXT_PUBLIC_MGU_CHECKOUT_ENABLED === 'true';
const ASSET_ROOT = '/mgu/premium';
const modules = [
  ['Boas-vindas e Orientações', 'Início da jornada e organização dos estudos.'],
  ['Metodologia e Autonomia Profissional', 'Compreensão dos processos e desenvolvimento da autonomia.'],
  ['Mentalidade e Perfil Empreendedor', 'Comportamento e competências empreendedoras.'],
  ['Mercado e Oportunidades', 'Cadeia de valor, matérias-primas e possibilidades de atuação.'],
  ['Fundamentos de Química e Metalurgia', 'Princípios científicos que fundamentam os processos.'],
  ['Identificação e Seleção de Sucatas Eletrônicas', 'Reconhecimento e avaliação de materiais.'],
  ['Recuperação e Refino de Metais Preciosos', 'Estudo das rotas metalúrgicas e requisitos de segurança.'],
  ['Inteligência Emocional e Gestão de Negócios', 'Planejamento, gestão e desenvolvimento pessoal.'],
  ['Acervo de Encontros da Mentoria', '16 encontros anteriores, gravados.'],
  ['Biblioteca Técnica: Livro Digital Garimpo Urbano', 'Material de apoio ao estudo.'],
  ['Biblioteca Científica: Pesquisa Acadêmica do Professor', 'Referência acadêmica complementar.'],
  ['Biblioteca Empreendedora', 'Materiais sujeitos à validação dos direitos de distribuição.'],
  ['Diário de Bordo: Desenvolvimento Pessoal e Profissional', 'Registro e organização da evolução nos estudos.'],
];
const benefits = [
  '365 dias de acesso à formação online',
  '13 módulos de formação técnica e empreendedora',
  '12 meses de atendimento privado com o professor pelo WhatsApp',
  'Prazo de resposta de até 3 dias úteis',
  'Participação vitalícia no grupo de WhatsApp, observadas as regras da comunidade',
  'Acervo de 16 encontros gravados',
  'Livro digital, pesquisa acadêmica e Diário de Bordo',
  'Atualizações do treinamento durante a vigência',
];
const faqs = [
  ['Preciso de experiência anterior?', 'Não é necessário conhecimento prévio para iniciar os estudos. A formação inclui fundamentos. A execução de operações metalúrgicas exige preparação, infraestrutura adequada e cumprimento das exigências aplicáveis.'],
  ['Qual é o prazo de acesso?', 'A plataforma educacional fica disponível por 365 dias. O atendimento privado pelo WhatsApp dura 12 meses, contados da confirmação da compra.'],
  ['Como funciona a mentoria individual?', 'O professor esclarece dúvidas relacionadas à formação pelo WhatsApp privado, com prazo de resposta de até 3 dias úteis. Não se trata de atendimento emergencial nem de responsabilidade técnica pelas operações do aluno.'],
  ['Há novos encontros ao vivo?', 'Não. O benefício contratado inclui o acervo de 16 encontros anteriores, gravados. Não inclui novos encontros periódicos ao vivo.'],
  ['O grupo de WhatsApp expira?', 'A participação é vitalícia, observadas as regras de convivência. Isso não significa atendimento privado vitalício pelo professor.'],
  ['Posso começar em casa?', 'É possível estudar e avaliar oportunidades de coleta, seleção e comercialização. Operações químicas e metalúrgicas não devem ser realizadas em ambientes domésticos improvisados; exigem condições técnicas, ambientais e de segurança adequadas.'],
  ['Há certificado?', 'O modelo de certificado de conclusão de curso livre está preparado. Sua emissão ainda depende da validação e ativação na plataforma. Não equivale a habilitação profissional regulamentada nem comprova competência técnica prática.'],
  ['A formação garante resultados financeiros?', 'Não. Resultados dependem de diversos fatores, incluindo mercado, conhecimento, infraestrutura, custos e gestão.'],
  ['Qual é a garantia?', 'Garantia de 7 dias, conforme condições apresentadas no checkout da Hotmart.'],
];

const gold = 'text-[#E7C66A]';
const panel = 'rounded-2xl border border-[#B18C3E]/25 bg-[#171717]';
const primary = 'inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#C6A451] via-[#E7C66A] to-[#D4AF37] px-6 py-4 text-center font-bold text-[#090909] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C66A]';
const secondary = 'inline-flex items-center justify-center gap-2 rounded-lg border border-[#B18C3E]/50 px-6 py-4 font-semibold text-[#F2F2F2] transition hover:border-[#E7C66A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C66A]';
const section = 'mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24';
function Heading({ eyebrow, title, children }) {
  return <div className="mb-10 max-w-3xl"><p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#E7C66A]">{eyebrow}</p><h2 className="font-serif text-3xl leading-tight text-[#F2F2F2] md:text-5xl">{title}</h2>{children && <p className="mt-4 text-lg leading-relaxed text-[#BDBDBD]">{children}</p>}</div>;
}
// O fallback mantém a página funcional antes da inclusão dos ativos WebP.
function PremiumImage({ file, alt, className = '', children, priority = false }) {
  const [failed, setFailed] = useState(false);
  return <div className={'relative overflow-hidden ' + className}>
    {failed ? children : <Image src={ASSET_ROOT + '/' + file} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-contain" priority={priority} onError={() => setFailed(true)} />}
  </div>;
}
function VideoTestimonials() {
  const [playing, setPlaying] = useState(false);
  const videoId = 'TZyBu67Ep2A';
  return <div className="relative aspect-video overflow-hidden rounded-xl border border-[#B18C3E]/30 bg-[#090909]">
    {playing ? <iframe className="h-full w-full" src={'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0&playsinline=1'} title="Depoimentos de alunos do Garimpo Urbano" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /> :
      <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:outline-[#E7C66A]" aria-label="Reproduzir depoimentos">
        <Image src={'https://i.ytimg.com/vi/' + videoId + '/maxresdefault.jpg'} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-60 transition group-hover:opacity-80" />
        <PlayCircle className="relative h-16 w-16 text-[#E7C66A]" aria-hidden="true" />
      </button>}
  </div>;
}

export default function PremiumLanding({ preco, moeda = 'BRL' }) {
  const [showAll, setShowAll] = useState(false);
  const precoFormatado = formatarPrecoProduto(preco, moeda) || 'Preço a confirmar';
  const hasPrice = preco !== null && preco !== undefined && String(preco).trim() !== '' && Number.isFinite(Number(preco)) && Number(preco) > 0;
  const canCheckout = CHECKOUT_ENABLED && hasPrice;
  function handleCheckout(event) {
    event.preventDefault();
    if (!canCheckout) return;
    captureUtms();
    const url = new URL(CHECKOUT_URL);
    Object.entries(getUtms()).forEach(([key, value]) => { if (value) url.searchParams.set(key, value); });
    trackInitiateCheckout('Curso Garimpo Urbano com Mentoria', Number(preco), moeda);
    window.location.assign(url.toString());
  }
  return (
    <div className="bg-[#090909] text-[#F2F2F2] selection:bg-[#E7C66A] selection:text-black">
      <section className="relative overflow-hidden border-b border-[#B18C3E]/30 bg-[radial-gradient(ellipse_at_top_right,#382b15_0%,#171717_38%,#090909_72%)]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-20">
          <Image src="/GUText.png" alt="Garimpo Urbano" width={500} height={90} className="mb-10 h-auto w-56 md:w-72" priority />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#E7C66A]">Mentoria Garimpo Urbano</p>
              <h1 className="font-serif text-4xl leading-[1.12] tracking-tight md:text-6xl">Conhecimento que transforma <span className={gold}>metais preciosos</span> em oportunidades.</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#C7C7C7]">Estude recuperação e refino de ouro, prata, paládio, platina e ródio. Desenvolva sua visão empreendedora e conte com acompanhamento individual do Professor Goulart.</p>
              <div className="mt-8 flex flex-wrap gap-3"><a href="#oferta" className={primary}>Conheça a mentoria <ArrowRight className="h-5 w-5" /></a><a href="#depoimentos" className={secondary}>Experiências dos alunos</a></div>
              <p className="mt-5 text-sm text-[#AFAFAF]">Formação online · Sem exigência de experiência prévia para estudar</p>
            </div>
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-[#B18C3E]/10 blur-2xl" aria-hidden="true" />
              <PremiumImage file="mentoria.webp" alt="Arte institucional da Mentoria Garimpo Urbano" className="aspect-square rounded-2xl border border-[#B18C3E]/40 bg-[#171717]" priority>
                <Image src="/opportunity.webp" alt="Materiais do garimpo urbano" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover opacity-75" />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/80 to-transparent p-6 pt-16"><p className="font-serif text-2xl text-[#E7C66A]">Ciência. Conhecimento. Transformação.</p></div>
              </PremiumImage>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 divide-x divide-[#B18C3E]/25 rounded-xl border border-[#B18C3E]/25 bg-black/35 md:grid-cols-4">
            {[['13','módulos'],['365 dias','de formação'],['12 meses','de mentoria privada'],['3 dias úteis','prazo de resposta']].map(([n, label]) => <div key={label} className="px-3 py-5 text-center md:py-7"><p className="font-serif text-2xl text-[#E7C66A] md:text-3xl">{n}</p><p className="mt-1 text-xs text-[#BDBDBD] md:text-sm">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section className={section} id="oportunidade">
        <Heading eyebrow="01 · Oportunidade" title="O maior garimpo está nas cidades.">Conheça as diferentes fontes de metais preciosos e a cadeia de valor que envolve a coleta, seleção, comercialização e recuperação de materiais.</Heading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[Cpu,'Sucatas eletrônicas','Ouro e prata, entre outros metais.'],[Gem,'Resíduos de joalheria','Metais presentes em ligas e resíduos.'],[Recycle,'Catalisadores automotivos','Paládio, platina e ródio.'],[FlaskConical,'Outras fontes','Radiografias e baterias específicas, conforme composição.']].map(([Icon,title,desc]) => <article key={title} className={panel+' p-6'}><Icon className="mb-5 h-8 w-8 text-[#E7C66A]" aria-hidden="true" /><h3 className="mb-2 font-semibold">{title}</h3><p className="text-sm leading-relaxed text-[#BDBDBD]">{desc}</p></article>)}
        </div>
        <div className="mt-6 border-l-2 border-[#B18C3E] bg-[#171717] p-5 text-sm leading-relaxed text-[#CCCCCC]">A coleta e a comercialização são atividades distintas do processamento químico. A recuperação metalúrgica exige infraestrutura, controles de risco, destinação adequada de resíduos e observância das exigências aplicáveis.</div>
      </section>

      <section className="border-y border-[#B18C3E]/15 bg-[#111111]">
        <div className={section}>
          <Heading eyebrow="02 · Formação" title="Aprenda o porquê, não apenas o como.">Uma jornada que combina fundamentos científicos, visão de mercado e desenvolvimento pessoal e profissional.</Heading>
          <div className="grid gap-5 md:grid-cols-3">
            {[[FlaskConical,'Ciência e técnica','Compreenda os fundamentos químicos e metalúrgicos.'],[GraduationCap,'Autonomia profissional','Organize os estudos e desenvolva capacidade de análise.'],[MessageCircle,'Orientação individual','Esclareça dúvidas da formação diretamente com o professor.']].map(([Icon,title,desc]) => <article key={title} className={panel+' p-6'}><Icon className="mb-5 h-8 w-8 text-[#E7C66A]" aria-hidden="true" /><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-[#BDBDBD]">{desc}</p></article>)}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-[#B18C3E]/30 bg-[#171717]">
            <Image src="/autor.webp" alt="Professor José Goulart Filho" fill sizes="(max-width: 768px) 90vw, 380px" className="object-contain" />
          </div>
          <div><Heading eyebrow="03 · Seu mentor" title="Professor José Goulart Filho">Uma trajetória dedicada ao estudo e à prática da recuperação de metais preciosos, reunindo experiência e pesquisa acadêmica.</Heading><p className="text-lg leading-relaxed text-[#BDBDBD]">A proposta da mentoria é ajudar você a compreender os fundamentos, esclarecer dúvidas e organizar sua evolução nos estudos, com responsabilidade e autonomia.</p><a href="#acompanhamento" className={secondary+' mt-6'}>Como funciona o acompanhamento <ArrowRight className="h-4 w-4" /></a></div>
        </div>
      </section>

      <section id="conteudo" className="border-y border-[#B18C3E]/15 bg-[#111111]">
        <div className={section}>
          <Heading eyebrow="04 · Conteúdo programático" title="13 módulos. Uma jornada de aprendizagem.">Da orientação inicial aos fundamentos da metalurgia, gestão de negócios e bibliotecas de estudo.</Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.slice(0, showAll ? modules.length : 6).map(([title,desc], index) => {
              const number = String(index + 1).padStart(2, '0');
              return <article key={number} className={panel+' overflow-hidden'}>
                <PremiumImage file={'modulo-'+number+'.webp'} alt={'Capa do módulo '+number+': '+title} className="aspect-video bg-[linear-gradient(135deg,#272016,#090909)]">
                  <div className="flex h-full flex-col justify-center border-b border-[#B18C3E]/30 p-5"><span className="font-serif text-5xl text-[#E7C66A]">{number}</span><p className="mt-2 text-sm font-semibold uppercase tracking-wide">{title}</p></div>
                </PremiumImage>
                <div className="p-5"><h3 className="font-semibold">{number} · {title}</h3><p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">{desc}</p></div>
              </article>;
            })}
          </div>
          <div className="mt-8 text-center"><button type="button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll} className={secondary}>{showAll ? 'Mostrar menos' : 'Conhecer todos os 13 módulos'}<ChevronDown className={'h-5 w-5 transition '+(showAll?'rotate-180':'')} /></button></div>
        </div>
      </section>

      <section className={section}>
        <Heading eyebrow="05 · Biblioteca educacional" title="Conhecimento para consultar e aprofundar.">Materiais complementares que integram a jornada de aprendizagem.</Heading>
        <div className="grid gap-5 md:grid-cols-3">
          {[[BookOpen,'Livro Digital Garimpo Urbano','Referência técnica para os estudos.'],[GraduationCap,'Pesquisa acadêmica do professor','Material científico complementar.'],[BookOpen,'Diário de Bordo','Organização do desenvolvimento pessoal e profissional.']].map(([Icon,title,desc]) => <article key={title} className={panel+' p-6'}><Icon className="mb-5 h-8 w-8 text-[#E7C66A]" /><h3 className="font-serif text-xl">{title}</h3><p className="mt-2 text-[#BDBDBD]">{desc}</p></article>)}
        </div>
        <div className="mt-10 grid items-center gap-8 rounded-2xl border border-[#B18C3E]/25 bg-[#171717] p-6 md:grid-cols-2 md:p-9">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#E7C66A]">Certificação · Modelo em validação</p>
            <h3 className="font-serif text-3xl">Reconhecimento da conclusão educacional.</h3>
            <p className="mt-4 leading-relaxed text-[#BDBDBD]">Certificado de conclusão de curso livre, sujeito à validação e ativação na plataforma. Não confere habilitação profissional regulamentada.</p>
          </div>
          <div className="relative aspect-[1.414] overflow-hidden rounded-md border border-[#B18C3E]/40 bg-[#090909]">
            <PremiumImage file="certificado.webp" alt="Fundo do modelo de certificado Garimpo Urbano" className="absolute inset-0">
              <div className="absolute inset-2 border border-[#D4AF37]/70 bg-[radial-gradient(ellipse_at_center,#444,#090909)]" />
            </PremiumImage>
            <div className="absolute inset-x-[8%] top-[27%] bottom-[10%] flex flex-col items-center justify-center gap-[5%] text-center font-serif leading-tight">
              <p className="text-[clamp(10px,2vw,20px)] text-[#E7C66A]">CERTIFICADO DE CONCLUSÃO</p><p className="text-[clamp(8px,1.1vw,12px)]">Certificamos que</p><p className="text-[clamp(11px,2vw,19px)] font-bold text-[#E7C66A]">NOME DO PARTICIPANTE</p><p className="text-[clamp(8px,1.1vw,12px)]">concluiu o programa educacional</p><p className="text-[clamp(10px,1.7vw,17px)] text-[#E7C66A]">MENTORIA GARIMPO URBANO</p><p className="text-[clamp(7px,1vw,10px)]">Modelo ilustrativo · Sem validade</p>
            </div>
          </div>
        </div>
      </section>

      <section id="acompanhamento" className="border-y border-[#B18C3E]/15 bg-[#111111]">
        <div className={section}>
          <Heading eyebrow="06 · Acompanhamento" title="Você estuda no seu ritmo. O professor orienta suas dúvidas.">O diferencial da MGU é a mentoria privada, durante os 12 meses contratados.</Heading>
          <div className="grid gap-5 md:grid-cols-3">
            {[[MessageCircle,'WhatsApp privado','12 meses de atendimento individual, com resposta em até 3 dias úteis.'],[Users,'Comunidade','Participação vitalícia no grupo de WhatsApp, conforme regras de convivência.'],[Award,'Acervo e atualizações','16 encontros gravados e atualizações do treinamento durante a vigência.']].map(([Icon,title,desc]) => <article key={title} className={panel+' p-6'}><Icon className="mb-5 h-8 w-8 text-[#E7C66A]" /><h3 className="font-serif text-xl">{title}</h3><p className="mt-3 text-[#BDBDBD]">{desc}</p></article>)}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#BDBDBD]">Não inclui novos encontros ao vivo periódicos, atendimento emergencial ou responsabilidade técnica pelas operações do aluno.</p>
        </div>
      </section>

      <section id="depoimentos" className={section}>
        <Heading eyebrow="07 · Experiências" title="O que os alunos compartilham.">Relatos de experiências anteriores. Resultados individuais não constituem promessa de desempenho ou renda.</Heading>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <VideoTestimonials />
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-xl border border-[#B18C3E]/25 bg-[#171717] p-3" aria-label="Depoimentos escritos; deslize para ver mais" tabIndex={0}>
            {Array.from({length:8}, (_,i) => <div key={i} className="relative h-80 w-56 shrink-0 snap-start overflow-hidden rounded-lg bg-black"><Image src={'/testimonials/depoimento-'+String(i+1).padStart(2,'0')+'.jpg'} alt={'Depoimento de aluno '+(i+1)} fill sizes="224px" className="object-contain" /></div>)}
          </div>
        </div>
      </section>

      <section id="oferta" className="border-y border-[#B18C3E]/25 bg-[radial-gradient(ellipse_at_top,#342713_0%,#111111_55%,#090909_90%)]">
        <div className={section}>
          <div className="mx-auto max-w-4xl rounded-2xl border border-[#B18C3E]/60 bg-[#171717] p-6 shadow-2xl shadow-black/50 md:p-12">
            <Heading eyebrow="08 · Sua próxima etapa" title="Mentoria Garimpo Urbano">Formação técnica e empreendedora com acompanhamento individual.</Heading>
            <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-center">
              <ul className="space-y-4">{benefits.map(t => <li key={t} className="flex gap-3 text-[#DDDDDD]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#E7C66A]" aria-hidden="true" /><span>{t}</span></li>)}</ul>
              <div className="rounded-xl border border-[#B18C3E]/25 bg-[#090909] p-6 text-center"><p className="text-sm text-[#BDBDBD]">Investimento</p><p className="my-3 font-serif text-4xl text-[#E7C66A] md:text-5xl">{precoFormatado}</p><p className="mb-6 text-sm text-[#BDBDBD]">Consulte o parcelamento no checkout.</p>
                {canCheckout ? <a href={CHECKOUT_URL} onClick={handleCheckout} className={primary+' w-full'}>Quero entrar na mentoria</a> : <button disabled className={primary+' w-full cursor-not-allowed opacity-65'}>Matrículas em preparação</button>}
                <p className="mt-4 flex items-center justify-center gap-2 text-sm text-[#BDBDBD]"><ShieldCheck className="h-5 w-5 text-[#E7C66A]" />Garantia de 7 dias</p><p className="mt-2 text-xs text-[#AFAFAF]">Compra processada pela Hotmart.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className={section}>
        <Heading eyebrow="09 · Perguntas frequentes" title="Informações para decidir com clareza." />
        <div className="max-w-4xl space-y-3">{faqs.map(([q,a]) => <details key={q} className={panel+' group'}><summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 shrink-0 text-[#E7C66A] transition group-open:rotate-180" /></summary><p className="px-5 pb-5 leading-relaxed text-[#BDBDBD]">{a}</p></details>)}</div>
      </section>
    </div>
  );
}
