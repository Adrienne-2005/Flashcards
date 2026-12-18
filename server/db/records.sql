-- !TEMPORARY SCRIPT FOR CHECKING THE ENTIRE RECORDS OF THE PGADMIN
-- !Code provided by GPT for checks purposes only
-- !Subject to be removed or deleted soon

WITH current_records AS (
  SELECT 'users' AS table_name, TO_JSONB(t) AS record_data
  FROM public.users t

  UNION ALL

  SELECT 'email_verifications', TO_JSONB(t)
  FROM public.email_verifications t

  UNION ALL

  SELECT 'registration_tokens', TO_JSONB(t)
  FROM public.registration_tokens t

  UNION ALL

  SELECT 'password_reset_tokens', TO_JSONB(t)
  FROM public.password_reset_tokens t

  UNION ALL

  SELECT 'sessions', TO_JSONB(t)
  FROM public.sessions t
),
missing_records AS (
  SELECT * FROM pg_temp.primary_key_test_snapshot
  EXCEPT ALL
  SELECT * FROM current_records
),
unexpected_records AS (
  SELECT * FROM current_records
  EXCEPT ALL
  SELECT * FROM pg_temp.primary_key_test_snapshot
)
SELECT
  (SELECT COUNT(*) FROM current_records) AS current_count,
  (SELECT COUNT(*) FROM pg_temp.primary_key_test_snapshot) AS snapshot_count,
  (SELECT COUNT(*) FROM missing_records) AS missing_count,
  (SELECT COUNT(*) FROM unexpected_records) AS unexpected_count;