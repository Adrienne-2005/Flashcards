DO $$
DECLARE
  target_schema TEXT := 'public';
  target_table TEXT;
  col_record RECORD;
  target_pk TEXT;
  target_id UUID;
  affected_rows BIGINT;
  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;
  actual_sqlstate TEXT;
  actual_schema TEXT;
  actual_table TEXT;
  actual_column TEXT;
  actual_message TEXT;

BEGIN
  FOR col_record IN
    SELECT c.table_name, c.column_name, t.pk, t.id
    FROM information_schema.columns c
    JOIN ( VALUES
      ('users', 'user_id', '11111111-1111-4111-8111-111111111111'::uuid),
      ('email_verifications', 'verification_id', '22222222-2222-4222-8222-222222222222'::uuid),
      ('registration_tokens', 'id', '33333333-3333-4333-8333-333333333333'::uuid),
      ('password_reset_tokens', 'id', '55555555-5555-4555-8555-555555555555'::uuid),
      ('sessions', 'id', '66666666-6666-4666-8666-666666666666'::uuid)
    ) AS t(tbl, pk, id) ON t.tbl = c.table_name
    
    WHERE c.table_schema = target_schema
      AND c.is_nullable = 'NO'
    ORDER BY c.table_name, c.ordinal_position
  LOOP
    target_table := col_record.table_name;
    target_pk := col_record.pk;
    target_id := col_record.id;
    total_tests := total_tests + 1;

    BEGIN
      EXECUTE FORMAT(
        'UPDATE %I.%I SET %I = NULL WHERE %I = $1',
        target_schema, target_table, col_record.column_name, target_pk
      ) USING target_id;
      GET DIAGNOSTICS affected_rows = ROW_COUNT;

      RAISE EXCEPTION 'SQL EXCEPTION :: %',
        CASE WHEN affected_rows = 0
            THEN 'No matching test record was updated'
            ELSE 'Unexpected successful update: ' || affected_rows || ' row(s)'
        END;

    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS
        actual_sqlstate = RETURNED_SQLSTATE,
        actual_schema = SCHEMA_NAME,
        actual_table = TABLE_NAME,
        actual_column = COLUMN_NAME,
        actual_message = MESSAGE_TEXT;

      IF actual_sqlstate = '23502'
        AND actual_schema = target_schema
        AND actual_table = target_table
        AND actual_column = col_record.column_name
      THEN
        passed_tests := passed_tests + 1;
        RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
          target_table, col_record.column_name, actual_sqlstate;
      ELSE
        failed_tests := failed_tests + 1;
        RAISE NOTICE 'SQL TEST :: FAIL | %.% | % | %',
          target_table, col_record.column_name, actual_sqlstate, actual_message;
      END IF;
    END;
  END LOOP;

  RAISE NOTICE 'SQL TEST :: NOT NULL TEST SUMMARY';
  RAISE NOTICE 'Total tests: %', total_tests;
  RAISE NOTICE 'Passed tests: %', passed_tests;
  RAISE NOTICE 'Failed tests: %', failed_tests;

  IF total_tests = 30 AND passed_tests = 30 AND failed_tests = 0 THEN
    RAISE NOTICE 'SQL TEST :: OVERALL PASS';
  ELSE
    RAISE NOTICE 'SQL TEST :: OVERALL FAIL';
  END IF;
END;
$$;