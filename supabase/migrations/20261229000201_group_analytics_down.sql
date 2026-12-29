-- Down: remove the Group Analytics RPCs (no data was changed by them).
drop function if exists public.get_group_attention(date, date);
drop function if exists public.get_group_analytics(date, date);
