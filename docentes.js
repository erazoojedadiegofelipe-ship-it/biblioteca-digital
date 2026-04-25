function mostrarFormularioDocente() {
    document.getElementById("formularioDocente").style.display = "block";
}

// REGISTRAR
async function registrarDocente() {
    const nombre = document.getElementById("nombre_docente").value.trim();
    const documento = document.getElementById("documento_docente").value.trim();
    const correo = document.getElementById("correo_docente").value.trim();
    const area = document.getElementById("area_docente").value.trim();
    const telefono = document.getElementById("telefono_docente").value.trim();

    if (!nombre || !documento || !correo) {
        alert("Nombre, documento y correo son obligatorios");
        return;
    }

    const { error } = await supabaseClient
        .from("docentes")
        .insert([{ nombre, documento, correo, area, telefono }]);

    if (error) {
        alert("Error al registrar: " + error.message);
        return;
    }

    alert("Docente registrado correctamente");
    limpiarDocente();
    listarDocentes();
}

// LISTAR
async function listarDocentes() {
    const { data, error } = await supabaseClient
        .from("docentes")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        alert("Error al cargar docentes: " + error.message);
        return;
    }

    const lista = document.getElementById("listaDocentes");
    lista.innerHTML = "";

    if (data.length === 0) {
        lista.innerHTML = "<p>No hay docentes registrados</p>";
        return;
    }

    data.forEach(d => {
        lista.innerHTML += `
            <div class="item">
                <b>${d.nombre}</b><br>
                Documento: ${d.documento}<br>
                Correo: ${d.correo}<br>
                Área: ${d.area || ""}<br>
                Teléfono: ${d.telefono || ""}
            </div>
        `;
    });
}

// BUSCAR
async function buscarDocente() {
    const doc = document.getElementById("buscarDocumentoDocente").value.trim();

    if (!doc) {
        alert("Ingrese el documento del docente");
        return;
    }

    const { data, error } = await supabaseClient
        .from("docentes")
        .select("*")
        .eq("documento", doc)
        .limit(1);

    if (error || !data || data.length === 0) {
        alert("No encontrado");
        return;
    }

    const docente = data[0];

    document.getElementById("formularioDocente").style.display = "block";

    document.getElementById("id_docente").value = docente.id;
    document.getElementById("nombre_docente").value = docente.nombre;
    document.getElementById("documento_docente").value = docente.documento;
    document.getElementById("correo_docente").value = docente.correo;
    document.getElementById("area_docente").value = docente.area || "";
    document.getElementById("telefono_docente").value = docente.telefono || "";

    alert("Docente encontrado");
}

// ACTUALIZAR
async function actualizarDocente() {
    const id = document.getElementById("id_docente").value;

    if (!id) {
        alert("Primero busca el docente");
        return;
    }

    const nombre = document.getElementById("nombre_docente").value.trim();
    const documento = document.getElementById("documento_docente").value.trim();
    const correo = document.getElementById("correo_docente").value.trim();
    const area = document.getElementById("area_docente").value.trim();
    const telefono = document.getElementById("telefono_docente").value.trim();

    if (!nombre || !documento || !correo) {
        alert("Nombre, documento y correo son obligatorios");
        return;
    }

    const { error } = await supabaseClient
        .from("docentes")
        .update({ nombre, documento, correo, area, telefono })
        .eq("id", id);

    if (error) {
        alert("Error al actualizar: " + error.message);
        return;
    }

    alert("Docente actualizado correctamente");
    limpiarDocente();
    listarDocentes();
}

// ELIMINAR
async function eliminarDocente() {
    const doc = document.getElementById("buscarDocumentoDocente").value.trim();

    if (!doc) {
        alert("Ingrese el documento del docente");
        return;
    }

    const confirmar = confirm("¿Seguro que desea eliminar este docente?");
    if (!confirmar) return;

    const { error } = await supabaseClient
        .from("docentes")
        .delete()
        .eq("documento", doc);

    if (error) {
        alert("Error al eliminar: " + error.message);
        return;
    }

    alert("Docente eliminado correctamente");
    limpiarDocente();
    listarDocentes();
}

// LIMPIAR
function limpiarDocente() {
    document.getElementById("id_docente").value = "";
    document.getElementById("nombre_docente").value = "";
    document.getElementById("documento_docente").value = "";
    document.getElementById("correo_docente").value = "";
    document.getElementById("area_docente").value = "";
    document.getElementById("telefono_docente").value = "";
    document.getElementById("buscarDocumentoDocente").value = "";
}

listarDocentes();