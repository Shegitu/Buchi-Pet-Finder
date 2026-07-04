const petService = require('./petService');
const externalPetService = require('./externalPetService');

function mapLocal(pet) {
  return {
    petId: pet.id,
    source: 'local',
    type: pet.type,
    gender: pet.gender,
    size: pet.size,
    age: pet.age,
    goodWithChildren: pet.good_with_children,
    photos: pet.photos
  };
}

function mapExternal(item) {
  return {
    petId: item.pet_id,
    source: item.source,
    type: item.type,
    gender: item.gender,
    size: item.size,
    age: item.age,
    goodWithChildren: item.good_with_children,
    photos: item.photos
  };
}

function matchesFilters(pet, req) {
  if (req.type && req.type.length > 0 && !req.type.map(t => t.toLowerCase()).includes(String(pet.type).toLowerCase())) {
    return false;
  }
  if (req.gender && req.gender.length > 0 && !req.gender.map(g => g.toLowerCase()).includes(String(pet.gender).toLowerCase())) {
    return false;
  }
  if (req.size && req.size.length > 0 && !req.size.map(s => s.toLowerCase()).includes(String(pet.size).toLowerCase())) {
    return false;
  }
  if (req.age && req.age.length > 0 && !req.age.map(a => a.toLowerCase()).includes(String(pet.age).toLowerCase())) {
    return false;
  }
  if (typeof req.goodWithChildren === 'boolean' && pet.goodWithChildren !== req.goodWithChildren) {
    return false;
  }
  return true;
}

async function searchPets(req) {
  const limit = req.limit && req.limit > 0 ? req.limit : 10;

  const localPets = await petService.findAll();
  const local = localPets.map(mapLocal);

  const external = await externalPetService.fetchPets(limit);
  const externalMapped = external.map(mapExternal);

  const combined = [...local, ...externalMapped].filter(p => matchesFilters(p, req));

  return combined.slice(0, limit);
}

module.exports = { searchPets };
