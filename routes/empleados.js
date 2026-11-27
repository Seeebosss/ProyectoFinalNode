const express=require('express');
const empleados=express.Router();
const db = require('../config/database');

empleados.get("/", async (req,res,next)=>{    
    const emp = await db.query("SELECT * FROM empleados");
    res.status(200).json(emp);
});

module.exports = empleados;