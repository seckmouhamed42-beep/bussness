@import url("https://fonts.googleapis.com/css2?family=League+Spartan:wght@100..900&display=swap");

- {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "League Spartan", sans-serif;
  }

header {
width: 100%;
background-color: #0f4e4e;
text-align: center;
color: white;
box-shadow: 5px 7px 10px #68858d;
display: flex;
align-items: center;
position: fixed;
z-index: 1000;
margin-bottom: 30rem;
}

.logo {
margin-right: 1000px;
font-size: 24px;
font-weight: bold;
}
.nav-links {
list-style: none;
display: flex;
justify-content: center;
gap: 30px;
margin-top: -40px;

}
.nav-links li a {
color: white;
text-decoration: none;
font-weight: bold;
margin-right: 30px;

    padding: 8px 16px;
    border: solid 1px rgb(7, 117, 145);
    border-radius: 14px;
    background: transparent;
    margin-right: 30px;

}
.nav-links li a:hover {
background-color: #6d0568;
color: rgb(121, 99, 99);
transition: 0.3s;
}
ul{
margin-left: 260px;
}

.login-signup {
display: flex;
justify-content: right;
gap: 30px;
margin-top: -40px;
/_ background-color: #ffffff; _/
color: #053e4d;
padding: 8px 16px;
border-radius: 4px;
text-decoration: none;
font-weight: bold;
}

body {
background-color: #f8f8f8;
}

.hero {
display: flex;
align-items: center;
justify-content: space-between;
padding: 80px;
background-color: #ffffff;
}

.hero-text {
width: 50%;  
}

.small-title {
color: #4aa3a3;
font-weight: bold;
margin-bottom: 15px;
}

.hero-text h1 {
font-size: 48px;
margin-bottom: 20px;
color: #222;
}

.description {
color: #555;
line-height: 1.6;
margin-bottom: 30px;
}

.btn {
display: inline-block;
background-color: #4aa3a3;
color: white;
padding: 12px 25px;
text-decoration: none;
border-radius: 6px;
font-weight: bold;
}

.btn:hover {
background-color: #3b8d8d;
}

.hero-image {
width: 40%;
}

.hero-image img {
width: 100%;
border-radius: 20px;
}
.services {
background-color: bisque;
display: flex;
justify-content: space-around;
padding: 50px;
background-color: #fdfeff;
box-shadow: 5px 7px 10px #68858d;
margin-top: 30px;
margin-left: 10px;
}
.services .un img {
margin-right: 20px;

    border-radius: 20px;

}
.services .un {background-color: bisque;
background-color: rgb(220, 238, 248);
margin: 10px;
color: #222;
border: solid 3px #585252;
padding: 40px;
border-radius: 10px;
/_ margin-bottom: 10px; _/
box-shadow: 10px 10px 15px #746464;
margin-right: 10px;

}
.services .un :hover {
transform: scale(1.05);
color: #0b4b70;
transition: 0.3s;
}
.services .deux {
background-color: rgb(220, 238, 248);
margin: 10px;
color: #222;
border: solid 3px #585252;
padding: 40px;
border-radius: 10px;
margin-bottom: 10px;
box-shadow: 10px 10px 15px #746464;
}
.services .deux :hover {
transform: scale(1.05);
transition: 0.3s;
}
.services .deux h1 {
text-align: center;
margin-top: 60px;
}
.services .deux img {
margin: 10px;
border: solid 3px #585252;
border-radius: 10px;
}
.services .deux img :hover {
transform-box: content-box;
transition-timing-function: cubic-bezier(0.075, 0.82, 0.165, 1);
background-color: #053e4d;
transition: 0.3s;
}
.boutique {
display: flex;
justify-content: center;
gap: 20px;
padding: 50px;
box-shadow: 5px 7px 10px #68858d;
margin-top: 30px;
margin-left: 10px;
}
.boutique .Produits {
width: 250px;
height: 350px;
/_ background-color: rgb(220, 238, 248); _/
margin: 10px;
color: #222;
border: solid 3px #585252;
padding: 40px;
border-radius: 10px;
margin-bottom: 10px;
box-shadow: 10px 10px 15px #746464;
text-align: center;

}
.boutique .Produits:hover {
transform: scale(1.05);
transition: 0.3s;
}
.boutique .Produits .price {
color: #4aa3a3;
margin: 15px 0;
font-size: 20px;
font-weight: bold;
}
.boutique .Produits button {
background-color: #4aa3a3;
color: white;
padding: 10px 20px;
border: none;
border-radius: 6px;
cursor: pointer;
font-weight: bold;
}
.boutique .Produits button:hover {
background-color: #7e085a;
transition: 0.3s;
}

