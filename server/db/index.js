const { Pool, types } = require("pg");

// NUMERIC (type 1700) comes back as a string by default, so turn it into a number
types.setTypeParser(1700, (value) => parseFloat(value));

// render gives one DATABASE_URL for supabase, locally pg reads PGHOST and the rest from .env
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      // supabase only accepts encrypted connections
      ssl: { rejectUnauthorized: false },
    })
  : new Pool();

// every route runs sql through this one function
module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
