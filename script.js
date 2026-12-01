
// =====================================
// NEXORA AI - JAVASCRIPT
// =====================================


// 1. Get HTML Elements

const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const billingUnits = document.querySelectorAll(".billing-unit");

const planButtons = document.querySelectorAll("[data-plan]");
const toast = document.getElementById("toast");


// 2. Billing Period Function

function setPeriod(period) {

    // Update all pricing cards
    prices.forEach(function(price) {

        const amount = price.querySelector(".amount");

        const newPrice = price.dataset[period];

        // Format price using Indian number system
        amount.textContent = Number(newPrice).toLocaleString("en-IN");

    });


    // Update billing labels
    billingUnits.forEach(function(unit) {

        unit.textContent =
            period === "monthly"
                ? "per month"
                : "per year";

    });


    // Update active button
    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );


    // Accessibility: Update aria-pressed
    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

}


// 3. Monthly Button Event

monthlyButton.addEventListener("click", function() {

    setPeriod("monthly");

});


// 4. Yearly Button Event

yearlyButton.addEventListener("click", function() {

    setPeriod("yearly");

});


// 5. Plan Selection Notification

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 3000);

}


planButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const selectedPlan = button.dataset.plan;

        const selectedPeriod =
            yearlyButton.getAttribute("aria-pressed") === "true"
                ? "Yearly"
                : "Monthly";

        showToast(
            selectedPlan + " plan selected - " +
            selectedPeriod + " billing. Demo selection only!"
        );

    });

});


// 6. Initialize Default Billing Period

setPeriod("monthly");


// 7. Console Message

console.log("NEXORA AI Pricing Page Loaded Successfully!");
