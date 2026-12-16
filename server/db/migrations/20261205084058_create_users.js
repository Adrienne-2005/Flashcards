export async function up(knex) {
    await knex.schema.createTable('users', function(table) {
        table.uuid('user_id').primary().defaultTo(knex.fn.uuid());
        table.string('email_acc', 254).notNullable().unique();
        table.string('user_name', 20).notNullable();
        table.text('password_hash').notNullable();
        table.timestamp('email_verified_at', {useTz: true}).notNullable();
        table.timestamp('acc_created_at', {useTz: true}).notNullable().defaultTo(knex.fn.now());
        table.timestamp('acc_updated_at', {useTz: true}).notNullable().defaultTo(knex.fn.now());

        table.check('char_length(email_acc) > 0', [], 'users_email_acc_not_empty');
        table.check("email_acc !~ '[[:space:]]'", [], 'users_email_acc_no_whitespace');
        table.check('email_acc = lower(email_acc)', [], 'users_email_acc_lowercase');
        table.check("email_acc ~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$'", [], 'users_email_acc_format');

        table.check('char_length(user_name) BETWEEN 3 AND 20', [], 'users_user_name_length');
        table.check("user_name ~ '^[A-Za-z0-9]+$'", [], 'users_user_name_allowed_chars');

        table.check("password_hash ~ '[^[:space:]]'", [], 'users_password_hash_not_empty');

        table.check('email_verified_at <= acc_created_at', [], 'users_email_verified_at_valid');
        table.check('acc_updated_at >= acc_created_at', [], 'users_updated_at_valid');

        
    });

    return knex.raw(`CREATE UNIQUE INDEX users_user_name_unique_ci ON users (LOWER(user_name))`);
}

export function down(knex) {
    return knex.schema.dropTable('users');
};
