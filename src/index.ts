// =======================
// Ejercicio 1: Sistema de Métodos de Entrega
// =======================

abstract class Entrega {
    abstract calcularCosto(peso: number): number;
}

class EntregaEstandar extends Entrega {
    calcularCosto(peso: number): number {
        return peso * 5; // costo básico
    }
}

class EntregaExpress extends Entrega {
    calcularCosto(peso: number): number {
        return peso * 10 + 20; // costo adicional por rapidez
    }
}

class EntregaInternacional extends Entrega {
    calcularCosto(peso: number): number {
        return peso * 15 + 50; // costo adicional por aduana
    }
}

const entregas: Entrega[] = [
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

abstract class Reporte {
    abstract generar(): void;
}

class ReportePDF extends Reporte {
    generar(): void {
        console.log("Generando reporte en formato PDF...");
    }
}

class ReporteExcel extends Reporte {
    generar(): void {
        console.log("Generando reporte en formato Excel...");
    }
}

class ReporteHTML extends Reporte {
    generar(): void {
        console.log("Generando reporte en formato HTML...");
    }
}

const reportes: Reporte[] = [
    new ReportePDF(),
    new ReporteExcel(),
    new ReporteHTML()
];

reportes.forEach(reporte => reporte.generar());

// =======================
// Ejercicio 3: Sistema de Roles de Usuario
// =======================

abstract class Usuario {
    constructor(public nombre: string) {}
    abstract mostrarPermisos(): void;
}

class Admin extends Usuario {
    mostrarPermisos(): void {
        console.log(`${this.nombre} (Admin): Acceso total al sistema.`);
    }
}

class Moderador extends Usuario {
    mostrarPermisos(): void {
        console.log(`${this.nombre} (Moderador): Puede gestionar usuarios y contenidos.`);
    }
}

class Invitado extends Usuario {
    mostrarPermisos(): void {
        console.log(`${this.nombre} (Invitado): Solo puede visualizar información.`);
    }
}

const usuarios: Usuario[] = [
    new Admin("Carlos"),
    new Moderador("Ana"),
    new Invitado("Luis")
];

usuarios.forEach(usuario => usuario.mostrarPermisos());

// =======================
// Ejercicio 4: Sistema de Sensores
// =======================

abstract class Sensor {
    abstract leerValor(): number;
}

class SensorTemperatura extends Sensor {
    leerValor(): number {
        return 25; // valor simulado
    }
}

class SensorHumedad extends Sensor {
    leerValor(): number {
        return 60; // valor simulado
    }
}

class SensorPresion extends Sensor {
    leerValor(): number {
        return 1013; // valor simulado
    }
}

const sensores: Sensor[] = [
    new SensorTemperatura(),
    new SensorHumedad(),
    new SensorPresion()
];

sensores.forEach(sensor => console.log(`Valor del sensor: ${sensor.leerValor()}`));

// =======================
// Ejercicio 5: Sistema de Validaciones
// =======================

abstract class Validador {
    abstract validar(valor: string): boolean;
}

class ValidadorEmail extends Validador {
    validar(valor: string): boolean {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(valor);
    }
}

class ValidadorPassword extends Validador {
    validar(valor: string): boolean {
        return valor.length >= 8; // mínimo 8 caracteres
    }
}

class ValidadorTelefono extends Validador {
    validar(valor: string): boolean {
        const regex = /^[0-9]{8}$/; // 8 dígitos
        return regex.test(valor);
    }
}

// Tipado explícito como string[]
const datosPrueba: string[] = ["usuario@mail.com", "claveSegura123", "12345678"];

const validadores: Validador[] = [
    new ValidadorEmail(),
    new ValidadorPassword(),
    new ValidadorTelefono()
];

validadores.forEach((validador, index) => {
    console.log(`Validación ${index + 1}: ${validador.validar(datosPrueba[index]!)}`);
});
