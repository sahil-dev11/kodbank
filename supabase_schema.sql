-- Supabase Schema for KodBank

CREATE TABLE KodUser (
  uid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  balance BIGINT DEFAULT 100000,
  phone VARCHAR(50),
  role VARCHAR(50) DEFAULT 'customer'
);

CREATE TABLE UserToken (
  tid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token TEXT NOT NULL,
  uid UUID REFERENCES KodUser(uid) ON DELETE CASCADE,
  expiry TIMESTAMP NOT NULL
);
