import { Request, Response } from "express";
import { carService } from "./car.service";

const createcar=async(req:Request,res:Response)=>{
    const {title,sport,image,fuel,peaple,price}=req.body;
    try {
        const result = await carService.createcar(title,sport,image,fuel,peaple,price)

        res.status(200).json({sucess:true,message:"car item added sucessfully"})
    } catch (error:any) {
        res.status(500).json({sucess:false,message:"car item doesn't add",ERROR:error.message})
        
    }
}

const getcar=async(req:Request,res:Response)=>{
    try {
        const result = await carService.getcar()
        res.status(200).json({sucess:true,message:"get all cars sucessfully",data:result})
    } catch (error:any) {
        res.status(500).json({sucess:false,message:"cars data doesn't get",ERROR:error.message})
    }
}

const signleget=async(req:Request,res:Response)=>{
    const {id}=req.params;
    try {
        const result = await carService.signleget(id,res)
        res.status(200).json({sucess:true,message:"get all cars sucessfully",data:result})
    } catch (error:any) {
        res.status(500).json({sucess:false,message:"cars data doesn't get",ERROR:error.message})
    }
}


const createput=async(req:Request,res:Response)=>{
    const {title,sport,image,peaple,price}=req.body;
    const {id} = req.params;
    try {
        const result = await carService.carput(title,sport,image,peaple,price,id)

        res.status(200).json({sucess:true,message:"car update sucessfully",data:result})
    } catch (error:any) {
        res.status(500).json({sucess:false,message:"car item doesn't update",ERROR:error.message})
        
    }
}


const cardelete=async(req:Request,res:Response)=>{
    const {id}=req.params;
    try {
        const result = await carService.cardelete(id)
        res.status(200).json({sucess:true,message:"car delete sucessfully",data:result})
    } catch (error:any) {
        res.status(500).json({sucess:false,message:"cars data doesn't delete",ERROR:error.message})
    }
}

export const carController={
    createcar,
    getcar,
    signleget,
    createput,
    cardelete
}