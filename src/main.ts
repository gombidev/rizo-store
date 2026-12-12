import { getProducts } from "./product/getProducts";
import { renderProductList } from "./product/productList";
import { renderProductsQuantity } from "./product/productsQuantity";
import { hideProductsLoader, showProductsError } from "./product/productsLoader";
import { setupCartDrawer } from "./cart/cartDrawer";
import "./style.css";
import { renderCartList } from "./cart/cartList";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const init = async () => {
    try {
        const [products] = await Promise.all([getProducts(), wait(1000)]);

        hideProductsLoader();
        renderProductList(products);
        renderProductsQuantity(products.length);
    } catch {
        showProductsError();
    }
};

init();
setupCartDrawer();
renderCartList();