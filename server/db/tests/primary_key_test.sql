DO $$
DECLARE
  target_schema TEXT := 'public';
  target_table TEXT;
  pk_record RECORD;
  target_pk TEXT;
  target_id UUID;
  expected_pk TEXT;
  expected_constraint TEXT;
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
    SELECT tc.table_name, kcu.column_name, tc.constraint_name
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu
    ON tc.constraint_name = kcu.constraint_name
      AND tc.constraint_catalog = kcu.constraint_catalog
      AND tc.constraint_schema = kcu.constraint_schema
      AND tc.table_schema = kcu.table_schema
      AND tc.table_name = kcu.table_name
    
    WHERE tc.constraint_type = 'PRIMARY KEY'
      AND tc.table_schema = target_schema
      AND tc.table_name IN (
        'users',
        'email_verifications',
        'registration_tokens',
        'password_reset_tokens',
        'sessions'
      )
    ORDER BY tc.table_name, kcu.ordinal_position
    LOOP
      target_table := pk_record.table_name;
      target_pk := pk_record.column_name;
    
    CASE target_table
      WHEN 'users' THEN
        target_id := '11111111-1111-4111-8111-111111111111';
        expected_pk := 'user_id';
        expected_constraint := 'users_pkey';

      WHEN 'email_verifications' THEN
        target_id := '22222222-2222-4222-8222-222222222222';
        expected_pk := 'verification_id';
        expected_constraint := 'email_verifications_pkey';

      WHEN 'registration_tokens' THEN
        target_id := '33333333-3333-4333-8333-333333333333';
        expected_pk := 'id';
        expected_constraint := 'registration_tokens_pkey';

      WHEN 'password_reset_tokens' THEN
        target_id := '55555555-5555-4555-8555-555555555555';
        expected_pk := 'id';
        expected_constraint := 'password_reset_tokens_pkey';

      WHEN 'sessions' THEN
        target_id := '66666666-6666-4666-8666-666666666666';
        expected_pk := 'id';
        expected_constraint := 'sessions_pkey';

      ELSE
        RAISE EXCEPTION 'SQL EXCEPTION :: Unexpected table: %', target_table;
    END CASE;

    IF target_pk IS DISTINCT FROM expected_pk
      OR pk_record.constraint_name IS DISTINCT FROM expected_constraint
    THEN
      RAISE EXCEPTION
        'SQL EXCEPTION :: Unexpected PRIMARY KEY inventory for table: %',
        target_table;
    END IF;

    total_tests := total_tests + 1;

    BEGIN
      CASE target_table
      WHEN 'users' THEN
      INSERT INTO public.users (user_id, email_acc, user_name, password_hash, email_verified_at)
      VALUES (target_id, 'duplicatepk@example.invalid', 'DuplicatePKUser', 'temporary_duplicate_password_hash', NOW());

      WHEN 'email_verifications' THEN
      INSERT INTO public.email_verifications (verification_id, email_acc, otp_hash, purpose, expires_at)
      VALUES (target_id, 'duplicatepk@example.invalid', 'temporary_duplicate_otp_hash', 'password_reset', NOW() + INTERVAL '5 minutes');

      WHEN 'registration_tokens' THEN
      INSERT INTO public.registration_tokens (id, email_verification_id, token_hash, expires_at)    
      VALUES (target_id,'44444444-4444-4444-8444-444444444444','duplicate_registration_token_hash',NOW() + INTERVAL '15 minutes');
      
      WHEN 'password_reset_tokens' THEN
      INSERT INTO public.password_reset_tokens (id, user_id, email_verification_id, token_hash, expires_at)
      VALUES (target_id, '11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222222', 'duplicate_password_reset_token_hash', NOW() + INTERVAL '15 minutes');

      WHEN 'sessions' THEN
      INSERT INTO public.sessions (id, user_id, token_hash, expires_at)
      VALUES (target_id, '11111111-1111-4111-8111-111111111111', 'temporary_token_otp_hash', NOW() + INTERVAL '7 days');

      ELSE RAISE EXCEPTION 'SQL EXCEPTION :: Unexpected table: %', target_table;
      END CASE;

      RAISE EXCEPTION 'SQL EXCEPTION :: Unexpected successful INSERT';

      EXCEPTION
        WHEN OTHERS THEN
          GET STACKED DIAGNOSTICS
            actual_sqlstate = RETURNED_SQLSTATE,
            actual_schema = SCHEMA_NAME,
            actual_table = TABLE_NAME,
            actual_constraint = CONSTRAINT_NAME,
            actual_message = MESSAGE_TEXT;

          IF actual_sqlstate = '23505'
            AND actual_schema = target_schema
            AND actual_table = target_table
            AND actual_constraint = pk_record.constraint_name
          THEN passed_tests := passed_tests + 1;

          RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
            target_table,
            pk_record.constraint_name,
            actual_sqlstate;

          ELSE failed_tests := failed_tests + 1;

          RAISE NOTICE 'SQL TEST :: FAIL | %.% | % | %',
            target_table,
            pk_record.constraint_name,
            actual_sqlstate,
            actual_message;

          END IF;

        END;
        END LOOP;
          IF total_tests IS DISTINCT FROM 5 THEN
            RAISE EXCEPTION
              'SQL EXCEPTION :: Expected 5 PRIMARY KEY constraints, found %',
              total_tests;
          END IF;

          RAISE NOTICE 'SQL TEST :: PRIMARY KEY TEST SUMMARY';
          RAISE NOTICE 'Total tests: %', total_tests;
          RAISE NOTICE 'Passed tests: %', passed_tests;
          RAISE NOTICE 'Failed tests: %', failed_tests;

          IF total_tests = 5
            AND passed_tests = 5
            AND failed_tests = 0
          THEN RAISE NOTICE 'SQL TEST :: OVERALL PASS';
          ELSE RAISE NOTICE 'SQL TEST :: OVERALL FAIL';

        END IF;

      END;
      $$;

      


