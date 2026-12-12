const $cart = document.querySelector("#cart") as HTMLDialogElement;
export const $openCart = document.querySelector("#openCart") as HTMLButtonElement;
const $closeButtons = document.querySelectorAll<HTMLButtonElement>("[data-close-cart]");

export const setupCartDrawer = () => {
    $openCart.addEventListener("click", () => $cart.showModal());

    $closeButtons.forEach(($button) => {
        $button.addEventListener("click", () => $cart.close());
    });

    // Clic en el fondo oscuro: el clic le llega al <dialog> mismo, no a su contenido
    $cart.addEventListener("click", (event) => {
        if (event.target === $cart) $cart.close();
    });
};