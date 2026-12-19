import { useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

function FeedbackTitle({ children }: { children: string }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
  }, []);
  return (
    <h1 ref={title} tabIndex={-1} className="h3">
      {children}
    </h1>
  );
}

export function ContentError() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  async function retry() {
    if (pending) return;
    setPending(true);
    try {
      await router.invalidate();
    } finally {
      setPending(false);
    }
  }
  return (
    <main className="container py-5">
      <FeedbackTitle>Não foi possível abrir este conteúdo</FeedbackTitle>
      <p role="alert">O conteúdo está indisponível no momento. Tente novamente em instantes.</p>
      <button type="button" className="btn btn-primary" aria-disabled={pending} onClick={retry}>
        Tentar novamente
      </button>
      <a className="btn btn-link" href="/">
        Voltar ao início
      </a>
      <p role="status">{pending ? "Carregando conteúdo…" : ""}</p>
    </main>
  );
}

export function ContentNotFound() {
  return (
    <main className="container py-5">
      <FeedbackTitle>Conteúdo não encontrado</FeedbackTitle>
      <a href="/">Voltar ao início</a>
    </main>
  );
}
