const productos = [
    {
      nombre: 'Kurimaju',
      descripcion: 'Peluche de kurimanju de 30 cm.',
      precio: 2.00 ,
      imagen: 'kurimanju.png'
    },
    {
      nombre: 'Usagi Miku',
      descripcion: 'Peluche de Usagi edicion miku de 30cm.',
      precio: 2.00,
      imagen: 'usagi miku.png'
    },
    {
      nombre: 'Momonga',
      descripcion: 'Peluche de Momonga de 30 cm.',
      precio: 2.00,
      imagen: 'momong.png'
    },
    {
      nombre: 'Hachiware',
      descripcion: 'Peluche de Hachiware de 30cm.',
      precio: 2.00,
      imagen: 'hachiware.png'
    }
  ];
 
  const catalogo = document.getElementById('catalogo');
 
  /**
   * Crea la tarjeta HTML para un producto dado.
   * @param {Object} producto
   * @returns {HTMLElement} card
   */
  function crearTarjetaProducto(producto) {
    const card = document.createElement('article');
    card.className = 'producto-card';
 
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.loading = 'lazy';
 
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
 
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
 
    const precio = document.createElement('div');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
 
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
    boton.addEventListener('click', () => {
      alert(`Has añadido "${producto.nombre}" al carrito (precio: $${producto.precio.toFixed(2)})`);
    });
 
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
 
    return card;
  }
 
  function renderizarCatalogo() {
    catalogo.innerHTML = '';
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
 
  window.addEventListener('DOMContentLoaded', renderizarCatalogo);
