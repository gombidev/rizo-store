# Rizo

Tienda en línea de práctica hecha con TypeScript y Tailwind CSS. Consume los productos de [Fake Store API](https://fakestoreapi.com/) (ropa, joyería y electrónica) y los muestra en un catálogo con carrito de compras.

**Demo:** https://rizo-store-two.vercel.app/

> 🚧 Proyecto en desarrollo.

## Tecnologías

- [Vite](https://vite.dev/)
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Fake Store API](https://fakestoreapi.com/)

## Funcionalidades

- [x] Navegación con logo y botón del carrito
- [x] Banner con versiones para escritorio y celular
- [x] Catálogo responsive con los productos de la API
- [x] Barra de carga mientras llegan los productos
- [x] Carrito como panel lateral que entra desde la derecha
- [x] Agregar productos al carrito
- [x] Mostrar los productos dentro del carrito
- [x] Eliminar productos del carrito
- [x] Cambiar la cantidad de cada producto
- [x] Calcular el subtotal
- [x] Contador de productos en el ícono del carrito
- [x] Guardar el carrito en `localStorage` para que no se pierda al recargar
- [ ] Mensaje cuando el carrito está vacío
- [ ] Categorías traducidas al español

## Cómo correrlo

Necesitas [Node.js](https://nodejs.org/) y [pnpm](https://pnpm.io/).

```bash
# Instalar las dependencias
pnpm install

# Levantar el servidor de desarrollo
pnpm dev

# Generar la versión de producción en dist/
pnpm build
```

## Estructura

```
public/                    Imágenes del banner, favicon e íconos (icons.svg)
src/
├── cart/
│   ├── cartDrawer.ts      Abrir y cerrar el panel del carrito
│   ├── cartList.ts        Pintar los productos del carrito, el subtotal y el contador
│   └── cartStore.ts       Datos del carrito y guardado en localStorage
├── interfaces/            Tipos de TypeScript (Product, CartItem)
├── product/
│   ├── getProducts.ts     Petición de los productos a la API
│   ├── productList.ts     Tarjetas del catálogo
│   ├── productsLoader.ts  Barra de carga y mensaje de error
│   └── productsQuantity.ts Cantidad de productos del catálogo
├── main.ts                Punto de entrada
└── style.css              Tailwind y el tema (fuente, animaciones, cursor)
index.html                 Estructura de la página y templates
```
