addEventListener("DOMContentLoaded",() => {
    console.log("JS Loaded");
    const products = [
        {id :1 , name : "Product 1" , price : 29.99 },
        {id :2 , name : "Product 2" , price : 59.88 },
        {id :3 , name : "Product 3" , price : 18.99 }
        
    ]
    const cart = [];

    const prodlist = document.getElementById("product-list");
    const cartitems = document.getElementById("cart-items");
    const emptycartmsg = document.getElementById("empty-cart");
    const carttotalmsg = document.getElementById("cart-total");
    const totalpricedisp = document.getElementById("total-price");
    const checkoutbtn = document.getElementById("checkout-btn");

    products.forEach((product) => {
        const productdiv = document.createElement("div");
        productdiv.classList.add("product");
        productdiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id="${product.id}"> Add to cart </button>
        `;
        prodlist.appendChild(productdiv);
    });
    prodlist.addEventListener("click",(e) =>{
        if(e.target.tagName == 'BUTTON'){
            const productId = parseInt(e.target.getAttribute("data-id"));
            const product = products.find((p) => p.id === productId)
            addtocart(product);
        }
    })
    function addtocart(product){
        cart.push(product);
        rendercart();
    }
    function rendercart(){
        cartitems.innerHTML = "";
        let totalprice = 0;
        if(cart.length){
            emptycartmsg.classList.add("hidden");
            carttotalmsg.classList.remove("hidden")

            cart.forEach((item,index) => {
                totalprice+=item.price;
                const cartitem = document.createElement('div');
                cartitem.innerHTML = `
                <span>${item.name} - $${item.price.toFixed(2)}</span>`
                cartitems.appendChild(cartitem);
                
                totalpricedisp.textContent = `${totalprice.toFixed(2)}`;
            })

        }else {
            cartitems.innerHTML=`<p id="empty-cart">Your cart is empty.</p>
      </div>`;
            emptycartmsg.classList.remove("hidden");
            carttotalmsg.classList.add("hidden");

        }
    }

    checkoutbtn.addEventListener('click',() => {
        cart.length = 0;
        alert("Checkout Successful");
        rendercart();
    })
});