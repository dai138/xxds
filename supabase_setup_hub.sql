-- ============================================================
-- 综合刷题系统 · 云端同步建表脚本（hub_progress）
-- 用法：Supabase 控制台 → SQL Editor → New query → 粘贴本文件全部内容 → Run
-- 说明：与旧版线代站（progress 表）互不影响；账号共用同一 Supabase 项目，
--       第一次登录时会自动把旧站 progress 里的进度迁移到本表。
-- ============================================================

-- 每用户一行进度存档（state 为前端整站 state 的 JSON，含四科进度）
create table if not exists public.hub_progress (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null unique references auth.users (id) on delete cascade,
  state      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 行级安全：每个用户只能读写自己的那一行
alter table public.hub_progress enable row level security;

drop policy if exists "own hub select" on public.hub_progress;
create policy "own hub select" on public.hub_progress
  for select using (auth.uid() = user_id);

drop policy if exists "own hub insert" on public.hub_progress;
create policy "own hub insert" on public.hub_progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "own hub update" on public.hub_progress;
create policy "own hub update" on public.hub_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own hub delete" on public.hub_progress;
create policy "own hub delete" on public.hub_progress
  for delete using (auth.uid() = user_id);

-- ============================================================
-- 在 Authentication → Sign In / Providers 启用 Email 及新用户注册，
-- 关闭 Confirm email 后保存。此设置适用于共用该项目的所有站点。
-- ============================================================
