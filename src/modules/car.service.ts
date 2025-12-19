import { pool } from "../config/database"

const createcar=async(title:string,short:string,image:string,fuel:string,peaple:string,price:number)=>{
    // insert car item
    const result = await pool.query(`
        INSERT INTO cars(title,sport,image,fuel,peaple,price) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id
        `,[title,short,image,fuel,peaple,price]) 

        console.log(result)

}
const getcar=async()=>{
    const result = await pool.query(`
        SELECT * FROM cars;
        `)
    return result.rows
}

const signleget=async(id:string | undefined,res:any)=>{
    const result = await pool.query(`
        SELECT * FROM cars WHERE id=$1
        `,[id])

        if(result.rowCount==0){
           const data= res.status(404).json({sucess:false,message:"car item not found"})
           throw new Error(data)
    }


    return result.rows
}

const carput = async(title:string,sport:string,image:string,peaple:string,price:number,id:string | undefined)=>{
    const result = await pool.query(`
        UPDATE cars SET title=$1,sport=$2,image=$3,peaple=$4,price=$5 WHERE id=$6 RETURNING id
        `,[title,sport,image,peaple,price,id])
    
    const carid=result.rows[0].id

    const cardata = await pool.query(`
        SELECT * FROM cars WHERE id=$1
        `,[carid])

    return cardata.rows
}

const cardelete=async(id:string | undefined)=>{
    const result = await pool.query(`
       DELETE FROM cars WHERE id=$1 RETURNING *
        `,[id])

    return result.rows
}

export const carService={
    createcar,
    getcar,
    signleget,
    carput,
    cardelete
}