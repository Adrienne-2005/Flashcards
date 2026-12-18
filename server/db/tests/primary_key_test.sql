DO $$
DECLARE
  target_schema CONSTANT TEXT := 'public';
  expected_count CONSTANT INTEGER := 5;
  pk_record RECORD;
  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;
  actual_sqlstate TEXT;
  actual_schema TEXT;
  actual_table TEXT;
  actual_constraint TEXT;
  actual_message TEXT;

BEGIN
  FOR pk_record IN
    WITH fixtures( table_name, pk_column, record_id, insert_columns, insert_values) AS (
      VALUES
      (
        'users',
        'user_id',
        '11111111-1111-4111-8111-111111111111'::UUID,
        'email_acc, user_name, password_hash, email_verified_at',
        '''duplicatepk@example.invalid'', ''DuplicatePKUser'', ''temporary_duplicate_password_hash'', NOW()'
      ),
      (
        'email_verifications',
        'verification_id',
        '22222222-2222-4222-8222-222222222222'::UUID,
        'email_acc, otp_hash, purpose, expires_at',
        '''duplicatepk@example.invalid'', ''temporary_duplicate_otp_hash'', ''password_reset'', NOW() + INTERVAL ''5 minutes'''
      ),
      (
        'registration_tokens',
        'id',
        '33333333-3333-4333-8333-333333333333'::UUID,
        'email_verification_id, token_hash, expires_at',
        '''44444444-4444-4444-8444-444444444444'', ''duplicate_registration_token_hash'', NOW() + INTERVAL ''15 minutes'''
      ),
      (
        'password_reset_tokens',
        'id',
        '55555555-5555-4555-8555-555555555555'::UUID,
        'user_id, email_verification_id, token_hash, expires_at',
        '''11111111-1111-4111-8111-111111111111'', ''22222222-2222-4222-8222-222222222222'', ''duplicate_password_reset_token_hash'', NOW() + INTERVAL ''15 minutes'''
      ),
      (
        'sessions',
        'id',
        '66666666-6666-4666-8666-666666666666'::UUID,
        'user_id, token_hash, expires_at',
        '''11111111-1111-4111-8111-111111111111'', ''temporary_token_otp_hash'', NOW() + INTERVAL ''7 days'''
      )
    ), inventory AS (
      SELECT tc.table_name, tc.constraint_name,
        ARRAY_AGG(
          kcu.column_name::TEXT
          ORDER BY kcu.ordinal_position
        ) AS pk_columns
      FROM information_schema.table_constraints tc
      JOIN information_schema.key_column_usage kcu
        ON tc.constraint_name = kcu.constraint_name
        AND tc.constraint_catalog = kcu.constraint_catalog
        AND tc.constraint_schema = kcu.constraint_schema
        AND tc.table_schema = kcu.table_schema
        AND tc.table_name = kcu.table_name
      WHERE tc.constraint_type = 'PRIMARY KEY'
        AND tc.table_schema = target_schema
      GROUP BY tc.table_name, tc.constraint_name
    )

    SELECT f.table_name, f.pk_column, f.record_id, f.insert_columns, f.insert_values, i.constraint_name, i.pk_columns
    FROM fixtures f
    LEFT JOIN inventory i USING (table_name)
    ORDER BY f.table_name

  LOOP
    total_tests := total_tests + 1;

    BEGIN
      IF pk_record.pk_columns
          IS DISTINCT FROM ARRAY[pk_record.pk_column]::TEXT[]
        OR pk_record.constraint_name
          IS DISTINCT FROM pk_record.table_name || '_pkey'
      THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: Unexpected PRIMARY KEY inventory for table: %',
          pk_record.table_name;
      END IF;

      EXECUTE FORMAT(
        'INSERT INTO %I.%I (%I, %s) VALUES ($1, %s)',
        target_schema, pk_record.table_name, pk_record.pk_column, pk_record.insert_columns, pk_record.insert_values
      ) USING pk_record.record_id;

      RAISE EXCEPTION
        'SQL EXCEPTION :: Unexpected successful INSERT';

    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS
        actual_sqlstate = RETURNED_SQLSTATE,
        actual_schema = SCHEMA_NAME,
        actual_table = TABLE_NAME,
        actual_constraint = CONSTRAINT_NAME,
        actual_message = MESSAGE_TEXT;

      IF (actual_sqlstate, actual_schema, actual_table, actual_constraint)
        IS NOT DISTINCT FROM
        ('23505', target_schema, pk_record.table_name, pk_record.constraint_name)
      THEN
        passed_tests := passed_tests + 1;

        RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
          pk_record.table_name, pk_record.constraint_name, actual_sqlstate;

      ELSE
        failed_tests := failed_tests + 1;

        RAISE NOTICE 'SQL TEST :: FAIL | %.% | % | %',
          pk_record.table_name, pk_record.table_name || '_pkey', actual_sqlstate, actual_message;
      END IF;
    END;
  END LOOP;

  RAISE NOTICE 'SQL TEST :: PRIMARY KEY TEST SUMMARY';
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
