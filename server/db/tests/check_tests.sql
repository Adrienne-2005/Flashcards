DO $$
DECLARE
  target_schema TEXT := 'public';
  check_record RECORD;
  target_pk TEXT;
  target_id UUID;
  expected_schema TEXT;
  expected_table TEXT;
  expected_constraint TEXT;
  constraint_definition TEXT;
  isolated_test BOOLEAN;
  test_ready BOOLEAN;
  expected_count CONSTANT INTEGER := 26;
  affected_rows BIGINT;
  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;
  direct_passed INTEGER := 0;
  isolated_passed INTEGER := 0;
  actual_sqlstate TEXT;
  actual_schema TEXT;
  actual_table TEXT;
  actual_constraint TEXT;
  actual_message TEXT;

BEGIN
  FOR check_record IN
    WITH fixtures(table_name, pk_column, record_id) AS (
      VALUES
        ('users', 'user_id', '11111111-1111-4111-8111-111111111111'::UUID),
        ('email_verifications', 'verification_id', '22222222-2222-4222-8222-222222222222'::UUID),
        ('registration_tokens', 'id', '33333333-3333-4333-8333-333333333333'::UUID),
        ('password_reset_tokens', 'id', '55555555-5555-4555-8555-555555555555'::UUID),
        ('sessions', 'id', '66666666-6666-4666-8666-666666666666'::UUID)
    ), inventory(table_name, constraint_name, assignment) AS (
      VALUES
        ('users', 'users_email_acc_format', 'email_acc = ''invalidemail'''),
        ('users', 'users_email_acc_lowercase', 'email_acc = ''TEST@example.invalid'''),
        ('users', 'users_email_acc_no_whitespace', 'email_acc = ''test user@example.invalid'''),
        ('users', 'users_email_acc_not_empty', 'email_acc = '''''),
        ('users', 'users_email_verified_at_valid', 'email_verified_at = acc_created_at + INTERVAL ''1 second'''),
        ('users', 'users_password_hash_not_empty', 'password_hash = '''''),
        ('users', 'users_updated_at_valid', 'acc_updated_at = acc_created_at - INTERVAL ''1 second'''),
        ('users', 'users_user_name_allowed_chars', 'user_name = ''invalid@user'''),
        ('users', 'users_user_name_length', 'user_name = ''ab'''),

        ('email_verifications', 'email_verifications_attempts_valid', 'attempts = 6, verified_at = NULL'),
        ('email_verifications', 'email_verifications_email_acc_lowercase', 'email_acc = ''TEST@example.invalid'''),
        ('email_verifications', 'email_verifications_email_acc_no_whitespace', 'email_acc = ''test user@example.invalid'''),
        ('email_verifications', 'email_verifications_email_acc_not_empty', 'email_acc = '''''),
        ('email_verifications', 'email_verifications_expires_at_valid', 'expires_at = created_at, verified_at = NULL'),
        ('email_verifications', 'email_verifications_otp_hash_not_empty', 'otp_hash = '''''),
        ('email_verifications', 'email_verifications_purpose_valid', 'purpose = ''invalid'''),
        ('email_verifications', 'email_verifications_verified_at_valid', 'verified_at = created_at - INTERVAL ''1 second'''),

        ('registration_tokens', 'registration_tokens_expires_at_valid', 'expires_at = created_at, used_at = NULL'),
        ('registration_tokens', 'registration_tokens_token_hash_not_empty', 'token_hash = '''''),
        ('registration_tokens', 'registration_tokens_used_at_valid', 'used_at = created_at - INTERVAL ''1 second'''),

        ('password_reset_tokens', 'password_reset_tokens_expires_at_valid', 'expires_at = created_at, used_at = NULL'),
        ('password_reset_tokens', 'password_reset_tokens_token_hash_not_empty', 'token_hash = '''''),
        ('password_reset_tokens', 'password_reset_tokens_used_at_valid', 'used_at = created_at - INTERVAL ''1 second'''),

        ('sessions', 'sessions_expires_at_valid', 'expires_at = created_at'),
        ('sessions', 'sessions_revoked_at_valid', 'revoked_at = created_at - INTERVAL ''1 second'''),
        ('sessions', 'sessions_token_hash_not_empty', 'token_hash = ''''')
    )

    SELECT i.table_name, i.constraint_name, i.assignment, f.pk_column, f.record_id
    FROM inventory i
    LEFT JOIN fixtures f USING (table_name)

  LOOP
    total_tests := total_tests + 1;
    target_pk := check_record.pk_column;
    target_id := check_record.record_id;
    expected_schema := target_schema;
    expected_table := check_record.table_name;
    expected_constraint := check_record.constraint_name;

    isolated_test := expected_constraint IN (
      'users_email_acc_no_whitespace',
      'users_email_acc_not_empty'
    );

    test_ready := FALSE;

    BEGIN
      IF target_pk IS NULL OR target_id IS NULL THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: Missing fixture mapping for %',
          check_record.table_name;
      END IF;

      IF isolated_test THEN
        SELECT pg_get_constraintdef(oid)
        INTO STRICT constraint_definition
        FROM pg_constraint
        WHERE conrelid = FORMAT('%I.%I', target_schema, expected_table)::REGCLASS
          AND conname = expected_constraint
          AND contype = 'c';

        CREATE TEMP TABLE check_test_isolated (
          LIKE public.users
        ) ON COMMIT DROP;

        EXECUTE FORMAT(
          'INSERT INTO pg_temp.check_test_isolated SELECT * FROM %I.%I WHERE %I = $1',
          target_schema, expected_table, target_pk
        ) USING target_id;

        GET DIAGNOSTICS affected_rows = ROW_COUNT;

        IF affected_rows <> 1 THEN
          RAISE EXCEPTION
            'SQL EXCEPTION :: Expected one fixture, found %',
            affected_rows;
        END IF;

        EXECUTE FORMAT(
          'ALTER TABLE pg_temp.check_test_isolated ADD CONSTRAINT %I %s',
          expected_constraint, constraint_definition
        );

        expected_schema := pg_my_temp_schema()::REGNAMESPACE::TEXT;
        expected_table := 'check_test_isolated';
      END IF;

      test_ready := TRUE;

      EXECUTE FORMAT(
        'UPDATE %I.%I SET %s WHERE %I = $1',
        expected_schema, expected_table, check_record.assignment, target_pk
      ) USING target_id;

      GET DIAGNOSTICS affected_rows = ROW_COUNT;

      RAISE EXCEPTION 'SQL EXCEPTION :: %',
        CASE affected_rows
          WHEN 0 THEN 'No matching test record'
          ELSE FORMAT('Unexpected successful UPDATE: %s row(s)', affected_rows)
        END;

    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS
        actual_sqlstate = RETURNED_SQLSTATE,
        actual_schema = SCHEMA_NAME,
        actual_table = TABLE_NAME,
        actual_constraint = CONSTRAINT_NAME,
        actual_message = MESSAGE_TEXT;

      IF test_ready
        AND (actual_sqlstate, actual_schema, actual_table, actual_constraint)
        IS NOT DISTINCT FROM
        ('23514', expected_schema, expected_table, expected_constraint)
      THEN
        passed_tests := passed_tests + 1;

        IF isolated_test THEN
          isolated_passed := isolated_passed + 1;
        ELSE
          direct_passed := direct_passed + 1;
        END IF;

        RAISE NOTICE 'SQL TEST :: PASS | %.% | % | %',
          check_record.table_name, expected_constraint, actual_sqlstate,
          CASE WHEN isolated_test THEN 'ISOLATED' ELSE 'DIRECT' END;

      ELSE
        failed_tests := failed_tests + 1;

        RAISE NOTICE 'SQL TEST :: FAIL | %.% | Actual: % | SQLSTATE: % | Message: %',
          check_record.table_name, expected_constraint, actual_constraint, actual_sqlstate, actual_message;
      END IF;
    END;
  END LOOP;

  IF total_tests IS DISTINCT FROM expected_count THEN
    RAISE EXCEPTION
      'SQL EXCEPTION :: Expected % CHECK tests, found %',
      expected_count,
      total_tests;
  END IF;

  RAISE NOTICE 'SQL TEST :: CHECK CONSTRAINT TEST SUMMARY';
  RAISE NOTICE 'Total tests: %', total_tests;
  RAISE NOTICE 'Passed tests: %', passed_tests;
  RAISE NOTICE 'Failed tests: %', failed_tests;
  RAISE NOTICE 'Direct tests passed: %', direct_passed;
  RAISE NOTICE 'Isolated tests passed: %', isolated_passed;

  RAISE NOTICE 'SQL TEST :: OVERALL %',
    CASE
      WHEN passed_tests = expected_count
        AND failed_tests = 0
        AND direct_passed = 24
        AND isolated_passed = 2
      THEN 'PASS'
      ELSE 'FAIL'
    END;
END;
$$;
