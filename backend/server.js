const express = require('express');
const { Client } = require('pg');
require('dotenv').config();

const app = express();

let client;

async function conectarDB(){

    try{

        client = new Client({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: 5432
        });

        await client.connect();

        console.log("Conectado a PostgreSQL");

    }

    catch(error){

        console.log(error.message);
        console.log("PostgreSQL no disponible, reintentando en 5 segundos...");

        setTimeout(conectarDB,5000);

    }

}

conectarDB();

app.get('/',(req,res)=>{

    res.send(`API funcionando - Ambiente: ${process.env.ENVIRONMENT}`);

});

app.get('/usuarios', async(req,res)=>{

    try{

        const result = await client.query('SELECT NOW()');

        res.json(result.rows);

    }

    catch(error){

        res.status(500).json(error.message);

    }

});

app.listen(3000,()=>{

    console.log('Servidor ejecutándose en puerto 3000');

});