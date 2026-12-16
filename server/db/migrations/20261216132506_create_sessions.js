export async function up(knex) {
    await knex.schema.createTable('sessions', function(table) {
      table.uuid('id').primary().defaultTo(knex.fn.uuid());
      table.uuid('user_id')
        .notNullable()
        .references('user_id')
        .inTable('users')
        .onDelete('CASCADE');
      
      table.text('token_hash').notNullable().unique();
      table.timestamp('expires_at', {useTz: true}).notNullable();
      table.timestamp('revoked_at', {useTz: true}).nullable();
      table.timestamp('created_at', {useTz: true}).notNullable().defaultTo(knex.fn.now());

      table.check("token_hash ~ '[^[:space:]]'", [], 'sessions_token_hash_not_empty');
      table.check('expires_at > created_at', [], 'sessions_expires_at_valid');
      table.check('revoked_at IS NULL OR revoked_at >= created_at', [], 'sessions_revoked_at_valid');

      table.index(['expires_at'], 'sessions_expires_at_idx');
      table.index(['user_id'], 'sessions_user_id_idx');
    })
}

export async function down(knex) {
  await knex.schema.dropTable('sessions');
}