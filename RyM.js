const contenedor = document.getElementById('contenedor')
const plantilla = document.getElementById('plantilla')
const buscador = document.getElementById('buscador')
const statusFiltro = document.getElementById('status')
const genderFiltro = document.getElementById('gender')
const speciesFiltro = document.getElementById('species')
let personajes = []

async function obtenerPersonajes() {
    try {
        const response = await fetch("https://rickandmortyapi.com/api/character")
        const data = await response.json()
        console.log(data)
        personajes = data.results;
        mostrarPersonajes(personajes)
    } catch(error) {
        console.error(error)
    }
}

function mostrarPersonajes(lista) {
    contenedor.innerHTML = ''
    const fragmento = document.createDocumentFragment()

    lista.forEach(personaje => {
        const clone = plantilla.content.cloneNode(true)

        clone.querySelector('.image').src = personaje.image
        clone.querySelector('.id').textContent = personaje.id
        clone.querySelector('.nombre').textContent = `Nombre: ${personaje.name}`
        clone.querySelector('.status').textContent = `Estatus: ${personaje.status}`
        clone.querySelector('.species').textContent = `Especie: ${personaje.species}`
        clone.querySelector('.gender').textContent = `Genero: ${personaje.gender}`

        fragmento.appendChild(clone)
    })
    contenedor.appendChild(fragmento)
}

buscador.addEventListener('input', () => {
    const texto = buscador.value.toLowerCase()
    const filtrados = personajes.filter(personaje =>
        personaje.name.toLowerCase().includes(texto)
    )
    mostrarPersonajes(filtrados)
})

function filtrarPersonajes () {
    const statusSeleccionado = statusFiltro.value.toLowerCase()
    const genderSeleccionado = genderFiltro.value.toLowerCase()
    const speciesSeleccionado = speciesFiltro.value.toLowerCase()

    const personajesFiltrados = personajes.filter(personaje => {
        const coincideStatus = statusSeleccionado === "" || personaje.status.toLowerCase() === statusSeleccionado
        const coincideGender = genderSeleccionado === "" || personaje.gender.toLowerCase() === genderSeleccionado 
        const coincideSpecies = speciesSeleccionado === "" || personaje.species.toLowerCase() === speciesSeleccionado 

        return coincideGender && coincideSpecies && coincideStatus
    })
    mostrarPersonajes(personajesFiltrados)
}

statusFiltro.addEventListener('change', filtrarPersonajes)
genderFiltro.addEventListener('change', filtrarPersonajes)
speciesFiltro.addEventListener('change', filtrarPersonajes)

obtenerPersonajes()
