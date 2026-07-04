const axios = require('axios');

async function fetchPets(limit) {
  try {
    const url = 'https://api.thedogapi.com/v1/images/search';

    const response = await axios.get(url, {
      params: {
        limit: 10,
        has_breeds: true
      },
      headers: process.env.DOG_API_KEY ? { 'x-api-key': process.env.DOG_API_KEY } : {}
    });

    const data = response.data || [];
    const result = [];

    for (const item of data) {
      if (limit && result.length >= limit) break;

      let type = 'Dog';
      if (Array.isArray(item.breeds) && item.breeds.length > 0) {
        type = item.breeds[0].name || 'Dog';
      }

      result.push({
        pet_id: 'dogapi-' + item.id,
        source: 'petfinder',
        type,
        gender: 'male',
        size: 'medium',
        age: 'adult',
        good_with_children: true,
        photos: [item.url]
      });
    }

    return result;
  } catch (err) {
    return [];
  }
}

module.exports = { fetchPets };
