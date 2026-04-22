// --- CONFIGURACIÓN DE MENÚ ESTÁTICO (Sin Base de Datos) ---
const MENU = {
    burgers: [
        { nombre: "Cheeseburger", desc: "Medallón de carne, cheddar x6", precioDoble: 13500 },
        { nombre: "Clásica", desc: "Medallón, cheddar x3, lechuga, tomate, cebolla, salsa especial", precioDoble: 13500 },
        { nombre: "Cuarto de Libra", desc: "Medallón, cheddar x3, salsa cuarto de libra", precioDoble: 13500 },
        { nombre: "Cheesebacon", desc: "Medallón, cheddar x3, panceta, ketchup", precioDoble: 14300 },
        { nombre: "Stacker", desc: "Medallón, cheddar x3, panceta, salsa stacker", precioDoble: 14300 },
        { nombre: "Tasty", desc: "Medallón, cheddar x3, lechuga, cebolla, salsa tasty", precioDoble: 13700 },
        { nombre: "Topo's", desc: "Medallón de carne, cheddar x4, panceta, huevo, barbacoa", precioDoble: 14500 },
        { nombre: "Triplecheese", desc: "Medallón de carne, cheddar x6", precioDoble: 15500 },
        { nombre: "Big", desc: "Medallón de carne, cheddar x4, cebolla en ambos medallones, salsa Big", precioDoble: 13500 },
        { nombre: "Jam Bacon", desc: "Medallón de carne, cheddar x3, mermelada de panceta, barbacoa", precioDoble: 14000 },
        { nombre: "Crispy", desc: "Medallón de carne, cheddar x3, panceta, cebolla crispy, salsa alioli", precioDoble: 14300 }
    ],
    bebidas: [
        { nombre: "Coca Cola", desc: "Botella 500ml", precio: 2500, img: "assets/cocacola.png" },
        { nombre: "Coca Cola Zero", desc: "Botella 500ml", precio: 2500, img: "assets/cocacola.png" },
        { nombre: "Sprite", desc: "Botella 500ml", precio: 2500, img: "assets/sprite.png" },
        { nombre: "Fanta", desc: "Botella 500ml", precio: 2500, img: "assets/fanta.png" }
    ],
    agregados: [
        { nombre: "Medallón", precio: 2700 },
        { nombre: "Cheddar", precio: 1000 },
        { nombre: "Panceta", precio: 1500 },
        { nombre: "Huevo", precio: 1000 },
        { nombre: "Lechuga, tomate y cebolla", precio: 1000 },
        { nombre: "Salsas", precio: 1000 },
        { nombre: "Mermelada de panceta", precio: 1500 },
        { nombre: "Cheddar Papas", precio: 2000 },
        { nombre: "Panceta papas", precio: 2000 }
    ],
    envios: [
        { zona: "Aldo Bonzi", precio: 1200 },
        { zona: "Ciudad Evita", precio: 1200 },
        { zona: "Tapiales (parte)", precio: 2000 }
    ]
};

let carrito = [];
// --- NÚMERO DE WHATSAPP ACTUALIZADO ---
const numeroWhatsappGlobal = "541151124224"; 

const contenedorBurgers = document.getElementById('productos-contenedor');
const contenedorExtras = document.getElementById('extras-contenedor');
const contenedorBebidas = document.getElementById('bebidas-contenedor');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const listaCarrito = document.getElementById('lista-carrito');
const precioTotalDOM = document.getElementById('precio-total');
const cartCounter = document.getElementById('cart-counter');
const btnWhatsApp = document.getElementById('btn-whatsapp');
const inputNotas = document.getElementById('pedido-notas');
const selectEnvio = document.getElementById('zona-envio');

