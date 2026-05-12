let productos = [ // creo el array inicial
    "Mouse",
    "Teclado",
    "Monitor",
    "Audifonos"
];



function mostrarInventario() { // se muestra el inventario

    console.log("Inventario:");

    for (let i = 0; i < productos.length; i++) {
        console.log(`${i + 1}. ${productos[i]}`);
    }

}


function agregarProducto(producto) { // se agregan los productos

    // evita duplicados
    if (productos.indexOf(producto) !== -1) {
        console.log(`Ese producto ya existe`);
        return;
    }

    productos.push(producto);

    console.log(`Se agrega el producto: ${producto}`);
    mostrarInventario();

}


function eliminarUltimoProducto() { // se elimina el ultimo producto

    let eliminado = productos.pop();

    console.log(`Producto retirado: ${eliminado}`);
    mostrarInventario();

}


function reemplazarProducto(indice, nuevoProducto) { // se reemplazan los productos

    productos.splice(indice, 1, nuevoProducto);

    console.log("Producto reemplazado");
    mostrarInventario();

}


function buscarProducto(producto) { // se buscan los productos

    let indice = productos.indexOf(producto);

    if (indice !== -1) {
        console.log(`El producto "${producto}" se encontro en el índice ${indice}`);
    } else {
        console.log("El producto no esta en existencia");
    }

}


function ordenarProductos() { // se ordenan los productos

    productos.sort();

    console.log("Inventario ordenado:");
    mostrarInventario();

}


function mostrarCantidad() { // muestro la cantidad

    console.log(`Cantidad total: ${productos.length} productos`);

}


// se muestra el inventario inicial

mostrarInventario();


// se piden los datos con prompt

let nuevoProducto = prompt("Ingresa un nuevo producto:");
agregarProducto(nuevoProducto);


let productoBuscar = prompt("¿Qué producto deseas buscar?");
buscarProducto(productoBuscar);