const pool = require('../db/pool');
const { NotFoundError } = require('../utils/AppError');

async function getAllCustomers() {
  const { rows } = await pool.query('SELECT * FROM customers ORDER BY created_at DESC');
  return rows;
}

async function getCustomerById(id) {
  const { rows } = await pool.query('SELECT * FROM customers WHERE id = $1', [id]);
  if (rows.length === 0) {
    throw new NotFoundError('Customer not found');
  }
  return rows[0];
}

async function findByPhone(phone) {
  const { rows } = await pool.query('SELECT * FROM customers WHERE phone = $1', [phone]);
  return rows[0] || null;
}

async function addCustomer(name, phone, email) {
  const existing = await findByPhone(phone);
  if (existing) {
    return { customerId: existing.id };
  }

  const { rows } = await pool.query(
    'INSERT INTO customers (name, phone, email) VALUES ($1, $2, $3) RETURNING id',
    [name, phone, email || null]
  );

  return { customerId: rows[0].id };
}

async function deleteCustomer(id) {
  await getCustomerById(id);
  await pool.query('DELETE FROM customers WHERE id = $1', [id]);
}

module.exports = {
  getAllCustomers,
  getCustomerById,
  findByPhone,
  addCustomer,
  deleteCustomer
};