.boutique .Produits a {
background-color: #ccc;
margin-left: 90%;
padding: 13px;
border-radius: 15px;
text-decoration: none;
}

.boutique .Produits a i{
color: #0f4e4e;
}

.boutique ul{
list-style: none;
margin-left: -25px;
display: flex;
flex-direction: column;
align-items: center;

}
/_ .form{
width: 225px;
padding: 15px;
} _/
.star:not(:checked)>input{
display: none;

}
.star:not(:checked)>label{
float: right;
width: 1em;
overflow: hidden;
white-space: nowrap;
cursor: pointer;
font-size: 200%;
color: #ccc;
}
.accessoires {
margin-top: 50px;
}
.boutique2 {
display: flex;
justify-content: center;
gap: 20px;
padding: 30px;
box-shadow: 5px 7px 10px #68858d;
margin-top: 30px;
margin-left: 10px;
}
.boutique2 .Produits {
width: 250px;
height: 350px;
/_ background-color: rgb(220, 238, 248); _/
margin: 0px 10px;
color: #222;
border: solid 3px #585252;
padding: 40px;
border-radius: 10px;
margin-bottom: 10px;
box-shadow: 10px 10px 15px #746464;
text-align: center;
}
.boutique2 .Produits:hover {
transform: scale(1.05);
transition: 0.3s;
}
.boutique2 .Produits .price {
color: #4aa3a3;
margin: 15px 0;
font-size: 20px;
font-weight: bold;
}
.star:not(:checked)>label{
float: right;
width: 1em;
overflow: hidden;
white-space: nowrap;
cursor: pointer;
font-size: 200%;
color: #ccc;
}
.boutique2 .Produits button {
background-color: #4aa3a3;
color: white;
padding: 10px 20px;
border: none;
border-radius: 6px;
cursor: pointer;
font-weight: bold;
}
.boutique2 .Produits button:hover {
background-color: #bb25bb;
transition: 0.3s;
}
.boutique2 ul{
list-style: none;
margin-left: -24px;
display: flex;
flex-direction: column;
align-items: center;

}
.star:not(:checked)>input{
display: none;

}
.temoignages {
background-color: #ffffff;
padding: 50px;
box-shadow: 5px 7px 10px #68858d;
margin-top: 30px;
margin-left: 10px;
}
.temoignages h2 {
text-align: center;
margin-bottom: 40px;
}
.temoignages h1 {display: flex;

    text-align: center;
    margin-bottom: 40px;

}
.temoignages .temoignage {
background-color: #f0f0f0;
padding: 20px;
border-radius: 10px;
margin-bottom: 20px;
box-shadow: 5px 7px 10px #b3b3b3;
}
.temoin nav {
display: flex;
justify-content: center;
align-items: center;
margin-bottom: 15px;
}
.temoin nav img {
width: 60px;
height: 60px;
border-radius: 50%;
margin-right: 15px;
}

/_ .temoin {
width: 290px;
height: 450px;
/_ background-color: rgb(220, 238, 248); _/
/_ margin: 0px 10px;
color: #222;
border: solid 3px #585252;
padding: 40px;
border-radius: 10px;
margin-bottom: 10px;
box-shadow: 10px 10px 15px #746464;
text-align: center;  
}
.temoin{
display: flex;
align-items: center;
;

}
.temoin p {
text-align: center;
font-style: italic;
color: #555;

}
.temoin:hover {
transform: scale(1.05);
transition: 0.3s;
}
.temoin h3 {
margin-bottom: 5px;
} \*/
.hero1{
display: block;

    /* align-items: center;
    justify-content: center; */
    padding: 80px;
    background-color: #ffffff;
    border: solid 3px #585252;

}
.hero1{
background-image: url(WhatsApp\ Image\ 2025-12-19\ at\ 01.56.38.jpeg);
background-size: cover;
background-position: center;
display: flex;
align-items: center;
justify-content: space-between;
padding: 80px;
background-color: #ffffff;
}
.hero1-text {
width: 50px;
height: 60px;
}
.uno{
border: solid 3px #585252;
}
.small-title {
color: #4aa3a3;
font-weight: bold;
margin-bottom: 15px;
}
.hero1-text h1 {
font-size: 20px;
margin-bottom: 20px;
color: #3b0c0c;
}
.description {
color: #555;
line-height: 1.6;
margin-bottom: 30px;
}
/_ .btn {
display: inline-block;
background-color: #4aa3a3;
color: white;
padding: 12px 25px;
text-decoration: none;
border-radius: 6px;
font-weight: bold;
} _/
.btn:hover {
background-color: #3b8d8d;
}
.hero1-image {
width: 40%;
}
.hero1-image img {
width: 100px;
height: 100px;
float: right;
border: solid 3px #585252;
border-radius: 60px;
}
.hero1 p{
width: 200px;
margin-top: 5px;
align-items: center;
font-size: 10px;
font-weight: bold;
color: #a06f6f;
}
.gros-img {
display: flex;
justify-content: center;
gap: 20px;
padding: 50px;
box-shadow: 5px 7px 10px #68858d;
margin-top: 30px;
margin-left: 10px;
}
.gos-img img {
margin-right: 20px;
float: right;

}

