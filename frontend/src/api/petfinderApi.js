import client from './client';

export async function searchPets(filters) {
  const { data } = await client.post('/get_pets', filters);
  return data.pets;
}

export async function createPet(formData) {
  const { data } = await client.post('/create_pet', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return data;
}

export async function addCustomer(payload) {
  const { data } = await client.post('/add_customer', payload);
  return data;
}

export async function adoptPet(payload) {
  const { data } = await client.post('/adopt', payload);
  return data;
}

export async function getAdoptionRequests(fromDate, toDate) {
  const { data } = await client.get('/get_adoption_requests', {
    params: { from_date: fromDate, to_date: toDate }
  });
  return data.data;
}

export async function generateReport(fromDate, toDate) {
  const { data } = await client.post('/generate_report', { fromDate, toDate });
  return data.data;
}
