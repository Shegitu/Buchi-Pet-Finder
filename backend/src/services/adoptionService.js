const pool = require('../db/pool');
const { AppError, NotFoundError } = require('../utils/AppError');
const petService = require('./petService');
const customerService = require('./customerService');

async function createAdoption(petId, customerId) {
  await petService.getPetEntityById(petId);
  await customerService.getCustomerById(customerId);

  const dup = await pool.query(
    `SELECT id FROM adoptions WHERE pet_id = $1 AND customer_id = $2 AND status = 'PENDING'`,
    [petId, customerId]
  );

  if (dup.rows.length > 0) {
    throw new AppError('Duplicate adoption request');
  }

  const { rows } = await pool.query(
    `INSERT INTO adoptions (pet_id, customer_id, status, adoption_date)
     VALUES ($1, $2, 'PENDING', CURRENT_DATE) RETURNING id`,
    [petId, customerId]
  );

  return { adoptionId: rows[0].id };
}

async function getAllAdoptions() {
  const { rows } = await pool.query('SELECT * FROM adoptions ORDER BY created_at DESC');
  return rows;
}

async function getAdoptionById(id) {
  const { rows } = await pool.query('SELECT * FROM adoptions WHERE id = $1', [id]);
  if (rows.length === 0) {
    throw new NotFoundError('Adoption not found');
  }
  return rows[0];
}

async function deleteAdoption(id) {
  await getAdoptionById(id);
  await pool.query('DELETE FROM adoptions WHERE id = $1', [id]);
}

async function updateAdoptionStatus(id, status) {
  const valid = ['PENDING', 'APPROVED', 'REJECTED'];
  if (!status || !valid.includes(status.toUpperCase())) {
    throw new AppError('Invalid status');
  }

  await getAdoptionById(id);

  const { rows } = await pool.query(
    'UPDATE adoptions SET status = $1 WHERE id = $2 RETURNING *',
    [status.toUpperCase(), id]
  );

  return rows[0];
}

async function getAdoptionsByCustomer(customerId) {
  const { rows } = await pool.query('SELECT * FROM adoptions WHERE customer_id = $1', [customerId]);
  return rows;
}

async function getAdoptionsByPet(petId) {
  const { rows } = await pool.query('SELECT * FROM adoptions WHERE pet_id = $1', [petId]);
  return rows;
}

async function getAdoptionsByStatus(status) {
  const { rows } = await pool.query('SELECT * FROM adoptions WHERE status = $1', [status.toUpperCase()]);
  return rows;
}

async function getRequestsByDateRange(fromDate, toDate) {
  const { rows } = await pool.query(
    `SELECT a.*, c.name AS customer_name, c.phone AS customer_phone,
            p.type AS pet_type, p.gender AS pet_gender, p.size AS pet_size,
            p.age AS pet_age, p.good_with_children AS pet_good_with_children
     FROM adoptions a
     JOIN customers c ON c.id = a.customer_id
     JOIN pets p ON p.id = a.pet_id
     WHERE a.adoption_date BETWEEN $1 AND $2
     ORDER BY a.adoption_date DESC`,
    [fromDate, toDate]
  );

  return rows.map(r => ({
    customerId: r.customer_id,
    customerPhone: r.customer_phone,
    customerName: r.customer_name,
    petId: r.pet_id,
    type: r.pet_type,
    gender: r.pet_gender,
    size: r.pet_size,
    age: r.pet_age,
    goodWithChildren: r.pet_good_with_children
  }));
}

module.exports = {
  createAdoption,
  getAllAdoptions,
  getAdoptionById,
  deleteAdoption,
  updateAdoptionStatus,
  getAdoptionsByCustomer,
  getAdoptionsByPet,
  getAdoptionsByStatus,
  getRequestsByDateRange
};
