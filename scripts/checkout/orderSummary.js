import { cart, removeFromCart,  updateQuantity, updateDeliveryOption } from '../../data/cart.js';
import { getProduct } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import { deliveryOptions, getDeliveryOption, calculateDeliveryDate } from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckoutHeader } from './checkoutHeader.js';


export function renderOrderSummary() {
  let cartSummaryHTML = '';

  //for each item in the cart, find the matching product in the products array and add it to the cart summary HTML
  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    //placeholder for the matching item selected from the products array
    const matchingProduct = getProduct(productId)

    console.log(matchingProduct);

    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHTML += `
      <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
      <div class="delivery-date">
        Delivery date: ${dateString}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image" src="${matchingProduct.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary" data-product-id="${matchingProduct.id}">
              Update
            </span>
            <input class="quantity-input" type="number" data-product-id="${matchingProduct.id}">
            <span  class="save-quantity-link link-primary" data-product-id="${matchingProduct.id}">
              Save
            </span>
            <span  class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
        </div>
      </div>
    </div>
        
    `;
  });


  function deliveryOptionsHTML(matchingProduct, cartItem) {

    let html = '';

    deliveryOptions.forEach((deliveryOption) => {
      const dateString = calculateDeliveryDate(deliveryOption);
   

      const priceString = deliveryOption.priceCents
        === 0
        ? 'FREE'
        : `$${formatCurrency(deliveryOption.priceCents)}`;


      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += `
        <div class="delivery-option js-delivery-option"
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${deliveryOption.id}">
          <input type="radio" 
          ${isChecked ? 'checked' : ''} 
          class="delivery-option-input" 
          name="delivery-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString}
            </div>
          </div>
        </div>
      `
    });

    return html;
  }


  document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;


  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);
        // console.log("this is the carrito", cart);

        renderCheckoutHeader(); 

        renderOrderSummary(); //re-render the order summary to reflect the updated delivery option

        renderPaymentSummary(); //re-render the payment summary to reflect the updated cart after an item is removed. 
      })

    })

  document.querySelectorAll('.update-quantity-link')
    .forEach((link) => {
      link.addEventListener("click", () => {
        const productId = link.dataset.productId;
        console.log("this is the product-Id", productId);

        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );

        container.classList.add('is-editing-quantity');
      })
    })

  function saveQuantity(productId) {
    const container = document.querySelector(
      `.js-cart-item-container-${productId}`
    );


    const newQuantity = Number(container.querySelector('.quantity-input').value);

    // Validate the new quantity: it should be an integer between 1 and 1000 and not a decimal number. If the new quantity is invalid, we simply return and do not update the cart.
    if (newQuantity < 1 || newQuantity > 1000 || !Number.isInteger(newQuantity)) {
      return;
    }

    // If the new value is valid, call updateQuantity() (from cart.js) to replace the product's quantity in the cart array and save it.
    // Then call renderCheckoutHeader() to recalculate the total and update the cart quantity in the header.
    updateQuantity(productId, newQuantity);
    renderCheckoutHeader();

    renderOrderSummary(); //re-render the order summary to reflect the updated delivery option

    renderPaymentSummary(); //re-render the payment summary to reflect the updated cart after an item is removed

  }

  //event listerner "click" on 'Save button'
  document.querySelectorAll('.save-quantity-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        saveQuantity(link.dataset.productId)
      });
    });

  document.querySelectorAll('.quantity-input')
    .forEach((input) => {
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          saveQuantity(input.dataset.productId)
        }
      })
    })

  document.querySelectorAll('.js-delivery-option')
    .forEach((element) => {
      element.addEventListener('click', () => {
        //this is a shortand property to take the productId and deliveryOptionId from the element.dataset object and assign them to variables with the same name.
        const { productId, deliveryOptionId } = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId)
        renderOrderSummary(); //re-render the order summary to reflect the updated delivery option
        renderPaymentSummary(); //re-render the payment summary to reflect the updated cart after an item is removed
      });
    });

};
