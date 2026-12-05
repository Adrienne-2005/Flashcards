export async function up(knex) {
    await knex.schema.createTable('email_verifications', function(table) {
        table.uuid('verification_id').primary().defaultTo(knex.fn.uuid());
        table.string('email_acc', 254).notNullable();
        table.text('otp_hash').notNullable();
        table.string('purpose', 20).notNullable();
        table.integer('attempts').defaultTo(0).notNullable();

        table.timestamp('expires_at', {useTz: true}).notNullable();
        table.timestamp('verified_at', {useTz: true}).nullable();
        table.timestamp('created_at', {useTz: true}).notNullable().defaultTo(knex.fn.now());

        table.check('char_length(email_acc) > 0', [], 'email_verifications_email_acc_not_empty');
        table.check("email_acc !~ '[[:space:]]'", [], 'email_verifications_email_acc_no_whitespace');
        table.check('email_acc = lower(email_acc)', [], 'email_verifications_email_acc_lowercase');

        table.check("otp_hash ~ '[^[:space:]]'", [], 'email_verifications_otp_hash_not_empty');
        table.check("purpose IN ('registration', 'password_reset')", [], 'email_verifications_purpose_valid');
        table.check('attempts BETWEEN 0 AND 5', [], 'email_verifications_attempts_valid');

        table.check('expires_at > created_at', [], 'email_verifications_expires_at_valid');
        table.check('verified_at IS NULL OR (verified_at >= created_at AND verified_at < expires_at AND attempts < 5)', [], 'email_verifications_verified_at_valid');

        table.index(['email_acc', 'purpose', 'created_at'], 'email_verifications_lookup_idx');
        table.index(['expires_at'], 'email_verifications_expires_at_idx');
    });
};

export async function down(knex) {
    await knex.schema.dropTable('email_verifications');
};
