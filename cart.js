let cart = JSON.parse(localStorage.getItem('cart')) || []

let totalquantity = cart.reduce((sum,item) => {
    return sum + item.qty
},0)

document.getElementById('cartcount').innerText = totalquantity

function kane() {  
    alert('Produit supprimé du panier')
}
function AffichagePannier() {
    let cartBody = document.getElementById('cartBody')

cartBody.innerHTML =  cart.map((item,index) => {
    return `
    <tr>
    <td><i class="fas fa-times-circle"" onclick="supprimer(${index})"></i></td>
    <td><img src="${item.img}" width="50" alt=""></td>
    <td>${item.nom}</td>
    <td>${item.prix}</td>
    <td><input type="number"
    value="${item.qty}"
     onchange="misaj(${index},this.value)" </td>
    <td>${parseInt(item.prix) * item.qty}</td>
    </tr>
    `
}
).join("")
calculTotal()
}


AffichagePannier()

function calculTotal() {
    let totalPannier = cart.reduce((sum,item) => {
        return sum + parseInt(item.prix) * Number(item.qty)
    },0)
    // la partie sous total du pannier
    document.getElementById("soustotal").innerText = totalPannier

    // la partir livraison
    let livraison = totalPannier >= 100 ? 0 : 10
    document.getElementById("livraison").innerText = livraison

    // la partie total du pannier
    let total = totalPannier + livraison
    document.getElementById("totalPrix").innerText = total
}

function misaj(index,qty){
    cart[index].qty = parseInt(qty)
    localStorage.setItem('cart', JSON.stringify(cart))
    AffichagePannier()
}

function supprimer(index) 
{
    cart.splice(index,1)
    localStorage.setItem('cart', JSON.stringify(cart))
    AffichagePannier()
}


function commander(){
    let nom = document.getElementById('nom').value
    let prenom = document.getElementById('prenom').value
    let adresse = document.getElementById('adresse').value
    console.log(nom,prenom,adresse);
    
    if(nom === '' || prenom === '' || adresse === '') {
        alert('Veuillez remplir tous les champs')
        return
    }

    if(cart.length === 0) {
        alert('Votre panier est vide')
        return
    }

    let message = `Bonjour, je souhaite commander les produits suivants :\n`
    message += `* Nouvelle Commande - Killua Business    *\n`
    message += `Nom : ${nom}\n`
    message += `Prénom : ${prenom}\n`
    message += `Adresse : ${adresse}\n`
    message += `\nProduits :\n`

    

  

    cart.forEach((item) => {
        const sousTotal = parseInt(item.prix) * item.qty
        message += `- ${item.nom} : ${item.prix} x ${item.qty} = ${sousTotal}\n`
        message += `\nTotal : ${document.getElementById("totalPrix").innerText} FCFA\n`
        // Numéro de téléphone WhatsApp
        const numerowhatsapp = '221771399315'
        const url = `https://wa.me/${numerowhatsapp}?text=${encodeURIComponent(message)}`
        window.open(url, '_blank')

    })


    
}