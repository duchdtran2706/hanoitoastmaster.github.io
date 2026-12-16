// Các tương tác chung của trang chủ Hanoi Toastmasters.
$(function () {
    // ----- Menu trên điện thoại -----
    var $mobileNav = $('#myLinks');

    window.showMenu = function () {
        $('.l-subheader a.icon-menu-link').toggleClass('is-drop-active');
        $mobileNav.stop(true, true).slideToggle();
        $('#menu-toggle-wrapper .icon-menu').toggleClass('close-menu');
    };

    function closeMobileMenu() {
        if ($mobileNav.is(':visible')) {
            showMenu();
        }
    }

    // Mở/đóng menu con "Về chúng tôi" trên điện thoại
    $('#myLinks .w-nav-anchor').on('click', function () {
        var $dropItems = $(this).siblings('.ma-list-mobile');
        if (!$dropItems.length) {
            return;
        }
        var $icon = $(this).children('.w-nav-arrow-mobile');
        var willOpen = $dropItems.css('display') === 'none';
        $icon.children('.see-more').css('display', willOpen ? 'none' : 'unset');
        $icon.children('.see-less').css('display', willOpen ? 'unset' : 'none');
        $dropItems.stop().slideToggle('slow');
    });

    // Bấm ra ngoài thì đóng menu
    $(document).on('mouseup', function (e) {
        var $container = $('#toggle-menu-icon, #myLinks');
        if (!$container.is(e.target) && $container.has(e.target).length === 0) {
            closeMobileMenu();
        }
    });

    // ----- Cuộn tới các phần trong trang -----
    // Trang có hai bản nội dung (máy tính / điện thoại), nên cuộn tới bản đang hiển thị.
    $('a[href^="#"]').on('click', function (e) {
        var name = $(this).attr('href').slice(1);
        if (!name) {
            return;
        }
        var top = 0;
        if (name !== 'top') {
            var $target = $('[data-section="' + name + '"]').filter(':visible').first();
            if (!$target.length) {
                return;
            }
            top = $target.offset().top;
        }
        e.preventDefault();
        closeMobileMenu();
        $('html, body').animate({ scrollTop: top }, 600);
    });

    // ----- Nút về đầu trang -----
    $('.back-to-top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 1500);
        return false;
    });

    // ----- Nút "Đăng ký tham gia buổi sinh hoạt" -----
    $('#btn-register').on('click', function () {
        window.open('https://forms.gle/aJMWihsaMsZc9WKv5', '_blank', 'noopener');
    });

    // ----- Video giới thiệu -----
    var video = document.getElementById('bg-video');
    if (video) {
        video.controls = false;
    }

    // ----- Số liệu "Về Toastmasters": chạy số khi cuộn tới -----
    function addSuffixes() {
        $('.has-plus').each(function () {
            if (this.innerHTML.indexOf('+') < 0) {
                this.append('+');
            }
        });
    }

    function countersInView() {
        var $first = $('.statisticSection .statistic-num:visible').first();
        if (!$first.length) {
            return false;
        }
        return $(window).scrollTop() + $(window).height() > $first.offset().top;
    }

    function startCounters() {
        if (!countersInView()) {
            return;
        }
        $(window).off('scroll', startCounters);
        $('.statisticSection .statistic-num').each(function () {
            $(this).countTo({
                from: 0,
                to: parseInt($(this).attr('val'), 10),
                speed: 1750,
                refreshInterval: 50,
                onComplete: addSuffixes
            });
        });
    }

    $(window).on('scroll', startCounters);
    startCounters();
});
