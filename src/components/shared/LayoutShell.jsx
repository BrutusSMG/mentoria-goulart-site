// src/components/shared/LayoutShell.jsx
"use client";
import { usePathname } from 'next/navigation';
import Header from '@/components/shared/Header';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import MentoringFooter from '@/components/mentoria/MentoringFooter';

// Lista de rotas que não devem ter Header/Navbar/Footer
const BARE_ROUTES = ['/ebook', '/conteudo', '/download', '/obrigado', '/admin', '/login', '/admin-login', '/alterar-senha', '/cadastro', '/esqueci-senha', '/resetar-senha', '/resetar-senha/confirmacao', '/aluno'];

export default function LayoutShell({ children, isBarePage: isBareFromServer }) {
  const pathname = usePathname();

  const isBarePage = 
    isBareFromServer || 
    BARE_ROUTES.some(route => pathname.startsWith(route));

  if (isBarePage) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <Navbar />
      {children}
      {pathname === '/mentoria' ? (
        <MentoringFooter />
      ) : (
        <Footer />
      )}
      <WhatsAppButton />
    </>
  );
}
