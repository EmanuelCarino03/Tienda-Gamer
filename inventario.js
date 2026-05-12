let productos = [// creo el array inicial
    "Mouse",
    "Teclado",
    "Monitor",
    "Audifonos"
];



function mostrarInventario() {// Se muestra el inventario

    console.log("Inventario:");

    for (let i = 0; i < productos.length; i++) {
        console.log(`${i + 1}. ${productos[i]}`);
    }

}


function agregarProducto(producto) {// se agregan los productos 

    productos.push(producto);

    console.log(`Se agrega el producto: ${producto}`);
    mostrarInventario();

}


function eliminarUltimoProducto() {// Se elimina el ultimo producto 

    let eliminado = productos.pop();

    console.log(`Producto retirado: ${eliminado}`);
    mostrarInventario();

}


function reemplazarProducto(indice, nuevoProducto) {// se reemplazan los productos

    productos.splice(indice, 1, nuevoProducto);

    console.log("Producto reemplazado");
    mostrarInventario();

}


function buscarProducto(producto) {// se buascan los productos

    let indice = productos.indexOf(producto);

    if (indice !== -1) {
        console.log(`El producto "${producto}" se encontro en el índice ${indice}`);
    } else {
        console.log("El producto no esta en existencia");
    }

}


function ordenarProductos() {// se ordenan los productos 

    productos.sort();

    console.log("Inventario ordenado:");
    mostrarInventario();

}


function mostrarCantidad() {// muestro la cantidad 

    console.log(`Cantidad total: ${productos.length} productos`);

}
