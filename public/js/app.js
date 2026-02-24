import { atraccionesService } from '../services/atraccionesService.js';

/**
 * Selectores del DOM
 */
const formulario = document.getElementById('formulario-atraccion');
const contenedor = document.getElementById('contenedor-atracciones');
const inputId = document.getElementById('atraccion-id');
const btnCancelar = document.getElementById('btn-cancelar');
const formTitle = document.getElementById('form-title');
const counterBadge = document.getElementById('counter');

/**
 * NOTIFICACIONES PROFESIONALES (TOAST)
 * Crea una cápsula flotante que confirma las acciones del usuario.
 */
const mostrarNotificacion = (mensaje, tipo = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;
    
    const icono = tipo === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icono}"></i> ${mensaje}`;
    
    document.body.appendChild(toast);
    
    // Animación de entrada y salida
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
};

/**
 * RENDERIZADO DEL INVENTARIO
 */
const renderizarAtracciones = async () => {
    try {
        const atracciones = await atraccionesService.listarAtracciones();
        contenedor.innerHTML = '';
        counterBadge.innerText = `${atracciones.length} registradas`;

        if (atracciones.length === 0) {
            contenedor.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-tent-arrows-down"></i>
                    <p>No hay atracciones registradas en el inventario.</p>
                </div>`;
            return;
        }

        atracciones.forEach(atrac => {
            const card = document.createElement('div');
            card.className = 'atraccion-card';
            card.innerHTML = `
                <div class="card-body">
                    <h3>${atrac.nombre}</h3>
                    <div class="info-row"><span>Categoría:</span> <strong>${atrac.categoria}</strong></div>
                    <div class="info-row"><span>Altura Mínima:</span> <strong>${atrac.alturaMinima} cm</strong></div>
                    <div class="info-row"><span>Espera Promedio:</span> <strong>${atrac.tiempoEspera} min</strong></div>
                    <div class="status-indicator status-${atrac.estado.replace(/\s+/g, '-').toLowerCase()}">
                        ${atrac.estado}
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn-edit-card" data-id="${atrac.id}" title="Editar">
                        <i class="fa-solid fa-pen-nib"></i>
                    </button>
                    <button class="btn-delete-card" data-id="${atrac.id}" title="Eliminar">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            contenedor.appendChild(card);
        });
    } catch (error) {
        mostrarNotificacion("Error al conectar con la base de datos", "error");
    }
};

/**
 * EVENTOS DE FORMULARIO (POST / PUT)
 */
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById('nombre').value,
        categoria: document.getElementById('categoria').value,
        estado: document.getElementById('estado').value,
        alturaMinima: parseInt(document.getElementById('altura').value),
        tiempoEspera: parseInt(document.getElementById('espera').value)
    };

    try {
        if (inputId.value) {
            await atraccionesService.actualizarAtraccion(inputId.value, datos);
            mostrarNotificacion("Registro actualizado con éxito");
        } else {
            await atraccionesService.crearAtraccion(datos);
            mostrarNotificacion("Nueva atracción registrada");
        }
        resetearFormulario();
        renderizarAtracciones();
    } catch (error) {
        mostrarNotificacion("No se pudo guardar la información", "error");
    }
});

/**
 * DELEGACIÓN DE EVENTOS (EDITAR / ELIMINAR)
 */
contenedor.addEventListener('click', async (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    const id = target.dataset.id;

    if (target.classList.contains('btn-delete-card')) {
        if (confirm("¿Confirmar eliminación definitiva?")) {
            await atraccionesService.eliminarAtraccion(id);
            mostrarNotificacion("Atracción eliminada", "error");
            renderizarAtracciones();
        }
    }

    if (target.classList.contains('btn-edit-card')) {
        const atracciones = await atraccionesService.listarAtracciones();
        const seleccionada = atracciones.find(a => a.id == id);
        if (seleccionada) cargarEdicion(seleccionada);
    }
});

const cargarEdicion = (atrac) => {
    inputId.value = atrac.id;
    document.getElementById('nombre').value = atrac.nombre;
    document.getElementById('categoria').value = atrac.categoria;
    document.getElementById('estado').value = atrac.estado;
    document.getElementById('altura').value = atrac.alturaMinima;
    document.getElementById('espera').value = atrac.tiempoEspera;
    
    formTitle.innerText = "Modificando Registro";
    btnCancelar.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const resetearFormulario = () => {
    formulario.reset();
    inputId.value = '';
    formTitle.innerText = "Gestión de Registro";
    btnCancelar.style.display = 'none';
};

btnCancelar.addEventListener('click', resetearFormulario);
document.addEventListener('DOMContentLoaded', renderizarAtracciones);