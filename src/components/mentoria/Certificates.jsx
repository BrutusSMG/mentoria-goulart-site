// src/components/mentoria/Certificate.jsx

import Image from 'next/image';

import {
  Award,
  GraduationCap,
  FileCheck,
  UserRound,
  ShieldCheck,
} from 'lucide-react';

// ======================================================
// CONFIGURAÇÕES
// ======================================================

// Altere para true após adicionar a imagem.
const SHOW_CERTIFICATE_IMAGE = true;

const CERTIFICATE_IMAGE = '/mgu/certificado.webp';

// ======================================================
// CARACTERÍSTICAS DO CERTIFICADO
// ======================================================

const certificateFeatures = [
  {
    icon: FileCheck,
    title: 'Certificado Digital',
    description:
      'Documento em formato digital, referente à conclusão da formação.',
  },
  {
    icon: UserRound,
    title: 'Identificação Individual',
    description:
      'Identificação do aluno, da formação e da data de conclusão.',
  },
  {
    icon: GraduationCap,
    title: 'Reconhecimento Educacional',
    description:
      'Registro da conclusão de uma jornada de estudos e aprendizagem.',
  },
];

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

const Certificate = () => {
  return (
    <section
      id="certificado"
      aria-labelledby="certificate-title"
      className="relative isolate overflow-hidden
        border-b border-[#B18C3E]/20
        bg-[#090909] text-[#F2F2F2]"
    >

      {/* FUNDO INSTITUCIONAL */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_center,#292318_0%,#171717_40%,#090909_80%)]"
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
              Reconhecimento educacional
            </span>

            <span className="h-px w-8
              bg-[#B18C3E] sm:w-12"
            />

          </div>

          <h2
            id="certificate-title"
            className="font-serif
              text-[clamp(1.85rem,3.5vw,3.25rem)]
              leading-[1.15] tracking-tight"
          >
            Seu aprendizado.{' '}

            <span className="bg-linear-to-r
              from-[#B18C3E] via-[#F4DEA0]
              to-[#D4AF37] bg-clip-text text-transparent"
            >
              Sua conquista.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl
            text-sm leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            O reconhecimento de uma jornada de dedicação,
            conhecimento e desenvolvimento pessoal
            e profissional.
          </p>

          <div className="mx-auto mt-5 h-px w-24
            bg-linear-to-r from-transparent
            via-[#B18C3E] to-transparent"
          />

        </div>

        {/* ============================================= */}
        {/* 02. CERTIFICADO E APRESENTAÇÃO                 */}
        {/* ============================================= */}

        <div className="grid grid-cols-1 items-center
          gap-10 lg:grid-cols-[1.1fr_0.9fr]
          lg:gap-14"
        >

          {/* COLUNA ESQUERDA: CERTIFICADO */}

          <div className="relative mx-auto
            w-full max-w-[650px]"
          >

            {/* Iluminação decorativa */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
                -inset-5 -z-10 rounded-3xl
                bg-[#B18C3E]/10 blur-3xl"
            />

            <figure className="overflow-hidden
              rounded-2xl border border-[#B18C3E]/40
              bg-[#171717] p-2
              shadow-2xl shadow-black/50"
            >

              {/* Imagem do certificado */}

              <div className="relative aspect-[1.414/1]
                overflow-hidden rounded-lg
                bg-[#090909]"
              >

                {SHOW_CERTIFICATE_IMAGE ? (

                  <Image
                    src={CERTIFICATE_IMAGE}
                    alt="Modelo demonstrativo do certificado de conclusão da Mentoria Garimpo Urbano"
                    fill
                    sizes="(max-width: 767px) 90vw,
                      (max-width: 1023px) 650px,
                      50vw"
                    className="object-contain"
                    loading="lazy"
                  />

                ) : (

                  /* Representação temporária */

                  <div className="absolute inset-3 flex
                    flex-col items-center justify-center
                    gap-3 border border-[#B18C3E]/40
                    bg-[radial-gradient(ellipse_at_center,#292318_0%,#171717_50%,#090909_100%)]
                    p-4 text-center sm:gap-5"
                  >

                    <Award
                      className="h-12 w-12
                        text-[#E7C66A]
                        sm:h-20 sm:w-20"
                      aria-hidden="true"
                    />

                    <p className="text-[9px] font-semibold
                      uppercase tracking-[0.2em]
                      text-[#E7C66A] sm:text-xs"
                    >
                      Mentoria Garimpo Urbano
                    </p>

                    <p className="font-serif
                      text-xl leading-tight
                      text-[#F2F2F2] sm:text-3xl"
                    >
                      Certificado de Conclusão
                    </p>

                    <div className="h-px w-16
                      bg-[#B18C3E]/50"
                    />

                    <p className="text-[10px]
                      uppercase tracking-wider
                      text-[#AFAFAF]"
                    >
                      Representação ilustrativa
                    </p>

                  </div>

                )}

              </div>

              {/* Identificação inferior */}

              <figcaption className="flex items-center
                gap-3 px-4 py-5"
              >

                <div className="h-10 w-0.5 shrink-0
                  bg-linear-to-b from-[#F4DEA0]
                  to-[#B18C3E]"
                />

                <div>

                  <p className="font-serif text-lg
                    leading-tight text-[#E7C66A]
                    sm:text-xl"
                  >
                    Certificado Mentoria Garimpo Urbano
                  </p>

                  <p className="mt-1 text-xs
                    text-[#AFAFAF]"
                  >
                    Modelo ilustrativo · Curso livre
                  </p>

                </div>

              </figcaption>

            </figure>

          </div>

          {/* =========================================== */}
          {/* COLUNA DIREITA: INFORMAÇÕES                 */}
          {/* =========================================== */}

          <div>

            <div className="text-center lg:text-left">

              <p className="mb-3 text-[10px]
                font-semibold uppercase
                tracking-[0.22em]
                text-[#E7C66A] sm:text-xs"
              >
                Valorize sua jornada
              </p>

              <h3 className="font-serif
                text-[clamp(1.65rem,2.5vw,2.5rem)]
                leading-tight tracking-tight"
              >
                Certificado de conclusão{' '}

                <span className="text-[#E7C66A]">
                  da formação.
                </span>

              </h3>

              <div className="mx-auto my-5
                h-px w-16 bg-[#B18C3E]
                lg:mx-0"
              />

              <p className="text-base leading-relaxed
                text-[#C5C5C5]"
              >
                Ao concluir a formação e atender aos
                critérios de emissão do certificado,
                você poderá obter seu documento digital
                de conclusão da Mentoria Garimpo Urbano.
              </p>

            </div>

            {/* Características do certificado */}

            <div className="mt-7 space-y-5">

              {certificateFeatures.map((feature) => {

                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4"
                  >

                    <div className="flex h-12 w-12
                      shrink-0 items-center justify-center
                      rounded-lg border
                      border-[#B18C3E]/25
                      bg-[#B18C3E]/10"
                    >

                      <Icon
                        className="h-6 w-6
                          text-[#E7C66A]"
                        aria-hidden="true"
                      />

                    </div>

                    <div>

                      <h4 className="font-serif
                        text-xl leading-tight
                        text-[#E7C66A]"
                      >
                        {feature.title}
                      </h4>

                      <p className="mt-1 text-sm
                        leading-relaxed
                        text-[#C5C5C5]"
                      >
                        {feature.description}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

        {/* ============================================= */}
        {/* 03. FECHAMENTO CONCEITUAL                     */}
        {/* ============================================= */}

        <div className="mx-auto mt-10 max-w-3xl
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
            O certificado registra a conclusão.{' '}

            <span className="text-[#E7C66A]">
              O conhecimento acompanha você.
            </span>

          </h3>

          <p className="mt-4 text-sm
            leading-relaxed text-[#C5C5C5]
            md:text-base"
          >
            Mais do que um documento, a formação representa
            uma oportunidade de ampliar seus conhecimentos,
            desenvolver sua capacidade de análise
            e construir novas perspectivas profissionais.
          </p>

        </div>

        {/* ============================================= */}
        {/* 04. NATUREZA EDUCACIONAL DO CERTIFICADO       */}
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
            O certificado possui finalidade educacional,
            corresponde à conclusão de curso livre
            e não confere habilitação profissional
            regulamentada, licença de operação
            ou comprovação de competência prática.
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

export default Certificate;
