DO $$
DECLARE
  target_schema CONSTANT TEXT := 'public';
  expected_count CONSTANT INTEGER := 30;
  col_record RECORD;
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
    WITH fixtures(table_name, pk_column, record_id) AS (
      VALUES
        ('users', 'user_id', '11111111-1111-4111-8111-111111111111'::UUID),
        ('email_verifications', 'verification_id', '22222222-2222-4222-8222-222222222222'::UUID),
        ('registration_tokens', 'id', '33333333-3333-4333-8333-333333333333'::UUID),
        ('password_reset_tokens', 'id', '55555555-5555-4555-8555-555555555555'::UUID),
        ('sessions', 'id', '66666666-6666-4666-8666-666666666666'::UUID)
    )

    SELECT c.table_name, c.column_name, f.pk_column, f.record_id
    FROM information_schema.columns c
    JOIN fixtures f USING (table_name)
    WHERE c.table_schema = target_schema
      AND c.is_nullable = 'NO'
    ORDER BY c.table_name, c.ordinal_position

  LOOP
    total_tests := total_tests + 1;

    BEGIN
      EXECUTE FORMAT(
        'UPDATE %I.%I SET %I = NULL WHERE %I = $1',
        target_schema,
        col_record.table_name,
        col_record.column_name,
        col_record.pk_column
      ) USING col_record.record_id;

      GET DIAGNOSTICS affected_rows = ROW_COUNT;

      RAISE EXCEPTION 'SQL EXCEPTION :: %',
        CASE affected_rows
          WHEN 0 THEN 'No matching test record was updated'
          ELSE FORMAT(
            'Unexpected successful UPDATE: %s row(s)',
            affected_rows
          )
        END;

    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS
        actual_sqlstate = RETURNED_SQLSTATE,
        actual_schema = SCHEMA_NAME,
        actual_table = TABLE_NAME,
        actual_column = COLUMN_NAME,
        actual_message = MESSAGE_TEXT;

      IF (actual_sqlstate, actual_schema, actual_table, actual_column)
        IS NOT DISTINCT FROM
        ('23502', target_schema, col_record.table_name, col_record.column_name)
      THEN
        passed_tests := passed_tests + 1;

        RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
          col_record.table_name, col_record.column_name, actual_sqlstate;

      ELSE
        failed_tests := failed_tests + 1;

        RAISE NOTICE 'SQL TEST :: FAIL | %.% | % | %',
          col_record.table_name, col_record.column_name, actual_sqlstate, actual_message;
      END IF;
    END;
  END LOOP;

  RAISE NOTICE 'SQL TEST :: NOT NULL TEST SUMMARY';
  RAISE NOTICE 'Total tests: %', total_tests;
  RAISE NOTICE 'Passed tests: %', passed_tests;
  RAISE NOTICE 'Failed tests: %', failed_tests;

  RAISE NOTICE 'SQL TEST :: OVERALL %',
    CASE
      WHEN total_tests = expected_count
        AND passed_tests = expected_count
        AND failed_tests = 0
      THEN 'PASS'
      ELSE 'FAIL'
    END;
END;
$$;
