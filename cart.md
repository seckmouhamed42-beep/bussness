<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Killua Business</title>
    <link rel="stylesheet" href="index.css">
    <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=star" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"
        integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
</head>

<body>
    <header>
        <nav>
            <div class="logo">
                <img src="logo lord killua.png" alt="logo du site" width="190px" height="120px">
                <!-- <h4>Killua Business</h4> -->
            </div>
            <ul class="nav-links">
                <li><a href="index.html">Accueil</a></li>
                <li><a href="produit.html">Produits</a></li>
                <li><a href="Aprops.html">À propos</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="cart.html"><i class="fa-solid fa-cart-arrow-down"></i></a></li>
            <span id="cartcount">0</span>
            </ul>
            </div>

        </nav>
    </header>
        <section id="table" class="table">
            <table width="100%" style="text-align: center;">
                <thead>
                    <tr>
                        <th>Remove</th>
                        <th>Image</th>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody id="cartBody">
                </tbody>
            </table>
        </section>

        <section class="resume">
              <section class="coupon ">
            <div id="titre">
                <h1>Appliquer le coupon</h1>
            <div class="contenue">
                <input type="text" placeholder="Entrer Votre coupon">
                <button>Appliquer</button>
            </div>
            </div>


        </section>

        <section class="totalPannier">
            <h1>Total Pannier</h1>
            <table>
                <tbody>
                    <tr>
                        <td>Sous-total du panier</td>
                        <td id="soustotal"></td>
                    </tr>
                    <tr>
                        <td>Livraison</td>
                        <td id="livraison">gratuit</td>
                    </tr><tr>
                        <td>Total</td>
                        <td><strong id="totalPrix"></strong></td>
                    </tr>
                </tbody>
            </table>
          <div class="commander-form">
            <input type="text" class="input"  id="nom" placeholder="Entrer votre nom">
            <input type="text" class="input" id="prenom" placeholder="Entrer votre prénom">
            <input type="text" class="input" id="adresse" placeholder="Entrer votre adresse">
            <button id="commander" class="btn-whatsapp" onclick="commander()">
                <i class="fa-brands fa-whatsapp"></i>
                    Commander
            </button>
          </div>

        </section>
        </section>
    <section class="footer">
        <footer>
            <div class="footer-content">
                <p>&copy; 2024 Killua Business. Tous droits réservés.</p>
                <ul class="socials">
                    <li><a href="#"><img src="facebook-icon.png" alt="Facebook" width="24" height="24"></a></li>
                    <li><a href="#"><img src="twitter-icon.png" alt="Twitter" width="24" height="24"></a></li>
                    <li><a href="#"><img src="instagram-icon.png" alt="Instagram" width="24" height="24"></a></li>
                </ul>
            </div>
        </footer>
    </section>
    <script src="cart.js"></script>

</body>

</html>
