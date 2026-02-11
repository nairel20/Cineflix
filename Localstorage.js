
// ---------- GLOBALES ----------
let peliculas = [];
let peliculaEditandoId = null;
let usuarioActual = null;
let usuarios = [];

// ---------- INICIALIZACIÓN ----------
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM cargado');
    cargarUsuarios();
    cargarPeliculas();
    verificarSesion();
    conectarEventos();
});

// ---------- USUARIOS ----------
function cargarUsuarios() {
    const stored = localStorage.getItem('usuarios');
    if (stored) {
        usuarios = JSON.parse(stored);
    } else {
        usuarios = [
            { usuario: 'admin', password: 'admin123', nombre: 'Administrador', email: 'admin@cineflix.com' },
            { usuario: 'usuario', password: '1234', nombre: 'Usuario Prueba', email: 'usuario@cineflix.com' },
            { usuario: 'demo', password: 'demo', nombre: 'Demo User', email: 'demo@cineflix.com' }
        ];
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }
}


function cargarPeliculas() {
    const stored = localStorage.getItem('peliculas');
    if (stored) {
        peliculas = JSON.parse(stored);
    }
 
    if (!peliculas || peliculas.length < 20) {
        peliculas = generarPeliculasEjemplo();
        localStorage.setItem('peliculas', JSON.stringify(peliculas));
    }
    console.log(`🎬 ${peliculas.length} películas cargadas`);
}

