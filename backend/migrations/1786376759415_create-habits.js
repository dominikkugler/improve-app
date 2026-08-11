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
    pgm.createTable('habits', {
        id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        user_id: {
            type: 'uuid',
            notNull: true,
            references: "users(id)",
            onDelete: 'CASCADE',
        },
        name: {
            type: 'text',
            notNull: true,
        },
        description: {
            type: 'text',
        },
        category: {
            type: 'text',
            check: "category IN ('HEALTH', 'LEARNING', 'WORK', 'HOBBY', 'PRODUCTIVITY', 'OTHER')",
        },
        tracking_type: {
            type: 'text',
            notNull: true,
            check: "tracking_type IN ('BINARY', 'NUMERIC')",
        },
        // tracking unit for numeric tracking type - how the habit is measured
        tracking_unit: {
            type: 'text',
            check: "tracking_unit IN ('MINUTES','HOURS', 'TIMES', 'KILOMETERS', 'PAGES', 'OTHER')",
        },
        tracking_unit_goal: {
            type: 'integer',
            check: 'tracking_unit_goal >= 1',
        },
        weekdays: {
            type: 'text[]',
            notNull: true,
            // ensure that the array doesn't contain duplicates and only contains valid weekdays
            check: "array_length(array(SELECT DISTINCT unnest(weekdays)), 1) = array_length(weekdays, 1) AND weekdays <@ ARRAY['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']",},
        created_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
        updated_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
        is_archived: {
            type: 'boolean',
            notNull: true,
            default: false,
        }
    });

    pgm.createTable('habit_logs', {
        id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        habit_id: {
            type: 'uuid',
            notNull: true,
            references: 'habits(id)',
            onDelete: 'CASCADE',
        },
        log_date: {
            type: 'date',
            notNull: true,
            default: pgm.func('current_date'),
        },
        tracking_unit_current_value: {
            type: 'integer',
            check: 'tracking_unit_current_value >= 0',
        },
        notes: {
            type: 'text',
        }
    })

    pgm.createConstraint('habit_logs', 'unique_habit_log_per_day', {
        unique: ['habit_id', 'log_date'],
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('habit_logs');
    pgm.dropTable('habits');
};
