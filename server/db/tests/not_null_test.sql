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
    SELECT table_name, column_name
    FROM information_schema.columns
    WHERE table_schema = target_schema
      AND table_name IN (
        'users',
        'email_verifications',
        'registration_tokens',
        'password_reset_tokens',
        'sessions'
      )
      AND is_nullable = 'NO'
    ORDER BY table_name, ordinal_position

    LOOP target_table := col_record.table_name;

    CASE target_table
      WHEN 'users' THEN
        target_pk := 'user_id';
        target_id := '11111111-1111-4111-8111-111111111111';

      WHEN 'email_verifications' THEN
        target_pk := 'verification_id';
        target_id := '22222222-2222-4222-8222-222222222222';

      WHEN 'registration_tokens' THEN
        target_pk := 'id';
        target_id := '33333333-3333-4333-8333-333333333333';

      WHEN 'password_reset_tokens' THEN
        target_pk := 'id';
        target_id := '55555555-5555-4555-8555-555555555555';

      WHEN 'sessions' THEN
        target_pk := 'id';
        target_id := '66666666-6666-4666-8666-666666666666';

      ELSE RAISE EXCEPTION 'SQL EXCEPTION :: Unexpected table: %', target_table;
    END CASE;

    total_tests := total_tests + 1;

    BEGIN
      EXECUTE FORMAT ('UPDATE %I.%I SET %I = NULL WHERE %I = $1', target_schema, target_table, col_record.column_name, target_pk)
      USING target_id;
      GET DIAGNOSTICS affected_rows = ROW_COUNT;

      IF affected_rows = 0 
      THEN
        RAISE EXCEPTION 'SQL EXCEPTION :: No matching test record was updated';
      ELSE
        RAISE EXCEPTION 'SQL EXCEPTION :: Unexpected successful update: % row(s)',
          affected_rows;
      END IF;

      EXCEPTION
        WHEN OTHERS THEN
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
          THEN passed_tests := passed_tests + 1;

          RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
            target_table,
            col_record.column_name,
            actual_sqlstate;

          ELSE failed_tests := failed_tests + 1;

          RAISE NOTICE 'SQL TEST :: FAIL | %.% | % | %',
            target_table,
            col_record.column_name,
            actual_sqlstate,
            actual_message;

          END IF;

        END;
        END LOOP;

          RAISE NOTICE 'SQL TEST :: NOT NULL TEST SUMMARY';
          RAISE NOTICE 'Total tests: %', total_tests;
          RAISE NOTICE 'Passed tests: %', passed_tests;
          RAISE NOTICE 'Failed tests: %', failed_tests;

          IF total_tests = 30
            AND passed_tests = 30
            AND failed_tests = 0
          THEN RAISE NOTICE 'SQL TEST :: OVERALL PASS';
          ELSE RAISE NOTICE 'SQL TEST :: OVERALL FAIL';

        END IF;

      END;
      $$;