DO $$
DECLARE
  expected_count CONSTANT INTEGER := 4;
  rollback_state CONSTANT TEXT := 'P7002';
  total_tests INTEGER := 0;
  passed_tests INTEGER := 0;
  failed_tests INTEGER := 0;
  test_record RECORD;
  actual_sqlstate TEXT;
  actual_message TEXT;
  record_count BIGINT;
  test_passed BOOLEAN;

BEGIN
  CREATE TEMP TABLE kallo_transaction_test (
    id INTEGER PRIMARY KEY,
    test_value TEXT NOT NULL
  ) ON COMMIT DROP;

  FOR test_record IN
    SELECT *
    FROM (
      VALUES
        (1, 'Successful nested operation'),
        (2, 'Intentional rollback'),
        (3, 'Failed operation atomicity'),
        (4, 'Transaction recovery')
    ) AS inventory(test_id, test_name)

  LOOP
    total_tests := total_tests + 1;
    test_passed := FALSE;

    BEGIN
      DELETE FROM pg_temp.kallo_transaction_test;

      CASE test_record.test_id

        WHEN 1 THEN
          BEGIN
            INSERT INTO pg_temp.kallo_transaction_test
            VALUES (1, 'successful operation');
          END;

          SELECT COUNT(*)
          INTO record_count
          FROM pg_temp.kallo_transaction_test
          WHERE id = 1;

          test_passed := record_count = 1;

        WHEN 2 THEN
          BEGIN
            INSERT INTO pg_temp.kallo_transaction_test
            VALUES (2, 'rollback operation');

            RAISE EXCEPTION USING
              ERRCODE = rollback_state,
              MESSAGE = 'SQL TEST :: Intentional rollback';

          EXCEPTION WHEN SQLSTATE 'P7002' THEN
            NULL;
          END;

          SELECT COUNT(*)
          INTO record_count
          FROM pg_temp.kallo_transaction_test;

          test_passed := record_count = 0;

        WHEN 3 THEN
          BEGIN
            INSERT INTO pg_temp.kallo_transaction_test
            VALUES (3, 'first operation');

            INSERT INTO pg_temp.kallo_transaction_test
            VALUES (3, 'duplicate operation');

          EXCEPTION WHEN unique_violation THEN
            NULL;
          END;

          SELECT COUNT(*)
          INTO record_count
          FROM pg_temp.kallo_transaction_test;

          test_passed := record_count = 0;

        WHEN 4 THEN
          INSERT INTO pg_temp.kallo_transaction_test
          VALUES (4, 'preserved operation');

          BEGIN
            INSERT INTO pg_temp.kallo_transaction_test
            VALUES (5, 'temporary operation');

            RAISE EXCEPTION USING
              ERRCODE = rollback_state,
              MESSAGE = 'SQL TEST :: Intentional rollback';

          EXCEPTION WHEN SQLSTATE 'P7002' THEN
            NULL;
          END;

          INSERT INTO pg_temp.kallo_transaction_test
          VALUES (6, 'recovered operation');

          SELECT
            COUNT(*) = 2
            AND COUNT(*) FILTER (
              WHERE id IN (4, 6)
            ) = 2
          INTO test_passed
          FROM pg_temp.kallo_transaction_test;

      END CASE;

      IF test_passed IS DISTINCT FROM TRUE THEN
        RAISE EXCEPTION
          'SQL EXCEPTION :: Transaction verification failed';
      END IF;

      passed_tests := passed_tests + 1;

      RAISE NOTICE 'SQL TEST :: PASS | %',
        test_record.test_name;

    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS
        actual_sqlstate = RETURNED_SQLSTATE,
        actual_message = MESSAGE_TEXT;

      failed_tests := failed_tests + 1;

      RAISE NOTICE 'SQL TEST :: FAIL | % | SQLSTATE: % | Message: %',
        test_record.test_name, actual_sqlstate, actual_message;
    END;
  END LOOP;

  DROP TABLE pg_temp.kallo_transaction_test;

  IF total_tests IS DISTINCT FROM expected_count THEN
    RAISE EXCEPTION
      'SQL EXCEPTION :: Expected % transaction tests, found %',
      expected_count, total_tests;
  END IF;

  RAISE NOTICE 'SQL TEST :: TRANSACTION TEST SUMMARY';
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
