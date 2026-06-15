// ANTIGO

//const express = require('express'); 

// NOVO
import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'


const prisma = new PrismaClient()

const app = express();
app.use(express.json());
app.use(cors(/*para ambientes de desenvolvimento - fica em branco, caso contrario coloca o endereço*/))


app.get('/usuarios', async (req, res) => {

    const users = await prisma.user.findMany()
    res.status(200).json(users)
})

app.post('/usuarios', async (req, res) => {


    const user = await prisma.user.create({
        data: {
            email:req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })
    
    res.status(201).json(user)
})

app.put('/usuarios/:id', async (req, res) => {

req.params.id
    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email:req.body.email,
            age: req.body.age,
            name: req.body.name
        }
    })
    
    res.status(200).json(user)
})

app.delete('/usuarios/:id', async (req, res) => {

    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    
    res.status(200).json({message: 'Usuário excluído com sucesso'})
})

app.listen(3000);
// req-requisição
// res-resposta
// esta rodando em http://localhost:3000    

/*MONGO DB

giumbles
0pJf62yG355Xb7jM

*/

/*
CRUD
C - Create
R - Read
U - Update
D - Delete
*/