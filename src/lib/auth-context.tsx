import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import type { User } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { supabase } from "@/integrations/supabase/client";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;
    let receivedEvent = false;
    let identity: string | undefined;

    void supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!active || receivedEvent) return;
        identity = data.user?.id;
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => {
        if (active && !receivedEvent) setLoading(false);
      });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (!active) return;
      receivedEvent = true;
      const nextUser = session?.user ?? null;
      // Invalidating alone leaves data readable under shared query keys.
      if (event === "SIGNED_OUT" || identity !== nextUser?.id) {
        queryClient.clear();
      }
      identity = nextUser?.id;
      setUser(nextUser);
      setLoading(false);
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [queryClient, router]);

  const signOut = useCallback(async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    await router.navigate({ to: "/auth", replace: true });
  }, [queryClient, router]);

  const value = useMemo(() => ({ user, loading, signOut }), [loading, signOut, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return context;
}
