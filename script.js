const readMore = document.getElementById("but1");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (readMore) {
    let navigationTimer;

    readMore.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
            event.metaKey || event.shiftKey || event.altKey || reducedMotion.matches) {
            return;
        }

        event.preventDefault();

        if (document.body.classList.contains("fade-out")) {
            return;
        }

        document.body.classList.add("fade-out");
        navigationTimer = window.setTimeout(function () {
            window.location.assign(readMore.href);
        }, 500);
    });

    window.addEventListener("pageshow", function () {
        window.clearTimeout(navigationTimer);
        document.body.classList.remove("fade-out");
    });
}

const navToggle = document.querySelector(".nav-toggle");
const navigation = document.getElementById("site-nav");
const mobileLayout = window.matchMedia("(max-width: 768px)");

function setMenuOpen(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.firstElementChild.textContent = open ? "×" : "☰";
}

navToggle.hidden = false;

navToggle.addEventListener("click", function () {
    setMenuOpen(navToggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", function (event) {
    if (mobileLayout.matches && event.target.closest("a")) {
        navToggle.focus();
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        navToggle.focus();
        setMenuOpen(false);
    }
});

mobileLayout.addEventListener("change", function () {
    setMenuOpen(false);
});

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = new FormData(feedbackForm);

        try {
            const response = await fetch(
                "https://forminit.com/f/lteej12w63q", {
                    method: "POST",
                    body: formData
                }
            );

            if (response.ok) {
                alert("Thank you for your feedback!");
                feedbackForm.reset();
            } else {
                console.log(response.status);
    console.log(await response.text());
    alert("Something went wrong!");
            }
        } catch (error) {
            console.log(error);
            alert("Connection error!");
        }
    });
}

// Lab 10: jQuery — show and hide menu details.
if (typeof jQuery !== "undefined") {
    $("#menu-details").hide();
    $("#menu-toggle").text("Show menu details").attr("aria-expanded", "false").prop("hidden", false);

    $("#menu-toggle").on("click", function() {
        const open = $(this).attr("aria-expanded") === "true";

        $("#menu-details").stop(true, true).slideToggle(reducedMotion.matches ? 0 : 400);
        $(this).attr("aria-expanded", String(!open));
        $(this).text(open ? "Show menu details" : "Hide menu details");
    });
}
