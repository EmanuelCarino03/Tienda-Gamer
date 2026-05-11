// calculadora de descuentos 

export function calcularDescuento(total) {

    if (total < 200) {

        let faltante = 200 - total;
        return `Te faltan $${faltante} para obtener una promoción`;

    } else if (total >= 200 && total <= 500) {

        let descuento = total * 0.05;
        let totalFinal = total - descuento;

        return `Descuento del 5% aplicado. Total a pagar: $${totalFinal}`;

    } else {

        let descuento = total * 0.12;
        let totalFinal = total - descuento;

        return `Descuento del 12% aplicado. Total a pagar: $${totalFinal}`;
    }
}// function calculadora de descuentos

