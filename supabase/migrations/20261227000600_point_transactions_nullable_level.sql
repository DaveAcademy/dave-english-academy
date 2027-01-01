-- Independent students (level NULL) must be able to receive point transactions.
-- Existing rows/calculations unchanged. Trigger validate_point_transaction_level()
-- already accepts (student.level IS NULL AND tx.level IS NULL).
-- Rollback (only safe if no NULL-level point_transactions rows exist):
--   ALTER TABLE public.point_transactions DROP CONSTRAINT IF EXISTS point_transactions_level_check;
--   ALTER TABLE public.point_transactions ADD CONSTRAINT point_transactions_level_check
--     CHECK ((level = ANY (ARRAY['A'::text,'D'::text,'B'::text,'C'::text])));
--   ALTER TABLE public.point_transactions ALTER COLUMN level SET NOT NULL;

BEGIN;
ALTER TABLE public.point_transactions ALTER COLUMN level DROP NOT NULL;
ALTER TABLE public.point_transactions DROP CONSTRAINT IF EXISTS point_transactions_level_check;
ALTER TABLE public.point_transactions ADD CONSTRAINT point_transactions_level_check
  CHECK (level IS NULL OR level = ANY (ARRAY['A'::text,'B'::text,'C'::text,'D'::text]));
COMMIT;
