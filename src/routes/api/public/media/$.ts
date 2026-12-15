import { createFileRoute } from "@tanstack/react-router";
import { isAllowedMediaFile, isMediaPath, MEDIA_BUCKET } from "@/lib/media";

// Mídias públicas do site (imagens, vídeos, áudios e livros enviados pelo painel).
// Só lê o repositório de mídias públicas; arquivos de clientes nunca passam por aqui.
export const Route = createFileRoute("/api/public/media/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!isMediaPath(path) || !isAllowedMediaFile(path)) return new Response("Arquivo não encontrado", { status: 404 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from(MEDIA_BUCKET).createSignedUrl(path, 3600);
        if (error || !data?.signedUrl) return new Response("Arquivo não encontrado", { status: 404 });
        return new Response(null, {
          status: 302,
          headers: { Location: data.signedUrl, "Cache-Control": "public, max-age=600" },
        });
      },
    },
  },
});
