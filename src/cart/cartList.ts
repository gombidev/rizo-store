import type { CartItem } from "../interfaces/cart-item.interface";
import { $openCart } from "./cartDrawer";
import { cart, decreaseQuantity, getCartTotal, increaseQuantity, removeFromCart } from "./cartStore";
import { getCartCount } from "./cartStore";

const $cartCount = document.querySelector("#cartCount") as HTMLSpanElement;
const $cartList = document.querySelector("#cartList") as HTMLUListElement;
const $cartTemplate = document.querySelector("#cartTemplate") as HTMLTemplateElement;
const $cartTotal = document.querySelector("#cartTotal") as HTMLDataElement;

const renderCartCount = () => {
    const count = getCartCount();

    $cartCount.textContent = count > 99 ? "99+" : String(count);
    $cartCount.hidden = count === 0;

    $openCart.setAttribute(
        "aria-label",
        count === 0 ? "Carrito de compras" : `Carrito de compras, ${count} ${count === 1 ? "producto" : "productos"}`
    );
};

export const renderCartList = async () => {
    $cartList.innerHTML = "";
    cart.forEach((cartItem) => {
        const clone = createCartItem(cartItem, $cartTemplate);
        $cartList.appendChild(clone);
    });

    $cartTotal.textContent = `$${getCartTotal().toFixed(2)}`;
    renderCartCount();
};

const createCartItem = (cartItem: CartItem, $cartTemplate: HTMLTemplateElement) => {
    const { image, title, price, quantity, category } = cartItem;

    const clone = $cartTemplate.content.cloneNode(true) as DocumentFragment;
    const lineTotal = price * quantity;

    clone.querySelector("img")!.src = image;
    clone.querySelector("img")!.alt = title;
    clone.querySelector("h3")!.textContent = title;
    clone.querySelector("p")!.textContent = category;
    clone.querySelector("data")!.value = String(lineTotal);
    clone.querySelector("data")!.textContent = `$${lineTotal.toFixed(2)}`;
    clone.querySelector("span")!.textContent = String(quantity);

    const $removeButton = clone.querySelector('[data-action="remove"]') as HTMLButtonElement;
    const $decreaseButton = clone.querySelector('[data-action="decrease"]') as HTMLButtonElement;
    const $increaseButton = clone.querySelector('[data-action="increase"]') as HTMLButtonElement;

    $removeButton.setAttribute("aria-label", `Eliminar ${title} del carrito`);
    $decreaseButton.setAttribute("aria-label", `Quitar una unidad de ${title}`);
    $increaseButton.setAttribute("aria-label", `Agregar una unidad de ${title}`);

    $decreaseButton.disabled = quantity === 1;

    $removeButton.addEventListener("click", () => {
        removeFromCart(cartItem.id);
        renderCartList();
    });

    $decreaseButton.addEventListener("click", () => {
        decreaseQuantity(cartItem.id);
        renderCartList();
    });

    $increaseButton.addEventListener("click", () => {
        increaseQuantity(cartItem.id);
        renderCartList();
    });

    return clone;
}