const BASE_URL = 'http://localhost:3000/atracciones';

/**
 * Servicio de Gestión de Datos - Professional Edition
 * Se encarga exclusivamente de la comunicación con la API.
 */
export const atraccionesService = {
    
    // 1. Obtener listado completo
    listarAtracciones: async () => {
        try {
            const respuesta = await fetch(BASE_URL);
            if (!respuesta.ok) throw new Error('Error al obtener los datos del servidor');
            return await respuesta.json();
        } catch (error) {
            console.error("Critical Fetch Error:", error);
            throw error; // Propagamos el error para que el app.js pueda mostrar una alerta si es necesario
        }
    },

    // 2. Registro de nueva entidad
    crearAtraccion: async (atraccion) => {
        try {
            const respuesta = await fetch(BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(atraccion)
            });
            if (!respuesta.ok) throw new Error('No se pudo registrar la atracción');
            return await respuesta.json();
        } catch (error) {
            console.error("POST Error:", error);
            throw error;
        }
    },

    // 3. Actualización de información (PUT)
    actualizarAtraccion: async (id, datosActualizados) => {
        try {
            const respuesta = await fetch(`${BASE_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosActualizados)
            });
            if (!respuesta.ok) throw new Error('Error al intentar actualizar el registro');
            return await respuesta.json();
        } catch (error) {
            console.error("PUT Error:", error);
            throw error;
        }
    },

    // 4. Eliminación definitiva (DELETE)
    eliminarAtraccion: async (id) => {
        try {
            const respuesta = await fetch(`${BASE_URL}/${id}`, {
                method: 'DELETE'
            });
            if (!respuesta.ok) throw new Error('Error al eliminar el registro');
            return await respuesta.json();
        } catch (error) {
            console.error("DELETE Error:", error);
            throw error;
        }
    }
};