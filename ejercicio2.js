// ejercicio 2 
// Van a modelar el catalogo de contenido de una plataforma de streaming. La plataforma tiene peliculas y series
// — ambas son contenido, pero cada tipo tiene informacion y comportamiento propios.


// 2.1 Clase base: Contenido
class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo
        this.genero = genero
        this.anio = anio
        this.disponible = true
    }
    ficha() {
        return `ficha catalogo: titulo- ${this.titulo}, genero- ${this.genero}, año-${this.anio}`
    }
    retirar() {
        this.disponible = false
    }
    estado() {
        return `El contenido se encuentra ${this.disponible ? "disponible" : "retirado"}`
    }
}
// probando clase padre
// let cambioEstado = new Contenido("shrek", "animada", 2001)
// cambioEstado.retirar()

// let estadoContenido = new Contenido("shrek", "animada", 2001)
// console.log(estadoContenido.estado())

// 2.2 Clases extendidas: Pelicula y Serie
class Pelicula extends Contenido {
    constructor(titulo, genero, anio, duracion) {
        super(titulo, genero, anio)
        this.duracion = duracion
    }
    duracionFormateada() {
        let horas = Math.floor(this.duracion / 60)
        let minutos = this.duracion % 60
        return `la duracion de la pelicula ${this.titulo} es de ${horas}h ${minutos} min`
    }
}
// pruebas 
// let pelicula = new Pelicula("shrek", "animada", 2001, 94)
// console.log(pelicula.duracionFormateada())

class Serie extends Contenido {
    constructor(titulo, genero, anio, temporadas) {
        super(titulo, genero, anio)
        this.temporadas = temporadas
        this.episodiosTemporada = 0
    }
    registrarEpisodios(cantidad) {
        this.episodiosTemporada += cantidad
        return `se han registrado ${this.episodiosTemporada} episodios para la serie ${this.titulo}`
    }
}

// pruebas
let serie1 = new Serie("Frieds", "comedia", 2004, 10)
console.log(serie1.registrarEpisodios(4))
console.log(serie1.registrarEpisodios(3)) // probamos el incremento.

// 2.3 Catalogo completo
// 1. Creen al menos tres peliculas y tres series.

let pelicula1 = new Pelicula("batman The Dark Knight", "accion", 2008, 152)
let pelicula2 = new Pelicula("Forrest Gump", "Drama", 194, 144)
let pelicula3 = new Pelicula("Titanic", "Romance", 1997, 194)

console.log(pelicula1.duracionFormateada())
console.log(pelicula2.duracionFormateada())
console.log(pelicula3.duracionFormateada())

let serie2 = new Serie("Breaking Bad", "Drama", 2013, 5)
let serie3 = new Serie("Stranger Things", "Ficción", 2016, 4)
let serie4 = new Serie("Game of Thrones", "Fantasía", 2019, 8)

console.log(serie2.titulo)
console.log(serie3.titulo)
console.log(serie4.titulo)

// Guarden todo en un array llamado catalogo.


const catalogo = [
    new Pelicula("batman The Dark Knight", "accion", 2008, 152),
    new Pelicula("Forrest Gump", "Drama", 194, 144),
    new Pelicula("Titanic", "Romance", 1997, 194),
    new Serie("Breaking Bad", "Drama", 2013, 5),
    new Serie("Stranger Things", "Ficción", 2016, 4),
    new Serie("Game of Thrones", "Fantasía", 2019, 8),
]

// Recorran el catalogo con un for e impriman la ficha() de cada elemento.

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}

// Retiren dos contenidos e impriman su estado() para verificar

catalogo[0].retirar()
catalogo[1].retirar()

console.log(`Estado del contenido: ${catalogo[0].titulo}: ${catalogo[0].estado()}`)
console.log(`Estado del contenido: ${catalogo[3].titulo}: ${catalogo[3].estado()}`)

// Cuenten cuantos elementos siguen disponibles e impriman el resultado.

let disponibles = 0
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible) {
        disponibles++
    }
}
console.log(`Hay ${disponibles} elementos que siguen disponibles`)