// ================= CARGAR MENÚ =================
function cargarMenu() {
    // 1. Cargar Burgers
    contenedorBurgers.innerHTML = '';
    MENU.burgers.forEach((p, index) => {
        const div = document.createElement('div');
        div.classList.add('product-card');
        
        // Buscamos si existe una imagen con el nombre de la burger, sino usamos logo
        let imgName = p.nombre.replace(/\s+/g, '') + '.jpeg';
        let imagenUrl = `assets/${imgName}`; 
        
        div.innerHTML = `
            <img src="${imagenUrl}" alt="${p.nombre}" class="product-img" onerror="this.src='assets/logo.png'; this.classList.add('img-contain')">
            <div class="product-info">
                <h3 class="product-title">${p.nombre}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-actions">
                    <select id="select-burger-${index}" class="size-selector">
                        <option value="Doble|${p.precioDoble}">Doble - $${p.precioDoble.toLocaleString('es-AR')}</option>
                        <option value="Simple|${p.precioDoble - 1000}">Simple - $${(p.precioDoble - 1000).toLocaleString('es-AR')}</option>
                    </select>
                    <button class="btn-add" onclick="agregarBurger(${index}, event)">Agregar al Pedido</button>
                </div>
            </div>`;
        contenedorBurgers.appendChild(div);
    });

    // 2. Cargar Bebidas
    contenedorBebidas.innerHTML = '';
    MENU.bebidas.forEach((p) => {
        const div = document.createElement('div');
        div.classList.add('product-card');
        div.innerHTML = `
            <img src="${p.img}" alt="${p.nombre}" class="product-img img-contain">
            <div class="product-info">
                <h3 class="product-title">${p.nombre}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-actions">
                    <button class="btn-add" onclick="agregarItem('${p.nombre}', ${p.precio}, event)">Agregar $${p.precio.toLocaleString('es-AR')}</button>
                </div>
            </div>`;
        contenedorBebidas.appendChild(div);
    });

    // 3. Cargar Agregados
    contenedorExtras.innerHTML = '';
    MENU.agregados.forEach((p) => {
        const div = document.createElement('div');
        div.classList.add('product-card');
        div.innerHTML = `
            <div class="product-info">
                <h3 class="product-title" style="font-size: 1rem;">${p.nombre}</h3>
                <div class="product-actions">
                    <button class="btn-add" onclick="agregarItem('${p.nombre}', ${p.precio}, event)">+ $${p.precio.toLocaleString('es-AR')}</button>
                </div>
            </div>`;
        contenedorExtras.appendChild(div);
    });

    // 4. Cargar Zonas de Envío en el Select
    selectEnvio.innerHTML = '<option value="0" data-zona="No seleccionado">Seleccioná tu zona...</option>';
    MENU.envios.forEach(e => {
        selectEnvio.innerHTML += `<option value="${e.precio}" data-zona="${e.zona}">${e.zona} (+$${e.precio})</option>`;
    });
}

function agregarBurger(index, event) {
    animarVuelo(event);
    const p = MENU.burgers[index];
    const selector = document.getElementById(`select-burger-${index}`);
    const valores = selector.value.split('|');
    const variante = valores[0];
    const precio = parseInt(valores[1]);
    
    carrito.push({ nombre: `${p.nombre} ${variante}`, precio: precio });
    actualizarCarrito();
    mostrarNotificacion(`¡${p.nombre} agregada!`);
}

function agregarItem(n, p, event) {
    animarVuelo(event);
    carrito.push({ nombre: n, precio: p });
    actualizarCarrito();
    mostrarNotificacion(`¡${n} agregado!`);
}

function eliminarItem(i) { 
    carrito.splice(i, 1); actualizarCarrito(); 
}

function actualizarCarrito() {
    listaCarrito.innerHTML = ''; 
    let subtotal = 0;
    cartCounter.innerText = carrito.length;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p style="text-align:center; padding: 20px; color:#888;">Tu carrito está vacío.</p>';
        btnWhatsApp.disabled = true;
    } else {
        btnWhatsApp.disabled = false;
        carrito.forEach((item, i) => {
            subtotal += item.precio;
            const li = document.createElement('li');
            li.classList.add('cart-item');
            li.innerHTML = `<div class="item-details"><h4>${item.nombre}</h4><p>$${item.precio.toLocaleString('es-AR')}</p></div>
                <button class="btn-remove" onclick="eliminarItem(${i})"><i class="fa-solid fa-trash"></i></button>`;
            listaCarrito.appendChild(li);
        });
    }

    // Calcular envío si es Delivery
    let costoEnvio = 0;
    if (document.getElementById('metodo-entrega').value === 'Delivery') {
        costoEnvio = parseInt(selectEnvio.value);
    }

    let totalFinal = subtotal + costoEnvio;
    precioTotalDOM.innerText = "$" + totalFinal.toLocaleString('es-AR');
}

