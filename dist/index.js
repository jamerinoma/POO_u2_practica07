"use strict";
// =======================
// Ejercicio 1: Sistema de Métodos de Entrega
// =======================
Object.defineProperty(exports, "__esModule", { value: true });
class Entrega {
}
class EntregaEstandar extends Entrega {
    calcularCosto(peso) {
        return peso * 5; // costo básico
    }
}
class EntregaExpress extends Entrega {
    calcularCosto(peso) {
        return peso * 10 + 20; // costo adicional por rapidez
    }
}
class EntregaInternacional extends Entrega {
    calcularCosto(peso) {
        return peso * 15 + 50; // costo adicional por aduana
    }
}
const entregas = [
    new EntregaEstandar(),
    new EntregaExpress(),
    new EntregaInternacional()
];
entregas.forEach((entrega, index) => {
    console.log(`Entrega ${index + 1}: $${entrega.calcularCosto(10)}`);
});
// =======================
// Ejercicio 2: Sistema de Generación de Reportes
// =======================
class Reporte {
}
class ReportePDF extends Reporte {
    generar() {
        console.log("Generando reporte en formato PDF...");
    }
}
class ReporteExcel extends Reporte {
    generar() {
        console.log("Generando reporte en formato Excel...");
    }
}
class ReporteHTML extends Reporte {
    generar() {
        console.log("Generando reporte en formato HTML...");
    }
}
const reportes = [
    new ReportePDF(),
    new ReporteExcel(),
    new ReporteHTML()
];
reportes.forEach(reporte => reporte.generar());
// =======================
// Ejercicio 3: Sistema de Roles de Usuario
// =======================
class Usuario {
    constructor(nombre) {
        this.nombre = nombre;
    }
}
class Admin extends Usuario {
    mostrarPermisos() {
        console.log(`${this.nombre} (Admin): Acceso total al sistema.`);
    }
}
class Moderador extends Usuario {
    mostrarPermisos() {
        console.log(`${this.nombre} (Moderador): Puede gestionar usuarios y contenidos.`);
    }
}
class Invitado extends Usuario {
    mostrarPermisos() {
        console.log(`${this.nombre} (Invitado): Solo puede visualizar información.`);
    }
}
const usuarios = [
    new Admin("Carlos"),
    new Moderador("Ana"),
    new Invitado("Luis")
];
usuarios.forEach(usuario => usuario.mostrarPermisos());
// =======================
// Ejercicio 4: Sistema de Sensores
// =======================
class Sensor {
}
class SensorTemperatura extends Sensor {
    leerValor() {
        return 25; // valor simulado
    }
}
class SensorHumedad extends Sensor {
    leerValor() {
        return 60; // valor simulado
    }
}
class SensorPresion extends Sensor {
    leerValor() {
        return 1013; // valor simulado
    }
}
const sensores = [
    new SensorTemperatura(),
    new SensorHumedad(),
    new SensorPresion()
];
sensores.forEach(sensor => console.log(`Valor del sensor: ${sensor.leerValor()}`));
// =======================
// Ejercicio 5: Sistema de Validaciones
// =======================
class Validador {
}
class ValidadorEmail extends Validador {
    validar(valor) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(valor);
    }
}
class ValidadorPassword extends Validador {
    validar(valor) {
        return valor.length >= 8; // mínimo 8 caracteres
    }
}
class ValidadorTelefono extends Validador {
    validar(valor) {
        const regex = /^[0-9]{8}$/; // 8 dígitos
        return regex.test(valor);
    }
}
// Tipado explícito como string[]
const datosPrueba = ["usuario@mail.com", "claveSegura123", "12345678"];
const validadores = [
    new ValidadorEmail(),
    new ValidadorPassword(),
    new ValidadorTelefono()
];
validadores.forEach((validador, index) => {
    console.log(`Validación ${index + 1}: ${validador.validar(datosPrueba[index])}`);
});
//# sourceMappingURL=index.js.map