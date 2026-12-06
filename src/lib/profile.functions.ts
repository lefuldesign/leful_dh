import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { normalizeProfileInput, validateProfileInput, type ProfileInput } from "@/lib/profile-validation";

export const getMyProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url, created_at, updated_at")
      .eq("id", userId)
      .maybeSingle();

    if (error) throw new Error("Não foi possível carregar o perfil.");
    if (data) return data;

    const { data: created, error: createError } = await supabase
      .from("profiles")
      .insert({ id: userId })
      .select("id, full_name, avatar_url, created_at, updated_at")
      .single();

    if (createError) throw new Error("Não foi possível criar o perfil.");
    return created;
  });

export const updateMyProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: ProfileInput) => {
    const normalized = normalizeProfileInput(input);
    const validationError = validateProfileInput(normalized);
    if (validationError) throw new Error(validationError);
    return normalized;
  })
  .handler(async ({ data, context }) => {
    const { data: profile, error } = await context.supabase
      .from("profiles")
      .update({
        full_name: data.fullName,
        avatar_url: data.avatarUrl || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", context.userId)
      .select("id, full_name, avatar_url, created_at, updated_at")
      .single();

    if (error) throw new Error("Não foi possível salvar o perfil.");
    return profile;
  });

export const profileQueryOptions = queryOptions({
  queryKey: ["my-profile"],
  queryFn: () => getMyProfile(),
});
