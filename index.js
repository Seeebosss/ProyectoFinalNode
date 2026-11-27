//Dependencias
const morgan = require('morgan');
const express = require('express');
const app = express();

//Routers
const empleados = require('./routes/empleados');

//Middleware
const notFound = require('./middleware/notfound');



app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req,res,next)=>{    
    res.send("Bienvenido al sistema");
});

app.use("/empleados", empleados);
app.use(notFound);

app.listen(process.env.PORT || 3000, ()=>{
    console.log("Server is running...")
});