function generarPeliculasEjemplo() {
    return [
        { id: 1, titulo: 'Inception', genero: 'Ciencia Ficción', director: 'Christopher Nolan', año: 2010, calificacion: 8.8, descripcion: 'Un ladrón que roba secretos corporativos a través del sueño.', imagen: 'https://pics.filmaffinity.com/inception-652954101-large.jpg' },
        { id: 2, titulo: 'The Godfather', genero: 'Drama', director: 'Francis Ford Coppola', año: 1972, calificacion: 9.2, descripcion: 'La historia de una familia mafiosa en Nueva York.', imagen: 'https://pics.filmaffinity.com/the_godfather-294875245-large.jpg' },
        { id: 3, titulo: 'Toy Story', genero: 'Comedia', director: 'John Lasseter', año: 1995, calificacion: 8.3, descripcion: 'Los juguetes cobran vida cuando los niños no están.', imagen: 'https://pics.filmaffinity.com/toy_story-149169881-large.jpg' },
        { id: 4, titulo: 'The Dark Knight', genero: 'Acción', director: 'Christopher Nolan', año: 2008, calificacion: 9.0, descripcion: 'Batman lucha contra el Joker.', imagen: 'https://pics.filmaffinity.com/the_dark_knight-102061119-large.jpg' },
        { id: 5, titulo: 'Pulp Fiction', genero: 'Drama', director: 'Quentin Tarantino', año: 1994, calificacion: 8.9, descripcion: 'Historias criminales entrelazadas.', imagen: 'https://pics.filmaffinity.com/pulp_fiction-210382116-large.jpg' },
        { id: 6, titulo: 'Forrest Gump', genero: 'Drama', director: 'Robert Zemeckis', año: 1994, calificacion: 8.8, descripcion: 'Un hombre especial vive increíbles aventuras.', imagen: 'https://pics.filmaffinity.com/forrest_gump-212765827-large.jpg' },
        { id: 7, titulo: 'The Matrix', genero: 'Ciencia Ficción', director: 'Hermanas Wachowski', año: 1999, calificacion: 8.7, descripcion: 'La realidad es una simulación.', imagen: 'https://pics.filmaffinity.com/the_matrix-155038517-large.jpg' },
        { id: 8, titulo: 'Interstellar', genero: 'Ciencia Ficción', director: 'Christopher Nolan', año: 2014, calificacion: 8.6, descripcion: 'Viaje interestelar.', imagen: 'https://pics.filmaffinity.com/interstellar-366875261-large.jpg' },
        { id: 9, titulo: 'Gladiator', genero: 'Acción', director: 'Ridley Scott', año: 2000, calificacion: 8.5, descripcion: 'Venganza en Roma.', imagen: 'https://pics.filmaffinity.com/gladiator-148249386-large.jpg' },
        { id: 10, titulo: 'Shawshank Redemption', genero: 'Drama', director: 'Frank Darabont', año: 1994, calificacion: 9.3, descripcion: 'Esperanza en prisión.', imagen: 'https://pics.filmaffinity.com/the_shawshank_redemption-576140557-large.jpg' },
        { id: 11, titulo: 'Jurassic Park', genero: 'Aventura', director: 'Steven Spielberg', año: 1993, calificacion: 8.1, descripcion: 'Dinosaurios clonados.', imagen: 'https://pics.filmaffinity.com/jurassic_park-172432727-large.jpg' },
        { id: 12, titulo: 'The Lion King', genero: 'Comedia', director: 'Roger Allers', año: 1994, calificacion: 8.5, descripcion: 'Un león rey.', imagen: 'https://pics.filmaffinity.com/the_lion_king-174585176-large.jpg' },
        { id: 13, titulo: 'Back to the Future', genero: 'Ciencia Ficción', director: 'Robert Zemeckis', año: 1985, calificacion: 8.5, descripcion: 'Viajes en el tiempo.', imagen: 'https://pics.filmaffinity.com/back_to_the_future-183366397-large.jpg' },
        { id: 14, titulo: 'The Silence of the Lambs', genero: 'Terror', director: 'Jonathan Demme', año: 1991, calificacion: 8.6, descripcion: 'Hannibal Lecter.', imagen: 'https://pics.filmaffinity.com/the_silence_of_the_lambs-154004455-large.jpg' },
        { id: 15, titulo: 'The Exorcist', genero: 'Terror', director: 'William Friedkin', año: 1973, calificacion: 8.0, descripcion: 'Posesión demoníaca.', imagen: 'https://pics.filmaffinity.com/the_exorcist-170040572-large.jpg' },
        { id: 16, titulo: 'Avengers: Endgame', genero: 'Acción', director: 'Russo Bros', año: 2019, calificacion: 8.4, descripcion: 'Los Vengadores contra Thanos.', imagen: 'https://pics.filmaffinity.com/avengers_endgame-205370620-large.jpg' },
        { id: 17, titulo: 'Spider-Man: Into the Spider-Verse', genero: 'Animación', director: 'Peter Ramsey', año: 2018, calificacion: 8.4, descripcion: 'Miles Morales.', imagen: 'https://pics.filmaffinity.com/spider_man_into_the_spider_verse-582711823-large.jpg' },
        { id: 18, titulo: 'Parasite', genero: 'Drama', director: 'Bong Joon-ho', año: 2019, calificacion: 8.6, descripcion: 'Clases sociales.', imagen: 'https://pics.filmaffinity.com/parasite_gisaengchung-571118681-large.jpg' },
        { id: 19, titulo: 'Joker', genero: 'Drama', director: 'Todd Phillips', año: 2019, calificacion: 8.7, descripcion: 'Origen del villano.', imagen: 'https://pics.filmaffinity.com/joker-790677196-large.jpg' },
        { id: 20, titulo: 'La La Land', genero: 'Comedia', director: 'Damien Chazelle', año: 2016, calificacion: 8.0, descripcion: 'Musical en Los Ángeles.', imagen: 'https://pics.filmaffinity.com/la_la_land-162021367-large.jpg' },
        { id: 21, titulo: 'The Lord of the Rings', genero: 'Aventura', director: 'Peter Jackson', año: 2001, calificacion: 8.8, descripcion: 'La comunidad del anillo.', imagen: 'https://pics.filmaffinity.com/the_lord_of_the_rings_the_fellowship_of_the_ring-958609323-large.jpg' },
        { id: 22, titulo: 'Star Wars: A New Hope', genero: 'Ciencia Ficción', director: 'George Lucas', año: 1977, calificacion: 8.6, descripcion: 'La guerra de las galaxias.', imagen: 'https://pics.filmaffinity.com/star_wars_episode_iv_a_new_hope-412815825-large.jpg' }
    ];
}

function generarId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

