import type { CartItem } from "../interfaces/cart-item.interface";
import { renderCartList } from "./cartList";

export const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

export const getCart = () => cart;

export const addToCart = (item: CartItem) => {
    const itemInCart = cart.find((cartItem) => cartItem.id === item.id);

    if (itemInCart) {
        itemInCart.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCartList();
};

export const removeFromCart = (id: number) => {
    const itemIndex = cart.findIndex((cartItem) => cartItem.id === id);
    cart.splice(itemIndex, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCartList();
};

export const decreaseQuantity = (id: number) => {
    const itemInCart = cart.find((cartItem) => cartItem.id === id);
    if (itemInCart && itemInCart.quantity > 1) {
        itemInCart.quantity -= 1;
        localStorage.setItem("cart", JSON.stringify(cart));
    }
};

export const increaseQuantity = (id: number) => {
    const itemInCart = cart.find((cartItem) => cartItem.id === id);
    if (itemInCart) {
        itemInCart.quantity += 1;
        localStorage.setItem("cart", JSON.stringify(cart));
    }
};

export const getCartTotal = () => cart.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0);

export const getCartCount = () => {
    return cart.reduce((count, cartItem) => count + cartItem.quantity, 0);
};