const txtNombre = document.getElementById('nombre');
const cboTipo = document.getElementById('tipoHabitacion');
const txtDias = document.getElementById('cantidad');
const btnRegistrar = document.getElementById('registrar');
const alquilado = document.getElementById('Alquilados');
const mensaje = document.getElementById('mensaje');
let Tarifa = 0;

let cuentaPersonal = 0;
let cuentaFamiliar = 0;
let cuentaSuite = 0;
let totalRecaudado = 0;
let masSolicitado = '';

let contador = 0;

btnRegistrar.addEventListener('click', RegistroAlquiler);

function RegistroAlquiler() {
    const Nombre = txtNombre.value.trim();
    const Tipo = cboTipo.value; 
    const Dias = parseFloat(txtDias.value);

    if(Nombre === '' || Tipo === '' || isNaN(Dias)) {
        mensaje.textContent = '⚠️ Por favor, complete todos los campos.';
        return;
    }

    if(Dias <= 0) {
        mensaje.textContent = '⚠️ Los días deben ser mayores a 0';
        return;
    }

    mensaje.textContent = '';

    if(Tipo === 'personal'){
        Tarifa = 300;
        cuentaPersonal++;
    } else if(Tipo === 'familiar'){
        Tarifa = 500;
        cuentaFamiliar++;
    } else if(Tipo === 'suite'){
        Tarifa = 700;
        cuentaSuite++;
    }
    
    let SubTotal = Tarifa * Dias; 
    let Impuesto = SubTotal * 0.15;
    let Total = SubTotal + Impuesto;
    
    contador++;
    totalRecaudado += Total;
    if(cuentaPersonal >= cuentaFamiliar && cuentaPersonal >= cuentaSuite) {
        masSolicitado = 'Personal';
    } else if(cuentaFamiliar >= cuentaSuite) {
        masSolicitado = 'Familiar';
    } else {
        masSolicitado = 'Suite';
    }

    document.getElementById('ClientesRegistrados').textContent = contador;
    document.getElementById('TotalRecaudado').textContent = totalRecaudado.toFixed(2);
    document.getElementById('MasSolicitado').textContent = masSolicitado;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${contador}</td>
        <td>${Nombre}</td>
        <td>${Tipo}</td>
        <td>${Dias.toFixed(0)}</td>
        <td>$${Tarifa}</td>
        <td>$${SubTotal.toFixed(2)}</td>
        <td>$${Impuesto.toFixed(2)}</td>
        <td>$${Total.toFixed(2)}</td>
    `;
    alquilado.appendChild(fila);
    
    LimpiarCampos();
}

function LimpiarCampos() {
    txtNombre.value = '';
    cboTipo.value = '';
    txtDias.value = '';
    txtNombre.focus();
}