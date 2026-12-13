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
// Filter buttons above the project list.
(function () {
    var buttons = document.querySelectorAll(".filters button");
    var cards = document.querySelectorAll("#projects .card[data-focus]");
    if (!buttons.length) return;

    function apply(key) {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === key)); });
        cards.forEach(function (c) {
            c.hidden = key !== "all" && c.dataset.focus.split(" ").indexOf(key) === -1;
        });
    }

    buttons.forEach(function (b) {
        b.addEventListener("click", function () { apply(b.dataset.filter); });
    });

    // A ?for= link only highlights its button; all projects stay visible, matching ones first.
    var f = (new URLSearchParams(location.search).get("for") || "").toLowerCase();
    var btn = Array.prototype.find.call(buttons, function (b) { return b.dataset.filter === f; });
    if (btn) {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
    }
})();

// "Email me" menu: open Gmail, open mail app, or copy the address.
(function () {
    var wrap = document.querySelector(".mail");
    if (!wrap) return;
    var toggle = wrap.querySelector(".btn");
    var menu = wrap.querySelector(".menu");
    var copy = wrap.querySelector("[data-copy]");

    function setOpen(open) {
        menu.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () { setOpen(menu.hidden); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });

    copy.addEventListener("click", function () {
        var label = copy.textContent;
        var done = function () {
            copy.textContent = copy.dataset.done;
            setTimeout(function () { copy.textContent = label; setOpen(false); }, 1200);
        };
        if (navigator.clipboard) {
            navigator.clipboard.writeText(copy.dataset.copy).then(done, function () { window.prompt("Copy this address:", copy.dataset.copy); });
        } else {
            window.prompt("Copy this address:", copy.dataset.copy);
        }
    });
})();