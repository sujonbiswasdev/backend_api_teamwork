import { Pool } from 'pg'
import config from './config'
export const pool = new Pool({
    connectionString:config.db_url
})

const initialDB=async()=>{
    await pool.query(`
        CREATE TABLE IF NOT EXISTS cars(
        id uuid DEFAULT uuid_generate_v4 (),
        title TEXT NOT NULL,
        sport VARCHAR(100) NOT NULL,
        image TEXT NOT NULL,
        fuel TEXT NOT NULL,
        peaple VARCHAR(100),
        price INT NOT NULL CHECK (price>0),
        created_on TIMESTAMP DEFAULT NOW()
        )
        `)

}

export default initialDB