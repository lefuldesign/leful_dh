// Cliente do Supabase existente da LeFul (formulário de contato).
// A chave pública é publicável e pode ficar no código; defina-a aqui quando disponível.
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://uycxgjzhawzvblaqlpdc.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_LEFUL_SUPABASE_PUBLISHABLE_KEY || '';

const missing = {
  functions: {
    invoke: async () => ({ data: null, error: new Error('Formulário ainda não conectado (chave pública ausente).') }),
  },
};

export const supabase = SUPABASE_PUBLISHABLE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: true, autoRefreshToken: true } })
  : missing;
