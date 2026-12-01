-- ============================================================
-- 线性代数刷题系统 · 用户系统建表脚本
-- 用法：Supabase 控制台 → SQL Editor → New query → 粘贴本文件全部内容 → Run
-- ============================================================

-- 每用户一行进度存档（state 为前端 state 的 JSON）
create table if not exists public.progress (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null unique references auth.users (id) on delete cascade,
  state      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 行级安全：每个用户只能读写自己的那一行
alter table public.progress enable row level security;

drop policy if exists "own progress select" on public.progress;
create policy "own progress select" on public.progress
  for select using (auth.uid() = user_id);

drop policy if exists "own progress insert" on public.progress;
create policy "own progress insert" on public.progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "own progress update" on public.progress;
create policy "own progress update" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own progress delete" on public.progress;
create policy "own progress delete" on public.progress
  for delete using (auth.uid() = user_id);

-- ============================================================
-- 别忘了：Authentication → Sign In / Providers → Email
-- 把 Confirm email 关掉，否则注册后要去邮箱点确认链接
-- ============================================================
