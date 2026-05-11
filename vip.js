// VIP

export function esVIP(cantidadProductos, total) {

    if (cantidadProductos > 20 && total > 1000) {
        return "Cliente VIP";
    } else {
        return "Cliente normal";
    }

}