// ---------- EVENTOS ----------
function conectarEventos() {
    console.log('🔌 Conectando eventos...');

    const formLogin = document.getElementById('formLogin');
    if (formLogin) formLogin.addEventListener('submit', handleLogin);

    const formRegistro = document.getElementById('formRegistro');
    if (formRegistro) formRegistro.addEventListener('submit', handleRegistro);

    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) btnLogout.addEventListener('click', handleLogout);

    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) btnLogin.addEventListener('click', mostrarLogin);

    const btnGuardar = document.getElementById('btnGuardarPelicula');
    if (btnGuardar) btnGuardar.addEventListener('click', guardarPelicula);

    // BUSCADOR (cada letra)
    const inputBuscar = document.getElementById('inputBuscar');
    if (inputBuscar) {
        inputBuscar.removeEventListener('input', aplicarFiltros); // evitar duplicados
        inputBuscar.addEventListener('input', aplicarFiltros);
    }

    // FILTRO GÉNERO
    const selectGenero = document.getElementById('selectGenero');
    if (selectGenero) {
        selectGenero.removeEventListener('change', aplicarFiltros);
        selectGenero.addEventListener('change', aplicarFiltros);
    }

    // Link "Vuelve al Login"
    const linkLogin = document.getElementById('linkLogin');
    if (linkLogin) {
        linkLogin.addEventListener('click', function(e) {
            e.preventDefault();
            const loginTab = document.getElementById('login-tab');
            if (loginTab) loginTab.click();
        });
    }

    // Modal - limpiar formulario al abrir
    const modalPelicula = document.getElementById('modalPelicula');
    if (modalPelicula) {
        modalPelicula.addEventListener('show.bs.modal', function() {
            if (!peliculaEditandoId) limpiarFormularioPelicula();
        });
    }
}

// ---------- LOGIN / LOGOUT ----------
function handleLogin(e) {
    e.preventDefault();
    const usuario = document.getElementById('inputUser').value.trim();
    const password = document.getElementById('inputPassword').value.trim();
    const encontrado = usuarios.find(u => u.usuario === usuario && u.password === password);
    if (encontrado) {
        usuarioActual = encontrado;
        localStorage.setItem('usuarioActual', JSON.stringify(usuarioActual));
        verificarSesion();
        document.getElementById('formLogin').reset();
        Swal.fire('Bienvenido', `Hola ${encontrado.nombre}`, 'success');
    } else {
        Swal.fire('Error', 'Usuario o contraseña incorrectos', 'error');
    }
}

function handleRegistro(e) {
    e.preventDefault();
    const nombre = document.getElementById('inputNombre').value.trim();
    const email = document.getElementById('inputEmail').value.trim();
    const usuario = document.getElementById('inputUserReg').value.trim();
    const password = document.getElementById('inputPasswordReg').value.trim();
    const confirm = document.getElementById('inputConfirmPassword').value.trim();

    if (usuario.length < 4) return Swal.fire('Error', 'Usuario mínimo 4 caracteres', 'error');
    if (password.length < 6) return Swal.fire('Error', 'Contraseña mínimo 6 caracteres', 'error');
    if (password !== confirm) return Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
    if (usuarios.find(u => u.usuario === usuario)) return Swal.fire('Error', 'Usuario ya existe', 'error');

    const nuevo = { nombre, email, usuario, password };
    usuarios.push(nuevo);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    Swal.fire('Registro exitoso', 'Ahora puedes iniciar sesión', 'success');
    document.getElementById('formRegistro').reset();
    document.getElementById('login-tab').click();
}

function handleLogout() {
    localStorage.removeItem('usuarioActual');
    usuarioActual = null;
    verificarSesion();
    Swal.fire('Sesión cerrada', 'Hasta pronto', 'info');
}

function mostrarLogin() {
    document.getElementById('loginSection').style.display = 'flex';
    document.getElementById('mainContent').style.display = 'none';
}

