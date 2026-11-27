//Dependencias
const morgan = require('morgan');
const express = require('express');
const app = express();

//Routers
const admin = require('./routes/admin');
const empleados = require('./routes/empleados');

//Middleware
const auth = require('./middleware/auth');
const notFound = require('./middleware/notfound');
const index = require('./middleware/bienvenida');



app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", index);

app.use("/admin", admin);
app.use(auth);
app.use("/empleados", empleados);
app.use(notFound);

app.listen(process.env.PORT || 3000, ()=>{
    console.log("Server is running...")
});