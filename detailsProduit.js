let product = JSON.parse(localStorage.getItem('item')) || {}


let Main = document.getElementById('Main')
let productName = document.getElementById('productName')
let productDescription = document.getElementById('productDescription')
let productPrice = document.getElementById('productPrice')
let productQty = document.getElementById('product_qty')
Main.src = product.img
productName.innerText = product.nom
productDescription.innerText = product.description
productPrice.innerText = product.prix
product_qty.value = product.qty || 1

let addcart = document.querySelector('.addcart')
addcart.addEventListener('click',()=>{
    let cart = JSON.parse(localStorage.getItem('cart')) || []

    let qty = parseInt(product_qty.value) || 1

    let ProduitExisant = cart.find(item => item.nom === product.nom)  

    if(ProduitExisant){
        ProduitExisant.qty += qty
    }

    else{
        cart.push({
            nom: product.nom,
            prix: product.prix,
            img: product.img,
            description: product.description,
            qty: qty})
    }
    localStorage.setItem('cart', JSON.stringify(cart))
    alert('Produit ajouté au panier')
    window.location.href = 'cart.html'

})