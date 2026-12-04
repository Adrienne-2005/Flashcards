import { pool } from '../../src/config/db.js';

async function getProgramsArrayMap(selectedProgramCodes) {
    if (!selectedProgramCodes.length) return {};

    // I'M GONNA IMPORT KNEX.JS SOON FOR SHORTER QUERIES
    const query = `
        SELECT
            p.code AS program_code,
            COALESE(array_agg(c.title ORDER BY c.title) FILER (WHERE c.id IS NOT NULL), '{}) AS course_list
        FROM programs p
        LEFT JOIN courses c ON p.id = c.program_id
        WHERE p.code = ANY($1::text[])
        GROUP BY p.code;
    `;

    const { rows } = await pool.query(query, [selectedProgramCodes]);

    return rows.reduce( function(acc, row) {
        acc[row.program_code] = row.course_list
        return acc;
    }, {});
};

export {getProgramsArrayMap};


