
// Check whether the menu search box is on this page.
var searchBox = document.getElementById("menuSearch");

if (searchBox) {
    var menuCards = document.querySelectorAll(".menu-card");
    var filterButtons = document.querySelectorAll(".filter-button");
    var resultCount = document.getElementById("resultCount");
    var noResults = document.getElementById("noResults");
    var currentCategory = "all";

    function showMenuItems() {
        var searchText = searchBox.value.toLowerCase();
        var visibleItems = 0;

        for (var i = 0; i < menuCards.length; i++) {
            var foodName = menuCards[i].textContent.toLowerCase();
            var foodCategory = menuCards[i].getAttribute("data-category");

            var matchesSearch = foodName.includes(searchText);
            var matchesCategory = currentCategory === "all" || foodCategory === currentCategory;

            if (matchesSearch && matchesCategory) {
                menuCards[i].hidden = false;
                visibleItems++;
            } else {
                menuCards[i].hidden = true;
            }
        }

        resultCount.textContent = "Showing " + visibleItems + " menu item(s)";
        noResults.hidden = visibleItems !== 0;
    }


    searchBox.addEventListener("input", showMenuItems);

   
    for (var j = 0; j < filterButtons.length; j++) {
        filterButtons[j].addEventListener("click", function() {
            currentCategory = this.getAttribute("data-category");

            for (var k = 0; k < filterButtons.length; k++) {
                filterButtons[k].classList.remove("selected");
            }

            this.classList.add("selected");
            showMenuItems();
        });
    }
}

// CONTACT FORM

var contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
      
        event.preventDefault();

        var visitorName = document.getElementById("name").value;
        var orderType = document.getElementById("orderType").value;

      
        document.getElementById("formMessage").textContent =
            "Thank you, " + visitorName + "! Your " + orderType.toLowerCase() + " message is ready.";


        contactForm.reset();
    });
}
