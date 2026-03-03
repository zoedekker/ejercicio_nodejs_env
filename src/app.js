//importamos la configuración del dotenv
//para importar de forma vieja
// const {config } = require('dotenv')

import {config} from "dotenv"
import env from 'env-var'
config()

//require('dotenv').config() 

//con esto me reconoce el tipo de elemento como numero
// const port = env.get('PORT').required().asPortNumber()

const port = env.get('PORT').required().asPortNumber()

console.log(port)
let user=process.env.USERNAMEAPP
let pass=process.env.PASSWORD

console.log(`${user} \n${pass}`)

if (port === 8080){
    console.log('El puerto es númerico')
}else{
    console.log('El puerto es string')
}