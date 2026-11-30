// C:\Users\coolr\Desktop\L1_230107R_KOH_ZI_JIE_Project\L1_230107R_KOH_ZI_JIE_Project\jsStyle\jsStyles.js

// ========================================
// GLOBAL VARIABLES
// ========================================

var currentImageIndex = 0;


// ========================================
// NAVBAR COMPONENT
// ========================================

fetch("components/navbar.html")
    .then(response => response.text())
    .then(data => {

        const navbar = document.getElementById("navbar");

        if (navbar) {
            navbar.innerHTML = data;
        }

    })
    .catch(error => console.error("Navbar error:", error));


// ========================================
// FOOTER COMPONENT
// ========================================

fetch("components/footer.html")
    .then(response => response.text())
    .then(data => {

        const footer = document.getElementById("footer");

        if (footer) {
            footer.innerHTML = data;
        }

        const emailForm = document.getElementById("email-form");

        if (emailForm) {

            emailForm.addEventListener("submit", function (event) {

                event.preventDefault();

                const userEmail = document.getElementById("user-email");

                if (!userEmail) {
                    return;
                }

                const mailtoURL =
                    "mailto:zj01business@gmail.com" +
                    "?subject=" + encodeURIComponent("Project Enquiry") +
                    "&body=" + encodeURIComponent(
                        "Hello,\n\n" +
                        "My email is: " + userEmail.value + "\n\n"
                    );

                window.location.href = mailtoURL;

            });

        }

    })
    .catch(error => console.error("Footer error:", error));


// ========================================
// WHATSAPP COMPONENT
// ========================================

fetch("components/whatsapp.html")
    .then(response => response.text())
    .then(data => {

        const whatsapp = document.getElementById("whatsapp");

        if (whatsapp) {
            whatsapp.innerHTML = data;
        }

    })
    .catch(error => console.error("WhatsApp error:", error));


// ========================================
// POPUP FUNCTIONS
// ========================================

function openPopup() {

    try {

        currentImageIndex = 0;

        loadNextImage();

        const popupContainer = document.getElementById("popup-container");
        const case2 = document.getElementById("CASE2");

        if (popupContainer) {
            popupContainer.style.display = "flex";
        }

        if (case2) {
            case2.classList.add("popup-opened");
        }

    } catch (error) {

        console.error("Error in openPopup function:", error);

    }

}


function closePopup() {

    try {

        const popupContainer = document.getElementById("popup-container");
        const case2 = document.getElementById("CASE2");

        if (popupContainer) {
            popupContainer.style.display = "none";
        }

        if (case2) {
            case2.classList.remove("popup-opened");
        }

    } catch (error) {

        console.error("Error in closePopup function:", error);

    }

}


function loadNextImage(event) {

    try {

        const imageSrc = getImageSourceByIndex(currentImageIndex);
        const popupImage = document.getElementById("popup-image");

        if (imageSrc && popupImage) {

            console.log("Loading next image:", imageSrc);

            popupImage.src = imageSrc;

            currentImageIndex++;

        }

        if (event) {
            event.stopPropagation();
        }

    } catch (error) {

        console.error("Error in loadNextImage function:", error);

    }

}


function getImageSourceByIndex(index) {

    const imageSources = [

        "Assets/HIDDEN_FEATURE_PAGE(MOODBOARD).png",
        "Assets/HIDDEN_FEATURE_PAGE(HOME).png",
        "Assets/HIDDEN_FEATURE_PAGE(MENU).png",
        "Assets/HIDDEN_FEATURE_PAGE(STORES).png",
        "Assets/HIDDEN_FEATURE_PAGE(CONTACT).png"

    ];

    if (index >= 0 && index < imageSources.length) {
        return imageSources[index];
    }

    return null;

}


// ========================================
// POPUP EVENT LISTENER
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const popupContainer = document.getElementById("popup-container");

    if (popupContainer) {

        popupContainer.addEventListener("click", function (event) {
            event.stopPropagation();
        });

    }

});


// ========================================
// NAVIGATION
// ========================================

function goToHomePage() {
    window.location.href = "index.html";
}


