<script>

(function () {

    const revealItems = document.querySelectorAll(
        ".destination, " +
        ".category-card, " +
        ".feature-link, " +
        ".write-card, " +
        ".resource-card, " +
        ".tool, " +
        ".result, " +
        ".related-card, " +
        ".featured-placeholder"
    );

    if (!revealItems.length) return;

    revealItems.forEach(function (item, index) {

        item.classList.add("darkarc-reveal");

        item.style.transitionDelay =
            Math.min(index * 45, 300) + "ms";

    });

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "darkarc-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.08
            }
        );

    revealItems.forEach(function (item) {

        observer.observe(item);

    });

})();

</script>
