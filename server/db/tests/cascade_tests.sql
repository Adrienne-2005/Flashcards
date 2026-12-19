
DO $$
DECLARE
  target_schema CONSTANT TEXT := 'public';
  expected_count CONSTANT INTEGER := 4;
  rollback_state CONSTANT TEXT := 'P7001';

  cascade_record RECORD;
  affected_rows BIGINT;
  parent_exists BOOLEAN;
  child_exists BOOLEAN;
  scenario_passed BOOLEAN;

  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;

  actual_sqlstate TEXT;
  actual_message TEXT;

BEGIN
  FOR cascade_record IN
    WITH inventory(parent_table, parent_pk, parent_id, child_table, child_fk, child_id) AS (
      VALUES
        (
          'email_verifications',
          'verification_id',
          '22222222-2222-4222-8222-222222222222'::UUID,
          'registration_tokens',
          'email_verification_id',
          '33333333-3333-4333-8333-333333333333'::UUID
        ),
        (
          'email_verifications',
          'verification_id',
          '44444444-4444-4444-8444-444444444444'::UUID,
          'password_reset_tokens',
          'email_verification_id',
          '55555555-5555-4555-8555-555555555555'::UUID
        ),
        (
          'users',
          'user_id',
          '11111111-1111-4111-8111-111111111111'::UUID,
          'password_reset_tokens',
          'user_id',
          '55555555-5555-4555-8555-555555555555'::UUID
        ),
        (
          'users',
          'user_id',
          '11111111-1111-4111-8111-111111111111'::UUID,
          'sessions',
          'user_id',
          '66666666-6666-4666-8666-666666666666'::UUID
        )
    )
    SELECT * FROM inventory

  LOOP
    total_tests := total_tests + 1;
    scenario_passed := FALSE;

    BEGIN
      EXECUTE FORMAT(
        'SELECT EXISTS (SELECT 1 FROM %I.%I WHERE %I = $1)',
        target_schema, cascade_record.parent_table, cascade_record.parent_pk
      ) INTO parent_exists
      USING cascade_record.parent_id;

      EXECUTE FORMAT(
        'SELECT EXISTS (SELECT 1 FROM %I.%I WHERE id = $1 AND %I = $2)',
        target_schema, cascade_record.child_table, cascade_record.child_fk
      ) INTO child_exists
      USING
        cascade_record.child_id, cascade_record.parent_id;

      IF NOT parent_exists OR NOT child_exists THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: Missing parent or child fixture';
      END IF;

      EXECUTE FORMAT(
        'DELETE FROM %I.%I WHERE %I = $1',
        target_schema, cascade_record.parent_table, cascade_record.parent_pk
      ) USING cascade_record.parent_id;

      GET DIAGNOSTICS affected_rows = ROW_COUNT;

      IF affected_rows IS DISTINCT FROM 1 THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: Expected 1 parent deletion, found %',
          affected_rows;
      END IF;

      EXECUTE FORMAT(
        'SELECT EXISTS (SELECT 1 FROM %I.%I WHERE %I = $1)',
        target_schema, cascade_record.parent_table, cascade_record.parent_pk
      ) INTO parent_exists
      USING cascade_record.parent_id;

      EXECUTE FORMAT(
        'SELECT EXISTS (
          SELECT 1 FROM %I.%I WHERE id = $1
        )',
        target_schema,
        cascade_record.child_table
      ) INTO child_exists
      USING cascade_record.child_id;

      IF parent_exists OR child_exists THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: CASCADE deletion failed';
      END IF;

      scenario_passed := TRUE;

      RAISE EXCEPTION USING
        ERRCODE = rollback_state,
        MESSAGE = 'SQL TEST :: Restore deleted fixtures';

    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS
        actual_sqlstate = RETURNED_SQLSTATE,
        actual_message = MESSAGE_TEXT;

      IF actual_sqlstate = rollback_state
        AND scenario_passed
      THEN
        passed_tests := passed_tests + 1;

        RAISE NOTICE 'SQL TEST :: PASS | %.% -> %.% | RESTORED',
          cascade_record.parent_table, cascade_record.parent_pk, cascade_record.child_table, cascade_record.child_fk;

      ELSE
        failed_tests := failed_tests + 1;

        RAISE NOTICE 'SQL TEST :: FAIL | % -> % | SQLSTATE: % | Message: %',
          cascade_record.parent_table, cascade_record.child_table, actual_sqlstate, actual_message;
      END IF;
    END;
  END LOOP;

  IF total_tests IS DISTINCT FROM expected_count THEN
    RAISE EXCEPTION
      'SQL EXCEPTION :: Expected % CASCADE tests, found %',
      expected_count, total_tests;
  END IF;

  RAISE NOTICE 'SQL TEST :: CASCADE TEST SUMMARY';
  RAISE NOTICE 'SQL TEST :: TOTAL: %', total_tests;
  RAISE NOTICE 'SQL TEST :: PASSED: %', passed_tests;
  RAISE NOTICE 'SQL TEST :: FAILED: %', failed_tests;

  RAISE NOTICE 'SQL TEST :: OVERALL %',
    CASE
      WHEN passed_tests = expected_count
        AND failed_tests = 0
      THEN 'PASS'
      ELSE 'FAIL'
    END;
END;
$$;