// ========================================
// VIDEO FUNCTIONS
// ========================================

function playVideo() {

    const video = document.getElementById("myVideo");
    const case5 = document.getElementById("CASE5");

    if (!video || !case5) {
        return;
    }

    if (video.paused) {

        video.style.display = "block";
        video.currentTime = 200;

        video.play().catch(error => {
            console.error("Video playback error:", error);
        });

        case5.classList.add("video-playing");

        setContinueText("");

    } else {

        video.pause();

        case5.classList.remove("video-playing");

        setHoverWords("Continue?");

        setContinueText("");

    }

}


function setHoverWords(words) {

    const hoverWords = document.querySelector("#CASE5 .popup-words");

    if (hoverWords) {
        hoverWords.textContent = words;
    }

}


function setContinueText(text) {

    const continueText = document.querySelector("#CASE5 .continue-text");

    if (continueText) {

        continueText.textContent = text;

        console.log("Setting continue text:", text);

    }

}


// ========================================
// VIDEO EVENT LISTENERS
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const video = document.getElementById("myVideo");

    if (!video) {
        return;
    }

    video.addEventListener("click", function () {

        const case5 = document.getElementById("CASE5");

        setHoverWords("Different pop-up words go here when video is paused.");

        if (!video.paused) {

            video.pause();

            if (case5) {
                case5.classList.remove("video-playing");
            }

            setContinueText("Continue?");

        }

    });


    video.addEventListener("ended", function () {

        const case5 = document.getElementById("CASE5");

        setHoverWords("Different pop-up words go here when video has ended.");

        if (case5) {
            case5.classList.remove("video-playing");
        }

        setContinueText("");

    });

});


// ========================================
// FORM 1 FUNCTIONS
// ========================================

function showTextarea() {

    const container = document.getElementById("portfolioSuggestionsContainer");

    if (container) {
        container.style.display = "block";
    }

}


function hideTextarea() {

    const container = document.getElementById("portfolioSuggestionsContainer");

    if (container) {
        container.style.display = "none";
    }

}


function toggleContactPreference() {

    const container = document.getElementById("contactPreferenceContainer");
    const yesRadio = document.getElementById("contactBackYes");
    const selectField = document.getElementById("contactPreference");

    if (!container || !yesRadio || !selectField) {
        return;
    }

    container.style.display = yesRadio.checked ? "block" : "none";

    selectField.required = yesRadio.checked;

}


function toggleAdditionalFields() {

    const relationshipDropdown = document.getElementById("relationship");

    const dobField = document.getElementById("dobField");
    const interestColorField = document.getElementById("interestColorField");
    const raceField = document.getElementById("raceField");

    const addressFieldLabel = document.querySelector('label[for="address"]');
    const addressField = document.getElementById("address");

    const companyFieldLabel = document.querySelector('label[for="Company"]');
    const companyField = document.getElementById("Company");

    if (
        !relationshipDropdown ||
        !dobField ||
        !interestColorField ||
        !raceField ||
        !addressFieldLabel ||
        !addressField ||
        !companyFieldLabel ||
        !companyField
    ) {
        return;
    }

    if (
        relationshipDropdown.value === "lecturer" ||
        relationshipDropdown.value === "employer"
    ) {

        dobField.style.display = "none";
        interestColorField.style.display = "none";
        raceField.style.display = "none";

        addressFieldLabel.style.display = "none";
        addressField.style.display = "none";

        companyFieldLabel.style.display = "block";
        companyField.style.display = "block";

    } else if (
        relationshipDropdown.value === "friends" ||
        relationshipDropdown.value === "public"
    ) {

        dobField.style.display = "block";
        interestColorField.style.display = "block";
        raceField.style.display = "block";

        addressFieldLabel.style.display = "block";
        addressField.style.display = "block";

        companyFieldLabel.style.display = "none";
        companyField.style.display = "none";

    } else {

        dobField.style.display = "block";
        interestColorField.style.display = "block";
        raceField.style.display = "block";

        addressFieldLabel.style.display = "block";
        addressField.style.display = "block";

        companyFieldLabel.style.display = "block";
        companyField.style.display = "block";

    }

}
