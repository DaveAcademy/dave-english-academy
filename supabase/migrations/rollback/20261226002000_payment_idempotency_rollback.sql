-- Rollback for 20261226002000_payment_idempotency.sql (owner-approved only)
-- Restores previous record_student_payment (no idempotency key) and drops column/index.
drop function if exists public.record_student_payment(bigint,numeric,text,text,timestamp with time zone,uuid,date,date,text,text,uuid);
-- Then recreate previous 10-arg definition from prod snapshot if needed.
drop index if exists public.payment_transactions_idempotency_key_uidx;
alter table public.payment_transactions drop column if exists idempotency_key;
-- NOTE: restore previous function def manually from pre-migration snapshot before dropping column in production.
