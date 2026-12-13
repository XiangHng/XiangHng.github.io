(function () {
    var items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        items.forEach(function (el) { el.classList.add("show"); });
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    items.forEach(function (el) { observer.observe(el); });
})();

// Optional: ?for=gi | reinsurance | capital moves matching projects to the top.
(function () {
    var focus = (new URLSearchParams(location.search).get("for") || "").toLowerCase();
    var cards = Array.prototype.slice.call(document.querySelectorAll("#projects .card[data-focus]"));
    if (!focus || !cards.length) return;

    var hit = function (c) { return c.dataset.focus.split(" ").indexOf(focus) !== -1; };
    var matches = cards.filter(hit);
    if (!matches.length) return;

    var parent = cards[0].parentNode;
    var after = cards[cards.length - 1].nextSibling;
    matches.concat(cards.filter(function (c) { return !hit(c); })).forEach(function (c) {
        parent.insertBefore(c, after);
    });
})();