function verificarSesion() {
    const storedUser = localStorage.getItem('usuarioActual');
    usuarioActual = storedUser ? JSON.parse(storedUser) : null;

    const loginSection = document.getElementById('loginSection');
    const mainContent = document.getElementById('mainContent');
    const btnLogin = document.getElementById('btnLogin');
    const btnLogout = document.getElementById('btnLogout');
    const btnAgregar = document.getElementById('btnAgregar');

    if (usuarioActual) {
        loginSection.style.display = 'none';
        mainContent.style.display = 'block';
        btnLogin.style.display = 'none';
        btnLogout.style.display = 'block';
        btnAgregar.style.display = 'block';
        // Refrescar vistas
        aplicarFiltros();      // muestra grid filtrado (o todos)
        mostrarSlider();       // slider con los 8 más nuevos
    } else {
        loginSection.style.display = 'flex';
        mainContent.style.display = 'none';
        btnLogin.style.display = 'block';
        btnLogout.style.display = 'none';
        btnAgregar.style.display = 'none';
    }
}

// ---------- CRUD PELÍCULAS ----------
function guardarPelicula() {
    const titulo = document.getElementById('inputTitulo').value.trim();
    const genero = document.getElementById('inputGenero').value;
    const director = document.getElementById('inputDirector').value.trim();
    const año = parseInt(document.getElementById('inputAno').value);
    const calif = parseFloat(document.getElementById('inputCalificacion').value);
    const desc = document.getElementById('inputDescripcion').value.trim();
    const img = document.getElementById('inputImagen').value.trim();

    if (!titulo || !genero || !director || !año || !calif || !desc || !img) {
        return Swal.fire('Error', 'Todos los campos son obligatorios', 'error');
    }

    if (peliculaEditandoId) {
        const idx = peliculas.findIndex(p => p.id === peliculaEditandoId);
        if (idx !== -1) {
            peliculas[idx] = { ...peliculas[idx], titulo, genero, director, año, calificacion: calif, descripcion: desc, imagen: img };
            Swal.fire('Éxito', 'Película actualizada', 'success');
        }
    } else {
        const nueva = { id: generarId(), titulo, genero, director, año, calificacion: calif, descripcion: desc, imagen: img };
        peliculas.push(nueva);
        Swal.fire('Éxito', 'Película agregada', 'success');
    }

    localStorage.setItem('peliculas', JSON.stringify(peliculas));
    bootstrap.Modal.getInstance(document.getElementById('modalPelicula')).hide();
    limpiarFormularioPelicula();
    peliculaEditandoId = null;
    document.getElementById('modalTitulo').innerHTML = '<i class="bi bi-plus-circle"></i> Agregar Película';
    aplicarFiltros();
    mostrarSlider();
}

function editarPelicula(id) {
    const p = peliculas.find(p => p.id === id);
    if (!p) return;
    peliculaEditandoId = id;
    document.getElementById('inputTitulo').value = p.titulo;
    document.getElementById('inputGenero').value = p.genero;
    document.getElementById('inputDirector').value = p.director;
    document.getElementById('inputAno').value = p.año;
    document.getElementById('inputCalificacion').value = p.calificacion;
    document.getElementById('inputDescripcion').value = p.descripcion;
    document.getElementById('inputImagen').value = p.imagen;
    document.getElementById('modalTitulo').innerHTML = '<i class="bi bi-pencil-square"></i> Editar Película';
    new bootstrap.Modal(document.getElementById('modalPelicula')).show();
}

function eliminarPelicula(id) {
    Swal.fire({
        title: '¿Eliminar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar'
    }).then(result => {
        if (result.isConfirmed) {
            peliculas = peliculas.filter(p => p.id !== id);
            localStorage.setItem('peliculas', JSON.stringify(peliculas));
            aplicarFiltros();
            mostrarSlider();
            Swal.fire('Eliminada', 'La película fue eliminada', 'success');
        }
    });
}

function verDetalles(id) {
    const p = peliculas.find(p => p.id === id);
    if (!p) return;
    document.getElementById('detallesTitulo').innerHTML = `<i class="bi bi-film"></i> ${p.titulo}`;
    document.getElementById('detallesImagen').src = p.imagen;
    document.getElementById('detallesGenero').textContent = p.genero;
    document.getElementById('detallesDirector').textContent = p.director;
    document.getElementById('detallesAno').textContent = p.año;
    document.getElementById('detallesCalificacion').textContent = p.calificacion;
    document.getElementById('detallesDescripcion').textContent = p.descripcion;
    new bootstrap.Modal(document.getElementById('modalDetalles')).show();
}

