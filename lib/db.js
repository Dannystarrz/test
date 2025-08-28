import sql from "mssql";

const config = {
  // user: "sa", //process.env.DB_USER,
  user: process.env.DB_USER,
  // password: "Dannystar007d", //process.env.DB_PASSWORD,
  password: process.env.DB_PASSWORD,
  // server: "DANIEL-PC", //process.env.DB_SERVER, 
  server: process.env.DB_SERVER, 
  // database: "ACBregistration", //process.env.DB_DATABASE,
  database:  process.env.DB_DATABASE,
  port: parseInt(process.env.DB_PORT, 10),
  options: {
    encrypt: true,   
    trustServerCertificate: true,
  },
};

let pool;
export async function getDb() {
  if (!pool) {
    pool = await sql.connect(config);
  }
  return pool;
}
