function mostrarFormulario() {
    document.getElementById("formularioEstudiante").style.display = "block";
}

// REGISTRAR
async function registrarEstudiante() {
    const nombre = document.getElementById("nombre").value.trim();
    const documento = document.getElementById("documento").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const programa = document.getElementById("programa").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    if (!nombre || !documento || !correo) {
        alert("Nombre, documento y correo son obligatorios");
        return;
    }

    const { error } = await supabaseClient
        .from("estudiantes")
        .insert([{ nombre, documento, correo, programa, telefono }]);

    if (error) {
        alert("Error al registrar: " + error.message);
        return;
    }

    alert("Estudiante registrado correctamente");
    limpiar();
    listar();
}

// LISTAR
async function listar() {
    const { data, error } = await supabaseClient
        .from("estudiantes")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        alert("Error al cargar estudiantes: " + error.message);
        return;
    }

    const lista = document.getElementById("listaEstudiantes");
    lista.innerHTML = "";

    data.forEach(e => {
        lista.innerHTML += `
            <div class="item">
                <b>${e.nombre}</b><br>
                Documento: ${e.documento}<br>
                Correo: ${e.correo}<br>
                Programa: ${e.programa || ""}<br>
                Teléfono: ${e.telefono || ""}
            </div>
        `;
    });
}

// BUSCAR
async function buscarEstudiante() {
    const doc = document.getElementById("buscarDocumento").value.trim();

    if (!doc) {
        alert("Ingrese el documento del estudiante");
        return;
    }

    const { data, error } = await supabaseClient
        .from("estudiantes")
        .select("*")
        .eq("documento", doc)
        .limit(1);

    if (error || !data || data.length === 0) {
        alert("No encontrado");
        return;
    }

    const estudiante = data[0];

    document.getElementById("formularioEstudiante").style.display = "block";

    document.getElementById("id_estudiante").value = estudiante.id;
    document.getElementById("nombre").value = estudiante.nombre;
    document.getElementById("documento").value = estudiante.documento;
    document.getElementById("correo").value = estudiante.correo;
    document.getElementById("programa").value = estudiante.programa || "";
    document.getElementById("telefono").value = estudiante.telefono || "";

    alert("Estudiante encontrado");
}

// ACTUALIZAR
async function actualizarEstudiante() {
    const id = document.getElementById("id_estudiante").value;

    if (!id) {
        alert("Primero busca el estudiante");
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const documento = document.getElementById("documento").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const programa = document.getElementById("programa").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    if (!nombre || !documento || !correo) {
        alert("Nombre, documento y correo son obligatorios");
        return;
    }

    const { error } = await supabaseClient
        .from("estudiantes")
        .update({ nombre, documento, correo, programa, telefono })
        .eq("id", id);

    if (error) {
        alert("Error al actualizar: " + error.message);
        return;
    }

    alert("Estudiante actualizado correctamente");
    limpiar();
    listar();
}

// ELIMINAR
async function eliminarEstudiante() {
    const doc = document.getElementById("buscarDocumento").value.trim();

    if (!doc) {
        alert("Ingrese el documento del estudiante");
        return;
    }

    const confirmar = confirm("¿Seguro que desea eliminar este estudiante?");
    if (!confirmar) return;

    const { error } = await supabaseClient
        .from("estudiantes")
        .delete()
        .eq("documento", doc);

    if (error) {
        alert("Error al eliminar: " + error.message);
        return;
    }

    alert("Estudiante eliminado correctamente");
    limpiar();
    listar();
}

// LIMPIAR
function limpiar() {
    document.getElementById("id_estudiante").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("documento").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("programa").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("buscarDocumento").value = "";
}

listar();