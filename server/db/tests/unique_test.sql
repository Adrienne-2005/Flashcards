DO $$
DECLARE
  target_schema TEXT := 'public';
  target_table TEXT;
  unique_record RECORD;
  target_column TEXT;
  expected_constraint TEXT;
  expected_count CONSTANT INTEGER := 7;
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
  SELECT *
  FROM (
    VALUES 
      ('users', 'email_acc', 'users_email_acc_unique'),
      ('users', 'user_name', 'users_user_name_unique_ci'),
      ('registration_tokens', 'email_verification_id', 'registration_tokens_email_verification_id_unique'),
      ('registration_tokens', 'token_hash', 'registration_tokens_token_hash_unique'),
      ('password_reset_tokens', 'email_verification_id', 'password_reset_tokens_email_verification_id_unique'),
      ('password_reset_tokens', 'token_hash', 'password_reset_tokens_token_hash_unique'),
      ('sessions', 'token_hash', 'sessions_token_hash_unique')
  ) AS inventory(table_name, column_name, constraint_name)

  LOOP
  target_table := unique_record.table_name;
  target_column := unique_record.column_name;
  expected_constraint := unique_record.constraint_name;
  total_tests := total_tests + 1;

  BEGIN
    CASE expected_constraint
      WHEN 'users_email_acc_unique' THEN
        INSERT INTO public.users (user_id, email_acc, user_name, password_hash, email_verified_at)
        VALUES (gen_random_uuid(), 'testacc@example.invalid', 'UniqueTestUser', 'temporary_password_hash', NOW());

      WHEN 'users_user_name_unique_ci' THEN
        INSERT INTO public.users (user_id, email_acc, user_name, password_hash, email_verified_at)
        VALUES (gen_random_uuid(), 'uniqueuser@example.invalid', 'JESWERBATUMBAKAL', 'temporary_password_hash', NOW());
      
      WHEN 'registration_tokens_email_verification_id_unique' THEN
        INSERT INTO public.registration_tokens (id, email_verification_id, token_hash, expires_at)
        VALUES (gen_random_uuid(), '22222222-2222-4222-8222-222222222222', 'duplicate_registration_verification_hash', NOW() + INTERVAL '15 minutes');

      WHEN 'registration_tokens_token_hash_unique' THEN
        INSERT INTO public.registration_tokens (id, email_verification_id, token_hash, expires_at)
        VALUES (gen_random_uuid(), '44444444-4444-4444-8444-444444444444', 'temporary_registration_token_hash', NOW() + INTERVAL '15 minutes');

      WHEN 'password_reset_tokens_email_verification_id_unique' THEN
        INSERT INTO public.password_reset_tokens (id, user_id, email_verification_id, token_hash, expires_at)
        VALUES (gen_random_uuid(), '11111111-1111-4111-8111-111111111111', '44444444-4444-4444-8444-444444444444', 'duplicate_reset_verification_hash', NOW() + INTERVAL '15 minutes');

      WHEN 'password_reset_tokens_token_hash_unique' THEN
        INSERT INTO public.password_reset_tokens (id, user_id, email_verification_id, token_hash, expires_at)
        VALUES (gen_random_uuid(), '11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222222', 'temporary_password_reset_token_hash', NOW() + INTERVAL '15 minutes');
      
      WHEN 'sessions_token_hash_unique' THEN 
        INSERT INTO public.sessions (id, user_id, token_hash, expires_at)
        VALUES (gen_random_uuid(), '11111111-1111-4111-8111-111111111111', 'temporary_session_token_hash', NOW() + INTERVAL '7 days');

      ELSE
        RAISE EXCEPTION 'SQL EXCEPTION :: Unexpected constraint: %', expected_constraint;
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
            AND actual_constraint = expected_constraint
          THEN passed_tests := passed_tests + 1;
          RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
            target_table,
            expected_constraint,
            actual_sqlstate;

          ELSE failed_tests := failed_tests + 1;
          RAISE NOTICE 'SQL TEST :: FAIL | %.% | Expected: % | Actual: % | SQLSTATE: % | Message: %',
            target_table,
            target_column,
            expected_constraint,
            actual_constraint,
            actual_sqlstate,
            actual_message;

          END IF;
        END;
      END LOOP;

      IF total_tests IS DISTINCT FROM expected_count THEN
        RAISE EXCEPTION 'SQL EXCEPTION :: Expected % UNIQUE constraints, found %',
        expected_count,
        total_tests;
      END IF;

      RAISE NOTICE 'SQL TEST :: UNIQUE KEY TEST SUMMARY';
      RAISE NOTICE 'Total tests: %', total_tests;
      RAISE NOTICE 'Passed tests: %', passed_tests;
      RAISE NOTICE 'Failed tests: %', failed_tests;

      IF total_tests = expected_count
        AND passed_tests = expected_count
        AND failed_tests = 0
      THEN RAISE NOTICE 'SQL TEST :: OVERALL PASS';
      ELSE RAISE NOTICE 'SQL TEST :: OVERALL FAIL';

      END IF;
    END;
    $$;


