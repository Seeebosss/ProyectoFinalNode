const express = require('express');
const jwt = require('jsonwebtoken');
const admin = express.Router();
const db = require('../config/database');

admin.post("/login", async (req, res, next) => {
    const { correo, password } = req.body;
    const query = `SELECT * FROM admins WHERE correo = '${correo}' AND password = '${password}'`;
    const rows = await db.query(query);

    if (correo && password) {
        if (rows.length == 1) {
             const token = jwt.sign({
                id: rows[0].id,
                correo: rows[0].correo
            }, "debugkey");
            return res.status(200).json({ code: 200, message: token });
        }
        else {
            return res.status(401).json({ code: 401, message: "Usuario y/o contraseña incorrectos" });
        }
    }
    return res.status(500).json({ code: 500, message: "Campos incompletos" });
});

module.exports = admin;