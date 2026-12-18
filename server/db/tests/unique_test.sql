DO $$
DECLARE
  target_schema CONSTANT TEXT := 'public';
  expected_count CONSTANT INTEGER := 7;
  unique_record RECORD;
  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;
  actual_sqlstate TEXT;
  actual_schema TEXT;
  actual_table TEXT;
  actual_constraint TEXT;
  actual_message TEXT;

BEGIN
  FOR unique_record IN
    WITH inventory(table_name, column_name, constraint_name, insert_columns, insert_values) AS (
      VALUES
        (
          'users',
          'email_acc',
          'users_email_acc_unique',
          'user_id, email_acc, user_name, password_hash, email_verified_at',
          'gen_random_uuid(), ''testacc@example.invalid'', ''UniqueTestUser'', ''temporary_password_hash'', NOW()'
        ),
        (
          'users',
          'user_name',
          'users_user_name_unique_ci',
          'user_id, email_acc, user_name, password_hash, email_verified_at',
          'gen_random_uuid(), ''uniqueuser@example.invalid'', ''JESWERBATUMBAKAL'', ''temporary_password_hash'', NOW()'
        ),
        (
          'registration_tokens',
          'email_verification_id',
          'registration_tokens_email_verification_id_unique',
          'id, email_verification_id, token_hash, expires_at',
          'gen_random_uuid(), ''22222222-2222-4222-8222-222222222222'', ''duplicate_registration_verification_hash'', NOW() + INTERVAL ''15 minutes'''
        ),
        (
          'registration_tokens',
          'token_hash',
          'registration_tokens_token_hash_unique',
          'id, email_verification_id, token_hash, expires_at',
          'gen_random_uuid(), ''44444444-4444-4444-8444-444444444444'', ''temporary_registration_token_hash'', NOW() + INTERVAL ''15 minutes'''
        ),
        (
          'password_reset_tokens',
          'email_verification_id',
          'password_reset_tokens_email_verification_id_unique',
          'id, user_id, email_verification_id, token_hash, expires_at',
          'gen_random_uuid(), ''11111111-1111-4111-8111-111111111111'', ''44444444-4444-4444-8444-444444444444'', ''duplicate_reset_verification_hash'', NOW() + INTERVAL ''15 minutes'''
        ),
        (
          'password_reset_tokens',
          'token_hash',
          'password_reset_tokens_token_hash_unique',
          'id, user_id, email_verification_id, token_hash, expires_at',
          'gen_random_uuid(), ''11111111-1111-4111-8111-111111111111'', ''22222222-2222-4222-8222-222222222222'', ''temporary_password_reset_token_hash'', NOW() + INTERVAL ''15 minutes'''
        ),
        (
          'sessions',
          'token_hash',
          'sessions_token_hash_unique',
          'id, user_id, token_hash, expires_at',
          'gen_random_uuid(), ''11111111-1111-4111-8111-111111111111'', ''temporary_session_token_hash'', NOW() + INTERVAL ''7 days'''
        )
    )

    SELECT * FROM inventory

  LOOP
    total_tests := total_tests + 1;

    BEGIN
      EXECUTE FORMAT(
        'INSERT INTO %I.%I (%s) VALUES (%s)',
        target_schema, unique_record.table_name, unique_record.insert_columns, unique_record.insert_values
      );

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
        ('23505', target_schema, unique_record.table_name, unique_record.constraint_name)
      THEN
        passed_tests := passed_tests + 1;

        RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
          unique_record.table_name, unique_record.constraint_name, actual_sqlstate;

      ELSE
        failed_tests := failed_tests + 1;

        RAISE NOTICE 'SQL TEST :: FAIL | %.% | Expected: % | Actual: % | SQLSTATE: % | Message: %',
          unique_record.table_name, unique_record.column_name, unique_record.constraint_name, actual_constraint, actual_sqlstate, actual_message;
      END IF;
    END;
  END LOOP;

  IF total_tests IS DISTINCT FROM expected_count THEN
    RAISE EXCEPTION
      'SQL EXCEPTION :: Expected % UNIQUE tests, found %',
      expected_count, total_tests;
  END IF;

  RAISE NOTICE 'SQL TEST :: UNIQUE KEY TEST SUMMARY';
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
