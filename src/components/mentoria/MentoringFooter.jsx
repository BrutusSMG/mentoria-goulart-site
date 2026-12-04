// src/components/mentoria/MentoringFooter.jsx

import Image from 'next/image';

// Preencher com os dados reais antes da publicação.

const COMPANY = {
  name: 'Goulart Metais Preciosos',
  legalName: '41.148.597 JOSE GOULART FILHO - ME',
  document: 'CNPJ: 41.148.597/0001-01',
  address: 'Curitiba - PR, Brasil',
  email: 'contato@mentoriagarimpourbano.com.br',
};

const LEGAL_LINKS = [
  {
    label: 'Termos de Uso',
    href: null,
  },
  {
    label: 'Política de Privacidade',
    href: null,
  },
];

const MentoringFooter = () => {

  const legalLinks = LEGAL_LINKS.filter(
    (item) => Boolean(item.href)
  );

  return (
    <footer
      className="relative border-t
        border-[#B18C3E]/20 bg-[#090909]"
    >

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px
          bg-linear-to-r from-transparent
          via-[#B18C3E]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl
        px-5 py-10 text-center sm:px-8 md:py-12"
      >

        {/* Logo institucional sem link */}

        <Image
          src="/logo_fundoTransparentered.png"
          alt="Garimpo Urbano"
          width={120}
          height={80}
          className="mx-auto h-auto w-[100px]
            object-contain sm:w-[120px]"
        />

        {/* Posicionamento institucional */}

        <p className="mx-auto mt-5 max-w-xl
          text-sm leading-relaxed text-[#AFAFAF]"
        >
          Conhecimento científico, formação técnica
          e desenvolvimento empreendedor.
        </p>

        {/* Documentos legais */}

        {legalLinks.length > 0 && (

          <nav
            aria-label="Informações legais"
            className="mt-6 flex flex-wrap
              items-center justify-center
              gap-x-6 gap-y-3"
          >

            {legalLinks.map((item) => (

              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#AFAFAF]
                  underline-offset-4
                  transition-colors
                  hover:text-[#E7C66A]
                  hover:underline
                  focus-visible:outline-2
                  focus-visible:outline-[#E7C66A]"
              >
                {item.label}
              </a>

            ))}

          </nav>

        )}

        {/* Identificação do fornecedor */}

        <address className="mt-6 space-y-1
          text-xs not-italic leading-relaxed
          text-[#AFAFAF]"
        >

          <p>
            {COMPANY.legalName || COMPANY.name}
          </p>

          {COMPANY.document && (
            <p>{COMPANY.document}</p>
          )}

          {COMPANY.address && (
            <p>{COMPANY.address}</p>
          )}

          {COMPANY.email && (
            <a
              href={`mailto:${COMPANY.email}`}
              className="hover:text-[#E7C66A]
                hover:underline"
            >
              {COMPANY.email}
            </a>
          )}

        </address>

        {/* Linha divisória */}

        <div
          aria-hidden="true"
          className="mx-auto my-6 h-px w-full
            max-w-3xl bg-linear-to-r
            from-transparent
            via-[#B18C3E]/20
            to-transparent"
        />

        {/* Direitos autorais */}

        <p className="text-xs leading-relaxed
          text-[#AFAFAF]"
        >
          &copy; {new Date().getFullYear()}{' '}
          {COMPANY.name}.
          Todos os direitos reservados.
        </p>

      </div>

    </footer>
  );
};

export default MentoringFooter;
