export async function up(knex) {
    await knex.schema.createTable('registration_tokens', function(table) {
      table.uuid('id').primary().defaultTo(knex.fn.uuid());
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

      table.check("token_hash ~ '[^[:space:]]'", [], 'registration_tokens_token_hash_not_empty');
      table.check('expires_at > created_at', [], 'registration_tokens_expires_at_valid');
      table.check('used_at IS NULL OR (used_at >= created_at AND used_at < expires_at)', [], 'registration_tokens_used_at_valid');

      table.index(['expires_at'], 'registration_tokens_expires_at_idx');
    })
}

export async function down(knex) {
  await knex.schema.dropTable('registration_tokens');
}
