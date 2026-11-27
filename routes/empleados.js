const express=require('express');
const empleados=express.Router();
const db = require('../config/database');

empleados.get("/", async (req,res,next)=>{    
    const emp = await db.query("SELECT * FROM empleados");
    res.status(200).json({code:1, message:emp});
});

empleados.get("/buscar/:nombre", async (req, res, next) => {
    const nombre = req.params.nombre;
    const emp = await db.query("SELECT * FROM empleados WHERE nombre='" + nombre + "';");
    
    if (emp.length > 0) {
        return res.status(200).json({ code: 200, message: emp });
    }
    return res.status(404).json({ code: 404, message: "Empleado no encontrado" });
});

module.exports = empleados;