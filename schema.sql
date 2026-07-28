-- ==========================================================================
-- Tabela de produtos + Row Level Security
-- Rode isto no SQL Editor do Supabase (Project > SQL Editor > New query)
-- ==========================================================================

create table if not exists public.products (
  id           uuid primary key default gen_random_uuid(),
  cat          text not null,           -- categoria (ex: "fones", "cabos")
  cat_label    text,                    -- rótulo exibido da categoria
  name         text not null,
  description  text,                    -- descrição curta (card)
  description_long text,                -- descrição longa (página do produto)
  price        numeric,
  tag          text,                    -- selo opcional, ex: "Promoção"
  fotos        jsonb default '[]'::jsonb, -- array de URLs de imagem
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- Mantém updated_at em dia automaticamente
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- Ativa Row Level Security
alter table public.products enable row level security;

-- Qualquer visitante (mesmo sem login) pode ler o catálogo
drop policy if exists "Leitura pública" on public.products;
create policy "Leitura pública"
  on public.products
  for select
  using (true);

-- Só usuários autenticados (você, logado) podem inserir
drop policy if exists "Só autenticado insere" on public.products;
create policy "Só autenticado insere"
  on public.products
  for insert
  to authenticated
  with check (true);

-- Só usuários autenticados podem editar
drop policy if exists "Só autenticado edita" on public.products;
create policy "Só autenticado edita"
  on public.products
  for update
  to authenticated
  using (true)
  with check (true);

-- Só usuários autenticados podem excluir
drop policy if exists "Só autenticado exclui" on public.products;
create policy "Só autenticado exclui"
  on public.products
  for delete
  to authenticated
  using (true);
