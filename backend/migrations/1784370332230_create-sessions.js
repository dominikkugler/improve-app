/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createTable('sessions', {
       id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()')},
       user_id: { type: 'uuid', notNull: true, references: 'users(id)', onDelete: 'CASCADE' },
       refresh_token_hash: { type: 'varchar(255)', notNull: true, unique: true },
       expires_at: { type: 'timestamp with time zone', notNull: true },
       created_at: { type: 'timestamp with time zone', notNull: true, default: pgm.func('current_timestamp')},
       revoked_at: { type: 'timestamp with time zone' },
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('sessions');
};
