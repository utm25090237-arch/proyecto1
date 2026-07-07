import {Schema, model} from "mongoose";

const Esquema = new Schema({
    nombrePelicula: String,
    Genero: String

})
const TablaPeliculas = new model("Tabla de Peliculas",Esquema)
