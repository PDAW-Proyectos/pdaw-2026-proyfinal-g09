class CabeceraSitio extends HTMLElement {
  connectedCallback() {
    const salto = document.createElement('a');
    salto.className = 'salto'; salto.href = '#contenido'; salto.textContent = 'Saltar al contenido';
    const header = document.createElement('header'); header.className = 'cabecera';
    const marca = document.createElement('a'); marca.className = 'marca'; marca.href = './';
    marca.setAttribute('aria-label', 'La cochera de Nidodo, inicio');
    const imagen = document.createElement('img'); imagen.src = './img/icono-nidodo.jpeg';
    imagen.alt = ''; imagen.width = 44; imagen.height = 44;
    const nombre = document.createElement('span');
    nombre.append('LA COCHERA', document.createElement('br'), 'DE NIDODO'); marca.append(imagen, nombre);
    const nav = document.createElement('nav'); nav.setAttribute('aria-label', 'Navegación principal');
    for (const [texto, href] of [['El juego', '#juego'], ['Imágenes', '#imagenes'], ['Demo', '#demo']]) {
      const enlace = document.createElement('a'); enlace.href = href; enlace.textContent = texto; nav.append(enlace);
    }
    const jugar = document.createElement('a'); jugar.className = 'boton secundario';
    jugar.href = './demo/'; jugar.target = '_blank'; jugar.rel = 'noopener'; jugar.textContent = 'Jugar demo';
    header.append(marca, nav, jugar); this.append(salto, header);
  }
}
class PieSitio extends HTMLElement {
  connectedCallback() {
    const footer = document.createElement('footer'); footer.className = 'contenedor pie';
    const nombre = document.createElement('span'); nombre.textContent = 'LA COCHERA DE NIDODO';
    const descripcion = document.createElement('span'); descripcion.textContent = 'Un proyecto independiente.';
    const volver = document.createElement('a'); volver.href = '#juego'; volver.textContent = 'Volver arriba ↑';
    footer.append(nombre, descripcion, volver); this.append(footer);
  }
}
customElements.define('cabecera-sitio', CabeceraSitio);
customElements.define('pie-sitio', PieSitio);
