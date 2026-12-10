export let cart = JSON.parse(localStorage.getItem('cart'));

if (!cart) {
  cart =
    [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    },
    {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
      
    }]

  console.log(cart[0].deliveryOptionId, "aqui el 1")
}



function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));

}

export function addToCart(productId, valueSelection) {
  let matchingItem;

  matchingItem = cart.find((cartItem) => {
    if (productId === cartItem.productId) {
      return true;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += valueSelection;
  } else {
    cart.push({
      productId,
      quantity: valueSelection,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();

}

// Update cart quantity cart elements 
export function calculateQuantityCarts() {
  let cartQuantity = 0;

  cartQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  console.log(cartQuantity);
  return cartQuantity;
}



// to know how to deleted one of the product, we can create a new array, loop through each item, add the product except the one we want to delete, and then assign the new array to the cart.
export function removeFromCart(productId) {

  const newCart = cart.filter((cartItem) => {
    return cartItem.productId !== productId;
  });

  cart = newCart;

  saveToStorage();

}


export function updateQuantity(productId, newQuantity) {
  let matchingItem;

  matchingItem = cart.find((cartItem) => {
    return cartItem.productId === productId;
  })

  if (!matchingItem) {
    return;
  }

  matchingItem.quantity = newQuantity;
  
  saveToStorage();
}


//  ---------- updating display delivery day on checkout page ----------
export function updateDeliveryOption(productId, deliveryOptionId){
  let matchingItem;

  matchingItem = cart.find((cartItem) => {
    return cartItem.productId === productId;
  });

  //if we dint fin the product just exit the function
  if (!matchingItem) {
    return;
  }

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}