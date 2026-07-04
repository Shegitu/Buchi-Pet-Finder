CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  type VARCHAR(100) NOT NULL,
  gender VARCHAR(50) NOT NULL,
  size VARCHAR(50) NOT NULL,
  age VARCHAR(50),
  good_with_children BOOLEAN NOT NULL DEFAULT false,
  owner VARCHAR(255),
  photos TEXT[] NOT NULL DEFAULT '{}',
  source VARCHAR(50) NOT NULL DEFAULT 'local',
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS adoptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  adoption_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pets_type ON pets(type);
CREATE INDEX IF NOT EXISTS idx_adoptions_pet_id ON adoptions(pet_id);
CREATE INDEX IF NOT EXISTS idx_adoptions_customer_id ON adoptions(customer_id);
CREATE INDEX IF NOT EXISTS idx_adoptions_date ON adoptions(adoption_date);
