(function () {
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-add]');
    if (!btn) return;
    e.stopPropagation();
    e.preventDefault();
    var slug = btn.getAttribute('data-add');
    var card = btn.closest('.card') || btn.parentElement;
    var h = card && card.querySelector('.meta h3, h3');
    var img = card && card.querySelector('.shot img, img');
    var name = h ? h.textContent.trim() : slug;
    var image = img ? (img.getAttribute('src') || '') : '';
    window.dispatchEvent(new CustomEvent('dm:basket:add', { detail: { id: slug, name: name, image: image } }));
    var old = btn.textContent;
    btn.textContent = 'Added!';
    setTimeout(function () { btn.textContent = (old === 'Added!') ? 'Add to basket' : old; }, 900);
  }, true);
})();