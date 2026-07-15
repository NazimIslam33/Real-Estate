
// ==========================================
// DreamHome Real Estate
// script.js
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // Current Date
    // ==========================================

    const currentDate = document.getElementById("currentDate");

    if (currentDate) {

        const today = new Date();

        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        };

        currentDate.textContent =
            today.toLocaleDateString("en-US", options);

    }


    // ==========================================
    // Inquiry Form
    // ==========================================

    const inquiryForm = document.getElementById("inquiryForm");

    if (inquiryForm) {

        inquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("emailAddress").value.trim();
            const phone = document.getElementById("phoneNumber").value.trim();
            const message = document.getElementById("message").value.trim();

            if (
                fullName === "" ||
                email === "" ||
                phone === "" ||
                message === ""
            ) {

                alert("Please fill in all fields.");
                return;

            }

            alert("✅ Thank you! Your inquiry has been submitted successfully.");

            inquiryForm.reset();

        });

    }


    // ==========================================
    // Property Search
    // ==========================================

    const propertySearchForm = document.getElementById("propertySearchForm");

    if (propertySearchForm) {

        propertySearchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const location = document.getElementById("searchLocation").value;
            const type = document.getElementById("propertyType").value;
            const budget = document.getElementById("propertyBudget").value;

            alert(
                `Searching Property...\n\nLocation: ${location || "Any"}\nType: ${type}\nBudget: ${budget}`
            );

        });

    }


    // ==========================================
    // Favorite Buttons
    // ==========================================

    const favoriteButtons = document.querySelectorAll("[id^='favBtn']");

    favoriteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const icon = this.querySelector("i");

            if (icon.classList.contains("fa-regular")) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

                icon.style.color = "red";

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

                icon.style.color = "";

            }

        });

    });


    // ==========================================
    // Counter Animation
    // ==========================================

    function animateCounter(id, target, speed) {

        const counter = document.getElementById(id);

        if (!counter) return;

        let count = 0;

        const updateCounter = setInterval(function () {

            count++;

            counter.textContent = count;

            if (count >= target) {

                clearInterval(updateCounter);

            }

        }, speed);

    }

    animateCounter("propertyCounter", 500, 5);
    animateCounter("agentCounter", 75, 25);
    animateCounter("customerCounter", 1200, 2);
    animateCounter("awardCounter", 25, 50);


    // ==========================================
    // Active Navigation Link
    // ==========================================

    const currentPage =
        window.location.pathname.split("/").pop();

    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

});