// ================= UI HELPERS =================
function abrirCarrito() { cartSidebar.classList.add('active'); cartOverlay.classList.add('active'); document.body.classList.add('no-scroll'); }
function cerrarCarrito() { cartSidebar.classList.remove('active'); cartOverlay.classList.remove('active'); document.body.classList.remove('no-scroll'); }

function toggleDireccion() {
    const m = document.getElementById('metodo-entrega').value;
    document.getElementById('grupo-direccion').style.display = m === 'Delivery' ? 'block' : 'none';
    document.getElementById('grupo-envio-precio').style.display = m === 'Delivery' ? 'block' : 'none';
    actualizarCarrito();
}

function animarVuelo(event) {
    const btnCarrito = document.getElementById('btn-abrir-carrito');
    const coordsCarrito = btnCarrito.getBoundingClientRect();
    const particle = document.createElement('div');
    particle.className = 'flying-item';
    particle.innerHTML = '<i class="fa-solid fa-burger"></i>';
    particle.style.left = `${event.clientX - 20}px`;
    particle.style.top = `${event.clientY - 20}px`;
    document.body.appendChild(particle);
    setTimeout(() => {
        particle.style.left = `${coordsCarrito.left + (coordsCarrito.width / 2) - 20}px`;
        particle.style.top = `${coordsCarrito.top + (coordsCarrito.height / 2) - 20}px`;
        particle.style.transform = 'scale(0.3) rotate(360deg)';
        particle.style.opacity = '0.7';
    }, 50);
    setTimeout(() => {
        particle.remove();
        const btn = document.getElementById('btn-abrir-carrito');
        btn.classList.add('cart-animate');
        setTimeout(() => btn.classList.remove('cart-animate'), 400);
    }, 1200);
}

function mostrarNotificacion(mensaje) {
    const t = document.getElementById('notificacion');
    t.innerText = mensaje; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// ================= WHATSAPP SEND =================
btnWhatsApp.addEventListener('click', () => {
    let subtotal = 0;
    let m = "*NUEVO PEDIDO - TOPO'S BURGER*\n\n";
    carrito.forEach(i => { 
        m += `- ${i.nombre}: $${i.precio.toLocaleString('es-AR')}\n`; 
        subtotal += i.precio; 
    });

    const metodoEntrega = document.getElementById('metodo-entrega').value;
    let costoEnvio = 0;

    m += `\n*Subtotal:* $${subtotal.toLocaleString('es-AR')}\n`;

    if (metodoEntrega === "Delivery") {
        const zonaNombre = selectEnvio.options[selectEnvio.selectedIndex].getAttribute('data-zona');
        costoEnvio = parseInt(selectEnvio.value);
        m += `*Envío (${zonaNombre}):* $${costoEnvio.toLocaleString('es-AR')}\n`;
        m += `*Dirección:* ${document.getElementById('direccion-envio').value}\n`;
    }

    m += `*TOTAL:* $${(subtotal + costoEnvio).toLocaleString('es-AR')}\n\n`;
    m += `*Pago:* ${document.getElementById('metodo-pago').value}\n`;
    m += `*Modo:* ${metodoEntrega}\n`;
    
    if (inputNotas.value.trim() !== "") m += `*Aclaraciones:* ${inputNotas.value.trim()}`;
    
    window.open(`https://wa.me/${numeroWhatsappGlobal}?text=${encodeURIComponent(m)}`, '_blank');
});

// Inicialización
document.getElementById('btn-abrir-carrito').addEventListener('click', abrirCarrito);
document.getElementById('btn-cerrar-carrito').addEventListener('click', cerrarCarrito);
cartOverlay.addEventListener('click', cerrarCarrito);

cargarMenu();