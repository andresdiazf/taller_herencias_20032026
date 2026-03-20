// Ejercicio 1
class Empleado {
    constructor(nombre, cargo, salario){
        this.nombre = nombre
        this.cargo = cargo
        this.salario = salario
        this.activo = true
    }
    presentarse(){
        return  `el nombre del empleado es ${this.nombre} y el cargo es ${this.cargo}`
    }
    calcularSalarioAnual(){
        let  salarioAnual = this.salario * 12
        return `el salario anual es ${salarioAnual}`
    }
    desactivar(){
        this.activo = false
        return `el usuario ${this.nombre} esta desactivado`
    }
    info(){
        return `el usuario ${this.nombre} tiene asignado el cargo ${this.cargo} tiene un salario mensual de ${this.salario} y su estado es ${this.activo}`
    }
} 


let operador = new Empleado("Camilo","Lider",5000000)

// console.log(operador.presentarse())
// console.log(operador.calucularSalarioAnuel())
// console.log(operador.desactivar())
// console.log(operador.info())

class Lider extends Empleado{
    constructor(nombre,salario,equipo){
        super(nombre,"Lider de Equipo", salario)
        this.equipo = equipo
    
    }
    presentarEquipo(){
        return `Este es el equipo de trabajo ${this.equipo}`
    }
    agregarMiembro(nombre){
        this.equipo.push(nombre)
        return `Confirmo nuevo miembro ${nombre}`
    }
    info(){
        return `el usuario ${this.nombre} tiene asignado el cargo ${this.cargo} 
        tiene un salario mensual de ${this.salario} y su estado es ${this.activo} 
        y número de personas a cargo es ${this.equipo.length}`
    }

}

let lider1 = new Lider("Hernan",6000000,["Andres", "Camilo", "Juan"])

console.log(lider1.calcularSalarioAnual())
console.log(lider1.desactivar())
console.log(lider1.agregarMiembro("Pedro"))
console.log(lider1.presentarEquipo())

// 1.3 Escenario completo
// Con las clases definidas, construyan este escenario en el mismo archivo:
// 1. Creen cuatro empleados regulares y dos lideres.

let lider2 = new Lider("Fabian", 10000000, ["andres","Juan","Pedro"])
let lider3 = new Lider("Ana", 20000000, ["andres2","Juan2","Pedro2"])

const empleados = [
new Empleado("Maria","cordinador",4500000),
new Empleado("Juliana","asesor",6500000),
new Empleado("Luisa","vendedor",7500000),
new Empleado("Martha","Gerente Cuenta",8500000),
lider2,
lider3
];

// 2. Calculen el costo total mensual de nomina sumando el salario de todos.

let salarioTodos = 0

for (let e of empleados){
    salarioTodos = e.salario
}

console.log(salarioTodos)

// 3. Impriman el costo anual total.

console.log(salarioTodos*12)

// 4. Desactiven un empleado e impriman su info() para verificar.

empleados[3].desactivar() 
console.log(empleados[3].info())

// 5. Impriman info() y presentarEquipo() de cada lider.

console.log(lider1.info())
console.log(lider2.info())
console.log(lider3.info())
console.log(lider1.presentarEquipo())
console.log(lider2.presentarEquipo())
console.log(lider3.presentarEquipo())

