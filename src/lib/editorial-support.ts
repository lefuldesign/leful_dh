export const categories = [
  "Avaliar e priorizar",
  "Criar e evoluir",
  "Organizar conhecimento",
  "Preparar novas interações",
  "Preparar a equipe",
];
export function mediaUses(url: string, sources: Record<string, unknown>) {
  return Object.entries(sources)
    .filter(([, data]) => JSON.stringify(data)?.includes(url))
    .map(([name]) => name);
}

export async function refreshContent(
  client: import("@tanstack/react-query").QueryClient,
  page: string,
) {
  await Promise.all(
    ["admin-content", "public-content"].map((key) =>
      client.invalidateQueries({ queryKey: [key, page] }),
    ),
  );
}