.gros-img p{
width: 400px;
height: 100px;
align-items: center;
font-size: 15px;
color: #d41111;
}

.footer{
background-image: url(background/Advanced\ Gold\ Foil\ Horizontal\ Line\ Advertising\ Comparison\ Background\,\ Advertising\ Background\,\ Advanced\,\ Gold\ Background\ Image\ And\ Wallpaper\ for\ Free\ Download.jpg);
color: white;
text-align: center;
padding: 20px 0;
margin-top: 350px;
box-shadow: 5px 7px 10px #68858d;
}

/_ Partie Détails la partie à continuer _/
.details{
display: flex;
padding-top: 150px;
justify-content: center;
width: 100%;
gap: 25px;
}
.details .MainImage{
width: 50%;
background: #3b8d8d;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;

}
.details .detailspro{
width: 50%;
display: flex;
flex-direction: column;
align-items: start;
gap: 25px;
}
.details .detailspro span{
font-size: 1rem;
}
.details .detailspro h3{
font-size: 2rem;
}
.details .detailspro div select{
padding: 10px;
border-radius: 3px;
}
.details .detailspro div input{
border-radius: 3px;
width: 50px;
height: 50px;
}

.details .detailspro div button{
border-radius: 3px;
/_ width: 50px; _/
/_ height: 50px; _/
padding: 15px;
background-color: #4aa3a3;
color: white;
}

.details .detailspro h1{
font-size: 3rem;
}
.details .MainImage .Main{
width: 200px;
margin: auto;
}

.details .MainImage .small img{
width: 100px;
height: 100px;
/_ border: solid 2px rgb(203, 140, 140); _/
box-shadow: 20px 20px 30px(rgb(214, 206, 206)) ;
background: #dfe4e4;
}

/_ Table _/
section.table{
padding-top: 25vh;
border-collapse: collapse;
border: solid 2px;

}
section.table thead {
border-top: 2px solid;
}

section.table td input{
width: 60px;
padding: 10px;
}

section.resume {
display: flex;
justify-content: space-around;
align-items: center;
padding: 60px;
}

section.coupon{
margin: 0;
}

section.coupon div#titre h1{
margin-bottom: 15px;
}

section.coupon .contenue input{
padding: 10px;
}
section.coupon .contenue button{
padding: 12px;
background-color: #088178;
border-radius: 3px;
border: none;
color: white;
font-size: 1rem;
}

/_ la partie total _/
section.resume section.total{
min-width: 500px;
padding: 50px;
display: flex;
flex-direction: column;
gap: 15px;
border: 1px solid black ;
}
section.total table{
border-collapse: collapse;
border-collapse: separate;
}
section.total tbody tr td{
border: 1px solid #e1e1e1;
width: 50%;
text-align: center;
padding: 10px;
}
section.total div button{
padding: 10px;
background-color: #088178;
padding: 12px 25px;
color: white;
border-radius: 3px;
font-size: 1rem;
}
section.livraison{
margin-top: 10px;
padding: 30vh;
text-align: center;
background-image: url(img/it.jpg);
background-position: center;
background-size: cover;
color: white;
font-weight: 800;
}

section.formulaire{
margin: auto;
}
section.formulaire h1{
text-align: center;
}
section form{
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
gap: 10px;
box-shadow: 12px 12px 10px #053e4d;
border-radius: 35px;
max-width: 500px;
height: 100%;
margin: auto;
padding: 10px;
margin-top: 5px;

}
section form input {
padding: 12px 25px;
border-radius: 5px;
}
section form input[type='submit'] {
background-color: #0b4b70;
padding: 12px 25px;
border-radius: 5px;
width: 100%;
}
.fa-times-circle{
color: red;
}
@media screen and (max-width: 844px) {
.hero {
width: 40%;
height: 10%;

    }
    .hero-image {
        display: none;
    }
    }
