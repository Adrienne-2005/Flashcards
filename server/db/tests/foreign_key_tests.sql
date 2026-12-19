DO $$
DECLARE
  target_schema CONSTANT TEXT := 'public';
  expected_count CONSTANT INTEGER := 4;
  invalid_id CONSTANT UUID := '00000000-0000-0000-0000-000000000000';
  fk_record RECORD;
  affected_rows BIGINT;
  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;
  actual_sqlstate TEXT;
  actual_schema TEXT;
  actual_table TEXT;
  actual_constraint TEXT;
  actual_message TEXT;
  
BEGIN
  FOR fk_record IN
    WITH fixtures(table_name, pk_column, record_id) AS (
      VALUES 
      ('registration_tokens', 'id', '33333333-3333-4333-8333-333333333333'::UUID),
      ('password_reset_tokens', 'id', '55555555-5555-4555-8555-555555555555'::UUID),
      ('sessions', 'id', '66666666-6666-4666-8666-666666666666'::UUID)
    ), inventory(table_name, column_name, constraint_name) AS (
      VALUES  
      ('registration_tokens', 'email_verification_id', 'registration_tokens_email_verification_id_foreign'),
      ('password_reset_tokens', 'email_verification_id', 'password_reset_tokens_email_verification_id_foreign'),
      ('password_reset_tokens', 'user_id', 'password_reset_tokens_user_id_foreign'),
      ('sessions', 'user_id', 'sessions_user_id_foreign')
    )

    SELECT i.table_name, i.column_name, i.constraint_name, f.pk_column, f.record_id
    FROM inventory i
    LEFT JOIN fixtures f USING (table_name)

  LOOP
    total_tests := total_tests + 1;

    BEGIN
      IF fk_record.pk_column IS NULL
        OR fk_record.record_id IS NULL
      THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: Missing fixture mapping for %',
          fk_record.table_name;
      END IF;

      EXECUTE FORMAT(
        'UPDATE %I.%I SET %I = $1 WHERE %I = $2',
        target_schema,
        fk_record.table_name,
        fk_record.column_name,
        fk_record.pk_column
      ) USING invalid_id, fk_record.record_id;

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
        actual_constraint = CONSTRAINT_NAME,
        actual_message = MESSAGE_TEXT;

      IF (actual_sqlstate, actual_schema, actual_table, actual_constraint)
        IS NOT DISTINCT FROM
        ('23503', target_schema, fk_record.table_name, fk_record.constraint_name)
      THEN
        passed_tests := passed_tests + 1;

        RAISE NOTICE 'SQL TEST :: PASS | %.% | %',
          fk_record.table_name,
          fk_record.constraint_name,
          actual_sqlstate;

      ELSE
        failed_tests := failed_tests + 1;

        RAISE NOTICE 'SQL TEST :: FAIL | %.% | Expected: % | Actual: % | SQLSTATE: % | Message: %',
          fk_record.table_name,
          fk_record.column_name,
          fk_record.constraint_name,
          actual_constraint,
          actual_sqlstate,
          actual_message;
      END IF;
    END;
  END LOOP;
END;
$$;
