-- ! BOILERPLATE FOR CHECKING A ROLEN AME AND STATUS

SELECT rolname, rolsuper, rolcanlogin, rolvaliduntil 
FROM pg_roles;

SELECT rolname, left(rolpassword, 15) AS hash_prefix 
FROM pg_authid 
WHERE rolcanlogin = true;

SELECT line_number, type, database, user_name, address, auth_method 
FROM pg_hba_file_rules;



