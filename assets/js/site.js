// Sliced Bread ETL website: "For who" menu, the capability tabs and the review carousel on the home page.
(function () {
  // "For who" dropdown in the navigation
  document.querySelectorAll('[data-menu-toggle]').forEach(function (button) {
    var menu = document.getElementById(button.getAttribute('aria-controls'));
    if (!menu) return;

    function setOpen(open) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
    }

    button.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(menu.hidden);
    });

    document.addEventListener('click', function (event) {
      if (!menu.hidden && !menu.contains(event.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        button.focus();
      }
    });
  });

  // Capability tabs
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));

    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        select(i, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
  });

  // Customer review carousel
  document.querySelectorAll('[data-reviews]').forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('.v-qitem'));
    var dots = Array.prototype.slice.call(root.querySelectorAll('.v-qdots i'));
    var current = 0;

    function show(index) {
      current = (index + items.length) % items.length;
      items.forEach(function (item, i) {
        item.setAttribute('data-on', i === current ? 'true' : 'false');
        item.setAttribute('aria-hidden', i === current ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('data-on', i === current ? 'true' : 'false');
      });
    }

    root.querySelector('[data-review-prev]').addEventListener('click', function () {
      show(current - 1);
    });
    root.querySelector('[data-review-next]').addEventListener('click', function () {
      show(current + 1);
    });
  });
})();
