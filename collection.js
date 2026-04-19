var productContainer = document.getElementById("products")
var search = document.getElementById("search")
var products = productContainer.querySelectorAll("div")

search.addEventListener("keyup", function(event) {

    var enteredValue = event.target.value.toUpperCase()

    for (let count = 0; count < products.length; count++) {

        var productname = products[count].querySelector("p").textContent

        if (productname.toUpperCase().indexOf(enteredValue) < 0) {
            products[count].style.display = "none"
        } else {
            products[count].style.display = "block"
        }
    }

})