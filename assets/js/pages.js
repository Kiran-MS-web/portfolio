$(function () {
  const $navMenu = $('#nav-menu');
  const $navToggle = $('#nav-toggle');
  const $header = $('#header');
  const $scrollUp = $('#scroll-up');

  function setMenuOpen(open) {
    $navMenu.toggleClass('show-menu', open);
    $navToggle
      .attr('aria-expanded', String(open))
      .attr('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  $navToggle.on('click', function () {
    setMenuOpen(!$navMenu.hasClass('show-menu'));
  });

  $('#nav-close, .nav__link').on('click', function () {
    setMenuOpen(false);
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') {
      setMenuOpen(false);
    }
  });

  $(document).on('click', function (event) {
    if ($navMenu.hasClass('show-menu') && !$(event.target).closest('#nav-menu, #nav-toggle').length) {
      setMenuOpen(false);
    }
  });

  function updateScrollUI() {
    const pageY = $(window).scrollTop();
    $header.toggleClass('header--shadow', pageY >= 50);
    $scrollUp.toggleClass('show-scroll', pageY >= 400);
  }

  $(window).on('scroll', updateScrollUI);
  updateScrollUI();

  $scrollUp.on('click', function (event) {
    event.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 350);
  });

  // Animate skill bars on Resume page
  $('.skill-bar__fill').each(function () {
    const targetWidth = $(this).data('width');
    $(this).animate({ width: targetWidth }, 700);
  });

  // Filter Resume sections by tab
  $('.doc-tab').on('click', function () {
    const filter = $(this).data('filter');
    $('.doc-tab').removeClass('is-active').attr('aria-selected', 'false');
    $(this).addClass('is-active').attr('aria-selected', 'true');

    if (filter === 'all') {
      $('.doc-section').fadeIn(200);
    } else {
      $('.doc-section').each(function () {
        const category = $(this).data('category');
        if (category === filter || category === 'all') {
          $(this).fadeIn(200);
        } else {
          $(this).hide();
        }
      });
    }
  });

  // Collapse / expand individual sections
  $('.doc-toggle').on('click', function () {
    const $btn = $(this);
    const $body = $btn.closest('.doc-section').find('.doc-section__body');
    const isExpanded = $btn.attr('aria-expanded') === 'true';

    $btn.attr('aria-expanded', String(!isExpanded)).toggleClass('is-collapsed', isExpanded);
    $body.stop(true, true).slideToggle(220);
  });

  // Collapse / expand all sections button (Resume page)
  $('#toggle-all-sections').on('click', function () {
    const $btn = $(this);
    const currentlyExpanded = $btn.data('expanded') !== false;
    const nextExpanded = !currentlyExpanded;

    $btn.data('expanded', nextExpanded);
    $btn.html(
      nextExpanded
        ? '<i class="ri-collapse-vertical-line"></i> Collapse All'
        : '<i class="ri-expand-vertical-line"></i> Expand All'
    );

    $('.doc-section').each(function () {
      const $section = $(this);
      const $toggle = $section.find('.doc-toggle');
      const $body = $section.find('.doc-section__body');

      $toggle.attr('aria-expanded', String(nextExpanded)).toggleClass('is-collapsed', !nextExpanded);
      if (nextExpanded) {
        $body.stop(true, true).slideDown(220);
      } else {
        $body.stop(true, true).slideUp(220);
      }
    });
  });

  // Print / Save as PDF
  $('#print-doc').on('click', function () {
    window.print();
  });

  // Dynamic footer year and declaration date
  $('#copyright-year').text(new Date().getFullYear());
  const $declDate = $('#declaration-date');
  if ($declDate.length) {
    $declDate.text(
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    );
  }
});
