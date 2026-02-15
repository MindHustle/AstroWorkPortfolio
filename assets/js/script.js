document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".filter-buttons button");
    const items = document.querySelectorAll(".gallery-item");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            const filter = this.getAttribute("data-filter");

            buttons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            items.forEach(item => {

                if (item.classList.contains(filter)) {
                    item.style.display = "block";
                    item.style.opacity = "0";
                    setTimeout(() => {
                        item.style.opacity = "1";
                    }, 50);
                } else {
                    item.style.display = "none";
                }

            });

        });

    });

});
