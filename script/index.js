console.log('project connected')
function getElement(id){
    const element = document.getElementById(id);
    return element;
}
// Traverse Technique
const cartBtns = document.getElementsByClassName('card-btn');
console.log(cartBtns);
for(let cartButton of cartBtns){
    cartButton.addEventListener('click', function(){
        const productImg = cartButton.parentNode.parentNode.parentNode.children[0].children[0].src
     
        const productTitle = cartButton.parentNode.parentNode.children[0].innerText
       
        const productPrice = cartButton.parentNode.parentNode.children[2].children[0].innerText
        console.log(productPrice);

        const totalPrice = getElement('total-price').innerText;
        
        const currentTotal = Number(productPrice) + Number(totalPrice);
        getElement('total-price').innerText = currentTotal;

        const cartContainer = document.getElementById('cart-container')

        const newCart = document.createElement('div');
        newCart.innerHTML = `
                 <div class="bg-gray-200 rounded-xl flex justify-between p-4 mb-3 mt-2">
                        <img src="${productImg}" alt="" class="w-10">
                        <div>
                           <h2 class="font-bold">${productTitle}</h2>
                            <h2>${productPrice}</h2>
                        </div>
                     </div>
        `
        cartContainer.append(newCart);
        
        
         const quantity = getElement('total-quantity').innerText;
          console.log(quantity);

          const currentQuantity = Number(quantity) + 1;

          getElement('total-quantity').innerText = currentQuantity;

    })
}

document.getElementById('btn-clear').addEventListener('click', function(){
    const cartContainer = document.getElementById('cart-container');
    cartContainer.innerHTML = "";
    getElement('total-quantity').innerText = 0;
    getElement('total-price').innerText = 0;
    
})