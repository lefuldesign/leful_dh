import { useAuth } from "@/lib/auth-context";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({ to: "/auth", search: { redirect: location.href }, replace: true });
    }
    return { verifiedAccountId: data.user.id };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { user, loading } = useAuth();
  const { verifiedAccountId } = Route.useRouteContext();
  if (loading || !user || user.id !== verifiedAccountId)
    return <p role="status">Verificando acesso…</p>;
  return <Outlet key={user.id} />;
}
