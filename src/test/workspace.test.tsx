import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { it, expect, vi, beforeEach } from "vitest";
import type { ReactNode, ComponentType } from "react";
import { Route as Account } from "@/routes/_authenticated/minha-conta";
import { Route as Client } from "@/routes/_authenticated/cliente";
import { Route as Admin } from "@/routes/_authenticated/admin.clientes";
const stub = vi.hoisted(() => ({
  call: vi.fn(),
  roles: ["client"],
  empty: false,
  enrolled: false,
}));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
  Link: ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
    <a className={className} href={to}>
      {children}
    </a>
  ),
}));
vi.mock("@/lib/auth-context", () => ({
  useAuth: () => ({ user: { user_metadata: { full_name: "Conta de demonstração" } } }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => stub.call }));
vi.mock("@/lib/portal.functions", () => ({
  myAccountOptions: { queryKey: ["my-account"] },
  adminClientsOptions: {},
  enrollCourse: 0,
  markUnitDone: 0,
  addTask: 0,
  moveTask: 0,
  deleteTask: 0,
  approveTask: 0,
  getClientFileUrl: 0,
  registerClientFile: 0,
  deleteClientFile: 0,
  createClientAccount: 0,
  createClientProject: 0,
}));
vi.mock("@/lib/course.functions", () => ({ publicCoursesOptions: "courses" }));
vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: vi.fn() }),
  useSuspenseQuery: (key: unknown) => ({
    data:
      key === "courses"
        ? [
            {
              id: "c",
              slug: "curso",
              title: "Curso de demonstração",
              units: [{ slug: "u", title: "Introdução", id: "u" }],
            },
          ]
        : {
            roles: stub.roles,
            clients: [
              { id: "a", name: "Equipe de demonstração" },
              { id: "b", name: "Outro grupo" },
            ],
            enrollments: stub.enrolled
              ? [{ course_slug: "curso", progress: [], id: "demo", created_at: "2026-01-01" }]
              : [],
            projects: stub.empty
              ? []
              : [
                  {
                    id: "p",
                    title: "Protótipo de demonstração",
                    description: "Exemplo sintético para revisão visual.",
                    client_id: "a",
                  },
                ],
            tasks: stub.empty
              ? []
              : ["todo", "doing", "done"].map((status, i) => ({
                  status,
                  id: status,
                  title: ["Revisar pauta", "Preparar telas", "Validar roteiro"][i],
                  project_id: "p",
                })),
            files: stub.empty
              ? []
              : [
                  {
                    id: "f",
                    project_id: "p",
                    title: "Roteiro de exemplo",
                    created_at: "2026-01-01",
                    size_bytes: 500,
                  },
                ],
          },
  }),
}));
function show(route: unknown) {
  const Page = (route as { options: { component: ComponentType } }).options.component;
  return render(<Page />);
}
beforeEach(() => {
  stub.call.mockReset();
  stub.roles = ["client"];
  stub.empty = false;
  stub.enrolled = false;
});
it.each(["student", "instructor", "visitor"])("A · limita atalhos para %s", (role) => {
  stub.roles = [role];
  const { container } = show(Account);
  expect(container.querySelector('a[href="/admin"],a[href="/cliente"]')).toBeNull();
  expect(Boolean(container.querySelector('a[href="/conteudos-reservados"]'))).toBe(
    role === "visitor",
  );
  expect(screen.getByText("Explorar a Academy")).toBeTruthy();
});
it("A · acumula vínculos na mesma conta", () => {
  stub.roles = ["admin", "client"];
  const { container } = show(Account);
  for (const url of ["/perfil", "/admin", "/cliente", "/conteudos-reservados"])
    expect(container.querySelector('a[href="' + url + '"]')).toBeTruthy();
});
it("A · abrir a unidade não grava progresso", async () => {
  stub.enrolled = true;
  show(Account);
  const link = screen.getByText("Introdução");
  link.addEventListener("click", (e) => e.preventDefault());
  fireEvent.click(link);
  expect(stub.call).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("checkbox"));
  await waitFor(() =>
    expect(stub.call).toHaveBeenCalledWith({ data: { enrollmentId: "demo", units: ["u"] } }),
  );
});
it("B · orienta cliente sem projetos", () => {
  stub.empty = true;
  show(Client);
  expect(screen.getByText(/Ainda não há projetos/)).toBeTruthy();
  expect(screen.queryByText("Aprovar etapa")).toBeNull();
});
it("B · oferece aceite só para a concluída e download sem URL no HTML", () => {
  const { container } = show(Client);
  expect(screen.getAllByText("Aprovar etapa")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Aprovar etapa Validar roteiro" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Baixar Roteiro de exemplo" })).toBeTruthy();
  expect(container.querySelector("a[download],input[type=file]")).toBeNull();
  expect(screen.queryByText("Excluir")).toBeNull();
});
it("B · move por botão sem arrastar", async () => {
  show(Client);
  fireEvent.click(screen.getByRole("button", { name: "Mover Revisar pauta para Fazendo" }));
  await screen.findByText(/Quadro atualizado/);
  expect(stub.call).toHaveBeenCalledWith({ data: { id: "todo", status: "doing" } });
  expect(document.activeElement?.getAttribute("aria-label")).toBe("Revisar pauta");
});
it("B · mantém a solicitação em caso de falha", async () => {
  stub.call.mockRejectedValueOnce(new Error("detalhe interno"));
  show(Client);
  const field = screen.getByLabelText("Nova tarefa") as HTMLInputElement;
  fireEvent.change(field, { target: { value: "Revisar" } });
  fireEvent.click(screen.getByRole("button", { name: /Adicionar tarefa/ }));
  expect((await screen.findByRole("alert")).textContent).not.toContain("detalhe interno");
  expect(field.value).toBe("Revisar");
});
it("C · filtra sem perder o caminho de volta", () => {
  show(Admin);
  const filter = screen.getByLabelText("Filtrar por cliente");
  fireEvent.change(filter, { target: { value: "b" } });
  expect(screen.queryByText("Validar roteiro")).toBeNull();
  expect(screen.getByText(/Nenhum projeto para este cliente/)).toBeTruthy();
  fireEvent.change(filter, { target: { value: "" } });
  expect(screen.getByText("Validar roteiro")).toBeTruthy();
});
it("C · separa ferramentas administrativas e identifica campos", () => {
  show(Admin);
  expect(screen.getByLabelText("Senha inicial").getAttribute("type")).toBe("password");
  expect(screen.getByLabelText("Excluir arquivo Roteiro de exemplo")).toBeTruthy();
  expect(screen.getByLabelText("Enviar entregável para Protótipo de demonstração")).toBeTruthy();
});
