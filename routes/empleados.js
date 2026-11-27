const express=require('express');
const empleados=express.Router();
const db = require('../config/database');

//Mostrar todos los empleados (pruebas)
empleados.get("/", async (req,res,next)=>{    
    const emp = await db.query("SELECT * FROM empleados");
    res.status(200).json({code:1, message:emp});
});


//Este es el codigo para buscar empleaddos por nombre
empleados.get("/:nombre", async (req, res, next) => {
    const nombre = req.params.nombre;
    const emp = await db.query("SELECT * FROM empleados WHERE nombre='" + nombre + "';");
    
    if (emp.length > 0) {
        return res.status(200).json({ code: 200, message: emp });
    }
    return res.status(404).json({ code: 404, message: "Empleado no encontrado" });
});

//este es el codigo para agregar un empleado
empleados.post("/", async (req, res, next) => {
    const { nombre, apellido, telefono, correo, direccion } = req.body;

    if (nombre && apellido && telefono && correo && direccion) {
        let query = "INSERT INTO empleados (nombre, apellido, telefono, correo, direccion)";
        query += ` VALUES ('${nombre}', '${apellido}', '${telefono}', '${correo}', '${direccion}')`;
        const rows = await db.query(query);

        if (rows.affectedRows == 1) {
            return res.status(201).json({ code: 201, message: "Empleado agregado correctamente" });
        }

        return res.status(500).json({ code: 500, message: "Ocurrió un error al intentar agregar un empleado" });
    }
    return res.status(500).json({ code: 500, message: "Campos incompletos" });
});

//este es el codigo para eliminar un empleado con su id
empleados.delete("/:id", async (req, res, next) => {
    const query = `DELETE FROM empleados WHERE id=${req.params.id}`;
    const rows = await db.query(query);

    if (rows.affectedRows == 1) {
        return res.status(200).json({ code: 200, message: "Empleado borrado correctamente" });
    }
    return res.status(404).json({ code: 404, message: "Empleado no encontrado" });
});

//este es el codigo para actualizar los datos de un empleado
empleados.put("/:id", async (req, res, next) => {
    const { nombre, apellido, telefono, correo, direccion } = req.body;

    if (nombre && apellido && telefono && correo && direccion) {
        let query = `UPDATE empleados SET nombre='${nombre}', apellido='${apellido}', `;
        query += `telefono='${telefono}', correo='${correo}', direccion='${direccion}' WHERE id=${req.params.id}`;

        const rows = await db.query(query);

        if (rows.affectedRows == 1) {
            return res.status(200).json({ code: 200, message: "Empleado actualizado correctamente" });
        }

        return res.status(500).json({ code: 500, message: "Ocurrió un error al intentar actualizar los datos de un empleado" });
    }
    return res.status(500).json({ code: 500, message: "Campos incompletos" });
});

module.exports = empleados;