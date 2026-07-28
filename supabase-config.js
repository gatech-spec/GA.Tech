// ==========================================================================
// Configuração do cliente Supabase — GA Tech
// Usado por products-loader.js (index.html e produto.html)
// A chave abaixo é a "anon/public key", protegida por Row Level Security
// no Supabase. É normal e seguro ela ficar exposta no front-end.
// ==========================================================================
const SUPABASE_URL = "https://uynuntszmonmlbrekaia.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV5bnVudHN6bW9ubWxicmVrYWlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5NDkxODgsImV4cCI6MjEwMDUyNTE4OH0.ZHxvsEcsPPFxfB7IkwdfyOuVrd2OsjpPf5HhAzPuuiQ";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
