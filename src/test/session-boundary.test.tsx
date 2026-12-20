import { act, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { it, expect, vi } from "vitest";
import { AuthProvider, useAuth } from "@/lib/auth-context";
const auth = vi.hoisted(() => ({
  router: { invalidate: vi.fn() },
  getUser: vi.fn(),
  emit: (_event: string, _session: { user: { id: string } } | null) => {},
}));
vi.mock("@tanstack/react-router", () => ({ useRouter: () => auth.router }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getUser: auth.getUser,
      onAuthStateChange: (fn: typeof auth.emit) => {
        auth.emit = fn;
        return { data: { subscription: { unsubscribe: vi.fn() } } };
      },
    },
  },
}));
function Current() {
  return <span>{useAuth().user?.id ?? "sem sessão"}</span>;
}
function setup() {
  const client = new QueryClient();
  render(
    <QueryClientProvider client={client}>
      <AuthProvider>
        <Current />
      </AuthProvider>
    </QueryClientProvider>,
  );
  return client;
}
it.each(["SIGNED_OUT", "SIGNED_IN"])("limpa dados da identidade anterior em %s", async (event) => {
  auth.getUser.mockResolvedValueOnce({ data: { user: { id: "A" } } });
  const client = setup();
  await screen.findByText("A");
  client.setQueryData(["my-account"], "sintético");
  client.setQueryData(["admin-clients"], "sintético");
  act(() => auth.emit(event, event === "SIGNED_OUT" ? null : { user: { id: "B" } }));
  expect(client.getQueryData(["my-account"])).toBeUndefined();
  expect(client.getQueryData(["admin-clients"])).toBeUndefined();
});
it("ignora resposta inicial atrasada após troca de identidade", async () => {
  let finish!: () => void;
  auth.getUser.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = () => resolve({ data: { user: { id: "A" } } });
      }),
  );
  setup();
  act(() => auth.emit("SIGNED_IN", { user: { id: "B" } }));
  await act(async () => finish());
  expect(screen.queryByText("B")).toBeTruthy();
});
it("mantém cache no evento repetido da mesma identidade", async () => {
  auth.getUser.mockResolvedValueOnce({ data: { user: { id: "A" } } });
  const client = setup();
  await screen.findByText("A");
  client.setQueryData(["my-account"], "sintético");
  act(() => auth.emit("SIGNED_IN", { user: { id: "A" } }));
  expect(client.getQueryData(["my-account"])).toBe("sintético");
});
