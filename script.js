// 
let bouton = document.querySelectorAll('.fa-cart-arrow-down')
bouton.forEach((btn)=> {
    btn.addEventListener('click',(e)=> {
        e.preventDefault()
        let produits = e.currentTarget.closest('.Produits')
        let nom = produits.querySelector('h5:not(.price)').innerText
        let descritpion = produits.querySelector('h6').innerText
        let prix = produits.querySelector('.price').innerText
        let img = produits.querySelector('img').src

        let item = {
            nom: nom,
            description: descritpion,
            prix: prix,
            img: img
        }

        localStorage.setItem('item', JSON.stringify(item))
        window.location.href = 'detailsProduit.html'
    })
})