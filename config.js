// Configuração do Supabase.
// A chave "anon/publishable" é pública por natureza: a proteção dos dados vem das regras (RLS)
// definidas em supabase/schema.sql, que só deixam usuários logados ler e escrever.
window.APP_CONFIG = {
  SUPABASE_URL: "https://rkgmkuqqxiehvivvqpvi.supabase.co",       // ex.: https://xxxxxxxx.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_jjPdEA3MvWD73effMaC8yA_6NtCDjJj"   // Project Settings > API Keys > anon / publishable
};
