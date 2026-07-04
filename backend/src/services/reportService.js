const pool = require('../db/pool');

async function generateReport(fromDate, toDate) {
  const typeResult = await pool.query(
    `SELECT p.type AS type, COUNT(*)::int AS count
     FROM adoptions a
     JOIN pets p ON p.id = a.pet_id
     WHERE a.adoption_date BETWEEN $1 AND $2
     GROUP BY p.type`,
    [fromDate, toDate]
  );

  const weeklyResult = await pool.query(
    `SELECT to_char(date_trunc('week', a.adoption_date), 'YYYY-MM-DD') AS week_start,
            COUNT(*)::int AS count
     FROM adoptions a
     WHERE a.adoption_date BETWEEN $1 AND $2
     GROUP BY week_start
     ORDER BY week_start`,
    [fromDate, toDate]
  );

  const adoptedPetTypes = {};
  typeResult.rows.forEach(r => {
    adoptedPetTypes[r.type] = r.count;
  });

  const weeklyAdoptionRequests = {};
  weeklyResult.rows.forEach(r => {
    weeklyAdoptionRequests[r.week_start] = r.count;
  });

  return { adoptedPetTypes, weeklyAdoptionRequests };
}

module.exports = { generateReport };
