export async function up(knex) {
    await knex.schema.createTable('password_reset_tokens', function(table) {
      table.uuid('id').primary().defaultTo(knex.fn.uuid());
      table.uuid('user_id')
        .notNullable()
        .references('user_id')
        .inTable('users')
        .onDelete('CASCADE');

      table.uuid('email_verification_id')
        .notNullable()
        .unique()
        .references('verification_id')
        .inTable('email_verifications')
        .onDelete('CASCADE');
      
      table.text('token_hash').notNullable().unique();
      table.timestamp('expires_at', {useTz: true}).notNullable();
      table.timestamp('used_at', {useTz: true}).nullable();
      table.timestamp('created_at', {useTz: true}).notNullable().defaultTo(knex.fn.now());

      table.check("token_hash ~ '[^[:space:]]'", [], 'password_reset_tokens_token_hash_not_empty');
      table.check('expires_at > created_at', [], 'password_reset_tokens_expires_at_valid');
      table.check('used_at IS NULL OR (used_at >= created_at AND used_at < expires_at)', [], 'password_reset_tokens_used_at_valid');

      table.index(['expires_at'], 'password_reset_tokens_expires_at_idx');
      table.index(['user_id'], 'password_reset_tokens_user_id_idx');
    })
}

export async function down(knex) {
  await knex.schema.dropTable('password_reset_tokens');
}