function limpiarFormularioPelicula() {
    document.getElementById('formPelicula').reset();
    peliculaEditandoId = null;
    document.getElementById('modalTitulo').innerHTML = '<i class="bi bi-plus-circle"></i> Agregar Película';
}

// ---------- MOSTRAR GRID ----------
function mostrarPeliculas(arrayMostrar) {
    const grid = document.getElementById('gridPeliculas');
    const sinResultados = document.getElementById('sinResultados');
    if (!grid) return;

    if (!arrayMostrar || arrayMostrar.length === 0) {
        grid.innerHTML = '';
        sinResultados.style.display = 'block';
        return;
    }

    sinResultados.style.display = 'none';
    grid.innerHTML = arrayMostrar.map(p => `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="movie-card">
                <img src="${p.imagen}" alt="${p.titulo}" class="movie-image" onerror="this.src='https://via.placeholder.com/300x450?text=Sin+Imagen'">
                <div class="movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class="movie-genre">${p.genero}</span>
                    <div class="movie-meta"><i class="bi bi-person"></i> ${p.director.split(' ').slice(0,2).join(' ')}... <i class="bi bi-calendar"></i> ${p.año}</div>
                    <div class="movie-rating">${generarEstrellas(p.calificacion)} (${p.calificacion})</div>
                    <p class="movie-description">${p.descripcion.substring(0,80)}...</p>
                    <div class="movie-actions">
                        <button class="btn btn-info btn-sm" onclick="verDetalles(${p.id})"><i class="bi bi-eye"></i></button>
                        <button class="btn btn-warning btn-sm" onclick="editarPelicula(${p.id})"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarPelicula(${p.id})"><i class="bi bi-trash"></i></button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ---------- SLIDER (solo 8 más nuevas) ----------
function mostrarSlider() {
    const slider = document.getElementById('carouselMovies');
    if (!slider) return;
    const recientes = [...peliculas].sort((a,b) => b.id - a.id).slice(0, 8);
    if (recientes.length === 0) {
        slider.innerHTML = '<p class="text-center w-100">Sin películas</p>';
        return;
    }
    slider.innerHTML = recientes.map(p => `
        <div class="slider-movie-card" onclick="verDetalles(${p.id})">
            <img src="${p.imagen}" alt="${p.titulo}" onerror="this.src='https://via.placeholder.com/180x250?text=Sin+Imagen'">
            <div class="slider-movie-info">
                <h6>${p.titulo}</h6>
                <small>${p.genero} | ${p.año}</small>
                <small class="text-warning">⭐ ${p.calificacion}</small>
            </div>
        </div>
    `).join('');
}

function generarEstrellas(cal) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(cal)) html += '<i class="bi bi-star-fill"></i>';
        else if (i === Math.floor(cal)+1 && cal % 1 >= 0.5) html += '<i class="bi bi-star-half"></i>';
        else html += '<i class="bi bi-star"></i>';
    }
    return html;
}

// ---------- FILTROS ----------
function aplicarFiltros() {
    console.log('🔍 Aplicando filtros');
    let filtradas = [...peliculas];

    const texto = document.getElementById('inputBuscar')?.value.toLowerCase() || '';
    if (texto) {
        filtradas = filtradas.filter(p =>
            p.titulo.toLowerCase().includes(texto) ||
            p.director.toLowerCase().includes(texto) ||
            p.genero.toLowerCase().includes(texto)
        );
    }

    const genero = document.getElementById('selectGenero')?.value || '';
    if (genero) {
        filtradas = filtradas.filter(p => p.genero === genero);
    }

    mostrarPeliculas(filtradas);
}

// ---------- SLIDER SCROLL ----------
function scrollSlider(dir) {
    const el = document.getElementById('carouselMovies');
    if (el) el.scrollLeft += dir * 300;
}

// ---------- EXPONER GLOBALES ----------
window.editarPelicula = editarPelicula;
window.eliminarPelicula = eliminarPelicula;
window.verDetalles = verDetalles;
window.scrollSlider = scrollSlider;