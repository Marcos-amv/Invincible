
document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.getElementById("sidebar");
    const toggleButton = document.getElementById("sidebar_toggle");
    const toggleIcon = toggleButton.querySelector("i");

    if (!sidebar || !toggleButton || !toggleIcon) {
        return;
    }

    toggleButton.addEventListener("click", function () {
        const isCollapsed = sidebar.classList.toggle("collapsed");

        toggleButton.setAttribute(
            "aria-expanded",
            String(!isCollapsed)
        );

        toggleButton.setAttribute(
            "aria-label",
            isCollapsed
                ? "Expandir menu lateral"
                : "Recolher menu lateral"
        );

        toggleButton.setAttribute(
            "title",
            isCollapsed
                ? "Expandir menu"
                : "Recolher menu"
        );

        toggleIcon.classList.toggle(
            "bi-chevron-left",
            !isCollapsed
        );

        toggleIcon.classList.toggle(
            "bi-chevron-right",
            isCollapsed
        );
    });
});
