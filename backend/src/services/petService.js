const pool = require('../db/pool');
const { NotFoundError } = require('../utils/AppError');
const { filesToUrls } = require('./fileStorageService');

async function createPet(data, files) {
  const photos = filesToUrls(files);

  const { rows } = await pool.query(
    `INSERT INTO pets (name, type, gender, size, age, good_with_children, owner, photos, source)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'local')
     RETURNING id`,
    [
      data.name || null,
      data.type,
      data.gender,
      data.size,
      data.age,
      data.goodWithChildren === 'true' || data.goodWithChildren === true,
      data.owner || null,
      photos
    ]
  );

  return { petId: rows[0].id };
}

async function getPetEntityById(id) {
  const { rows } = await pool.query('SELECT * FROM pets WHERE id = $1', [id]);
  if (rows.length === 0) {
    throw new NotFoundError('Pet not found');
  }
  return rows[0];
}

async function getPetById(id) {
  const pet = await getPetEntityById(id);
  return {
    id: pet.id,
    name: pet.name,
    type: pet.type,
    age: pet.age,
    photos: pet.photos
  };
}

async function deletePet(id) {
  await getPetEntityById(id);
  await pool.query('DELETE FROM pets WHERE id = $1', [id]);
}

async function uploadPhotos(id, files) {
  const pet = await getPetEntityById(id);
  const newUrls = filesToUrls(files);
  const merged = [...(pet.photos || []), ...newUrls];

  const { rows } = await pool.query(
    'UPDATE pets SET photos = $1 WHERE id = $2 RETURNING *',
    [merged, id]
  );

  return {
    id: rows[0].id,
    name: rows[0].name,
    type: rows[0].type,
    age: rows[0].age,
    photos: rows[0].photos
  };
}

async function findAll() {
  const { rows } = await pool.query('SELECT * FROM pets ORDER BY created_at DESC');
  return rows;
}

async function filterPets(type) {
  if (!type) return findAll();
  const { rows } = await pool.query(
    'SELECT * FROM pets WHERE LOWER(type) = LOWER($1) ORDER BY created_at DESC',
    [type]
  );
  return rows;
}

module.exports = {
  createPet,
  getPetEntityById,
  getPetById,
  deletePet,
  uploadPhotos,
  findAll,
  filterPets
};
