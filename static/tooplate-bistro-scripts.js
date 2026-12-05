"use strict";


/* =========================================================
   DOM
========================================================= */

const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const dropdownItem = document.querySelector(".list-menu");
const dropdownButton = document.querySelector(".menu-link");

const modal = document.getElementById("ingredientsModal");
const modalTitle = document.getElementById("modalTitle");
const ingredientsList = document.getElementById("ingredientsList");

const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");
const dateInput = document.getElementById("date");


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

function closeMobileMenu() {
    if (!navLinks || !menuToggle) {
        return;
    }

    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );
}


function openMobileMenu() {
    if (!navLinks || !menuToggle) {
        return;
    }

    navLinks.classList.add("active");
    menuToggle.classList.add("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );
}


if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.contains("active");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });

}


/* =========================================================
   DROPDOWN MENU
========================================================= */

if (dropdownButton && dropdownItem) {

    dropdownButton.addEventListener(
        "click",
        (event) => {

            event.preventDefault();
            event.stopPropagation();

            const isOpen =
                dropdownItem.classList.contains("active");

            dropdownItem.classList.toggle(
                "active"
            );

            dropdownButton.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        }
    );

}


document.addEventListener(
    "click",
    (event) => {

        if (
            dropdownItem &&
            !dropdownItem.contains(event.target)
        ) {

            dropdownItem.classList.remove("active");

            if (dropdownButton) {
                dropdownButton.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        }

    }
);


/* =========================================================
   NAVIGATION LINKS
========================================================= */

document
    .querySelectorAll('.nav-links a[href^="#"]')
    .forEach((link) => {

        link.addEventListener(
            "click",
            () => {

                closeMobileMenu();

                if (dropdownItem) {
                    dropdownItem.classList.remove(
                        "active"
                    );
                }

            }
        );

    });


/* =========================================================
   ACTIVE NAVIGATION ON SCROLL
========================================================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);


function updateActiveNavigation() {

    const scrollPosition =
        window.scrollY + 150;

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        const target =
            link.getAttribute("href");

        if (
            target === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


/* =========================================================
   HEADER SCROLL EFFECT
========================================================= */

function updateHeader() {

    if (!siteHeader) {
        return;
    }

    if (window.scrollY > 40) {
        siteHeader.classList.add("scrolled");
    } else {
        siteHeader.classList.remove("scrolled");
    }

}


window.addEventListener(
    "scroll",
    () => {

        updateHeader();
        updateActiveNavigation();

    },
    {
        passive: true
    }
);


/* =========================================================
   INGREDIENT DATA
========================================================= */

const ingredientsData = {

    joojeh: {

        title: "جوجه کباب",

        ingredients: [
            {
                name: "گوشت مرغ تازه",
                allergen: false
            },
            {
                name: "زعفران",
                allergen: false
            },
            {
                name: "کره",
                allergen: true
            },
            {
                name: "آبلیمو تازه",
                allergen: false
            },
            {
                name: "پیاز",
                allergen: false
            },
            {
                name: "نمک و فلفل",
                allergen: false
            }
        ]

    },


    koobideh: {

        title: "کوبیده مخصوص",

        ingredients: [
            {
                name: "گوشت تازه",
                allergen: false
            },
            {
                name: "پیاز",
                allergen: false
            },
            {
                name: "زعفران",
                allergen: false
            },
            {
                name: "نمک",
                allergen: false
            },
            {
                name: "فلفل سیاه",
                allergen: false
            }
        ]

    },


    akbar: {

        title: "اکبر جوجه",

        ingredients: [
            {
                name: "مرغ تازه",
                allergen: false
            },
            {
                name: "کره",
                allergen: true
            },
            {
                name: "زعفران",
                allergen: false
            },
            {
                name: "رب انار",
                allergen: false
            },
            {
                name: "برنج ایرانی",
                allergen: false
            }
        ]

    },


    "special-kebab": {

        title: "کباب ویژه فَرهمند",

        ingredients: [
            {
                name: "کباب کوبیده",
                allergen: false
            },
            {
                name: "کباب برگ",
                allergen: false
            },
            {
                name: "برنج ایرانی",
                allergen: false
            },
            {
                name: "زعفران",
                allergen: false
            },
            {
                name: "کره",
                allergen: true
            }
        ]

    },


    pasta: {

        title: "پاستای مخصوص",

        ingredients: [
            {
                name: "پاستای تازه",
                allergen: true
            },
            {
                name: "قارچ",
                allergen: false
            },
            {
                name: "خامه",
                allergen: true
            },
            {
                name: "پنیر پارمزان",
                allergen: true
            },
            {
                name: "ادویه مخصوص",
                allergen: false
            }
        ]

    },


    dessert: {

        title: "دسر شکلاتی",

        ingredients: [
            {
                name: "شکلات تلخ",
                allergen: false
            },
            {
                name: "تخم‌مرغ",
                allergen: true
            },
            {
                name: "کره",
                allergen: true
            },
            {
                name: "شکر",
                allergen: false
            },
            {
                name: "وانیل",
                allergen: false
            }
        ]

    }

};


/* =========================================================
   MODAL
========================================================= */

function openModal(dishId) {

    const dish =
        ingredientsData[dishId];

    if (!dish || !modal) {
        return;
    }

    modalTitle.textContent =
        dish.title;

    ingredientsList.innerHTML = "";


    dish.ingredients.forEach(
        (ingredient) => {

            const item =
                document.createElement("li");

            const name =
                document.createElement("span");

            name.textContent =
                ingredient.name;

            item.appendChild(name);


            if (ingredient.allergen) {

                const allergen =
                    document.createElement("span");

                allergen.className =
                    "allergen";

                allergen.textContent =
                    "حساسیت‌زا";

                item.appendChild(allergen);

            }


            ingredientsList.appendChild(item);

        }
    );


    modal.classList.add("active");

    modal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "modal-open"
    );

}


function closeModal() {

    if (!modal) {
        return;
    }

    modal.classList.remove("active");

    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


document
    .querySelectorAll(".ingredients-btn")
    .forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const dishId =
                    button.dataset.dish;

                openModal(dishId);

            }
        );

    });


document
    .querySelectorAll("[data-close-modal]")
    .forEach((element) => {

        element.addEventListener(
            "click",
            closeModal
        );

    });


document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("active")
        ) {

            closeModal();

        }

    }
);


/* =========================================================
   RESERVATION
========================================================= */

function setMinimumDate() {

    if (!dateInput) {
        return;
    }

    const today =
        new Date();

    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    dateInput.min =
        `${year}-${month}-${day}`;

}


function showFormMessage(
    message,
    type
) {

    if (!formMessage) {
        return;
    }

    formMessage.textContent =
        message;

    formMessage.className =
        `form-message ${type}`;

}


if (reservationForm) {

    reservationForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const formData =
                new FormData(
                    reservationForm
                );


            const name =
                formData.get("name");

            const phone =
                formData.get("phone");

            const date =
                formData.get("date");

            const time =
                formData.get("time");

            const guests =
                formData.get("guests");


            if (
                !name ||
                !phone ||
                !date ||
                !time ||
                !guests
            ) {

                showFormMessage(
                    "لطفاً تمام فیلدهای الزامی را تکمیل کنید.",
                    "error"
                );

                return;

            }


            showFormMessage(
                `درخواست رزرو برای ${name} ثبت شد. لطفاً برای تأیید نهایی با رستوران تماس بگیرید.`,
                "success"
            );


            reservationForm.reset();

            setMinimumDate();

        }
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setMinimumDate();
        updateHeader();
        updateActiveNavigation();

    }
);