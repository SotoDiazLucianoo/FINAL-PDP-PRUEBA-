export interface interfazTarea {
    id: string; //el id es un uuid
    titulo: string;
    descripcion: string;
    dificultad: Dificultad;
    vencimiento: Vencimiento;
    fechaCreacion: Date;
    ultimaModificacion: Date;
    estado: Estado;
    eliminado: boolean;

    // get permite crear una propiedad cuyo valor es calculado en el momento en que se solicita, ocultando la lógica detrás de la variable
    getId(): string;

    getFechaCreacion(): Date;
    
    getTitulo(): string;
    setTitulo(nuevoTitulo: string, fecha: Date): interfazTarea;

    getDescripcion(): string;
    setDescripcion(nuevaDescripcion : string, fecha: Date) : interfazTarea;

    getVencimiento() : Vencimiento;
    setVencimiento(nuevo: Vencimiento, fecha: Date): interfazTarea;

    getDificultad() : Dificultad;
    setDificultad(nueva: Dificultad, fecha: Date): interfazTarea;

    getEstado(): Estado;
    setEstado(nuevoEstado: Estado, fecha: Date): interfazTarea;

    getUltimaModificacion(): Date;
    
    setEliminado(eliminado: boolean): interfazTarea;
}

export type Dificultad = '⭐' | '⭐⭐' | '⭐⭐⭐';
export type Vencimiento = string | "No especificado";
export type Estado = '❗ Pendiente' | '🛠 En curso' | '✔ Terminada' | "❌ Cancelada";

export function constructorTarea(   
    this: interfazTarea, // cuando esta función se ejecute, el contexto (this) tendrá exactamente la forma y las reglas que dicta la interfazTarea
    id : string, 
    titulo : string,
    descripcion : string,
    dificultad: Dificultad,
    vencimiento: Vencimiento,
    fechaCreacion: Date,
    ultimaModificacion: Date,
    estado: Estado,
    eliminado: boolean
)
{
    this.id = id; //esto significa "tu propiedad interna id será igual al id que me pasaron por parámetro"
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.dificultad = dificultad;
    this.vencimiento = vencimiento;
    this.fechaCreacion = fechaCreacion;
    this.ultimaModificacion = ultimaModificacion;
    this.estado = estado;
    this.eliminado = eliminado;
}

/*todos los getters y setters son funciones puras, es decir, 
 no modifican el objeto original, sino que devuelven un nuevo objeto con los cambios aplicados. 
 Esto permite mantener la inmutabilidad de los objetos y facilita el seguimiento de los cambios en el estado de las tareas.*/

 // todas las instancias (objetos) creadas con new constructorTarea() compartirán estos mismos métodos en memoria
constructorTarea.prototype.getId = function(this: interfazTarea) : string {
    return this.id; //accede a la propiedad id del objeto actual y la devuelve.
}

constructorTarea.prototype.getFechaCreacion = function(this: interfazTarea) : Date {

    return this.fechaCreacion;
}

constructorTarea.prototype.getTitulo = function(this: interfazTarea) : string {
    return this.titulo;
}

/*
Los setter reciben los atributos necesarios y retornan objetos nuevos tarea, con una copia (usando spread ...) de los
atributos que no son modificados
*/
constructorTarea.prototype.setTitulo = function (this: interfazTarea, nuevoTitulo: string, fecha: Date): interfazTarea {
    const copia = {
    ...this,
    titulo: nuevoTitulo,
    ultimaModificacion: fecha,
    };
    /*
    Copia es un objeto literal creado con spread. Ese objeto pierde los métodos del prototipo de constructorTarea
    de modo que mediante setPrototypeOf le indico al programa que ese objeto plano obtenga todos los metodos
    del prototipo, dicho de otras palabras setprototypeof significa: hacer que ese objeto sea un objeto del 
    prototipo de constructorTarea
    */
    
    Object.setPrototypeOf(copia, constructorTarea.prototype);
    Object.freeze(copia);

    return copia;
};

constructorTarea.prototype.getDescripcion = function(this: interfazTarea) : string {
    return this.descripcion;
}

// ...this copia todo, menos lo que vas a modificar.

constructorTarea.prototype.setDescripcion = function(this: interfazTarea, nuevaDescripcion : string, fecha: Date) : interfazTarea {
    const copia = {
    ...this,
    descripcion: nuevaDescripcion,
    ultimaModificacion: fecha,
    };
    
    Object.setPrototypeOf(copia, constructorTarea.prototype);
    Object.freeze(copia);

    return copia;
}

constructorTarea.prototype.getEstado = function(this: interfazTarea) : Estado {
    return this.estado;
}

constructorTarea.prototype.setEstado = function (
    this: interfazTarea,
    nuevoEstado: Estado,
    fecha: Date
): interfazTarea {
    const copia = {
    ...this,
    estado: nuevoEstado,
    ultimaModificacion: fecha,
    };
    Object.setPrototypeOf(copia, constructorTarea.prototype);
    Object.freeze(copia);

    return copia;
};

constructorTarea.prototype.getDificultad = function(this: interfazTarea) : Dificultad {
    return this.dificultad;
}

constructorTarea.prototype.setDificultad = function (
    this: interfazTarea,
    nuevaDificultad: Dificultad,
    fecha: Date
): interfazTarea {
    const copia = {
    ...this,
    dificultad: nuevaDificultad,
    ultimaModificacion: fecha,
    };
    Object.setPrototypeOf(copia, constructorTarea.prototype);
    Object.freeze(copia);

    return copia;
};

constructorTarea.prototype.getVencimiento = function(this: interfazTarea) : Vencimiento {
    return this.vencimiento;
}

constructorTarea.prototype.setVencimiento = function (
    this: interfazTarea,
    nuevoVencimiento: Vencimiento,
    fecha: Date
): interfazTarea {
    const copia = {
    ...this,
    vencimiento: nuevoVencimiento,
    ultimaModificacion: fecha,
    };
    Object.setPrototypeOf(copia, constructorTarea.prototype);
    Object.freeze(copia);

    return copia;
};

constructorTarea.prototype.getUltimaModificacion = function(this: interfazTarea) : Date {
    return this.ultimaModificacion;
}

constructorTarea.prototype.setEliminado = function ( this: interfazTarea, eliminado: boolean
): interfazTarea {
    const copia = {
        ...this,
        eliminado,
        
    };
    Object.setPrototypeOf(copia, constructorTarea.prototype);
    Object.freeze(copia);

    return copia;
};