import express from 'express';
import * as db from "./data/db.js";

const PORT=3000;
const app=express()
app.use(express.json())

app.get("/cars",(req,res)=>{
    const cars=db.getAllCars()
    res.status(200).json(cars);
})

app.get("/cars/:id",(req,res)=>{
    const car=db.getCarById(+req.params.id)
    if(!car){
        return res.status(404).json({message:"Car not found"});
    }
    res.status(200).json(car);
});

app.post("/cars",(req,res)=>{
    const {brand,model} =req.body;
    if(!brand||!model){
        return res.status(400).json({message:"Invalid data"})
    }
    try{
    const saved=db.saveCar(brand,model)
    const car =db.getCarById(saved.lastInsertRowid)
    res.status(201).json(car)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
});

app.put("/cars/:id",(req,res)=>{
    const id=+req.params.id;
    let car=db.getCarById(id);
    if(!car){
        return res.status(404).json({message:"Car not found"});
    }
    const {brand,model} =req.body;
    if(!brand||!model){
        return res.status(400).json({message:"Invalid data"})
    }
    try{
    db.updateCar(id,brand,model);
    car=db.getCarById(id)
    res.status(200).json(car)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
});

app.delete("/cars/:id",(req,res)=>{
    const car=db.getCarById(+req.params.id)
    if(!car){
        return res.status(404).json({message:"Car not found"});
    }
    db.deleteCar(+req.params.id)
    res.status(200).json({message:"Car deleted successfully"})
});

app.listen(PORT,()=>{
    console.log(`Server runs on port ${PORT}`)
})
