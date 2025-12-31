$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  $(".toggle-btn").on("click", function () {
    // headerにopenクラスがあるか判定する
    if ($("header").hasClass("open")) {
      // headerにopenクラスが存在する場合、openクラスを削除する
      $("header").removeClass("open");
    } else {
      // headerにopenクラスが存在しない場合、openクラスを加える
      $("header").addClass("open");
    }
  });
  // メニューが表示されている時に画面をクリックした場合
  $(".mask,nav").on("click", function () {

    $("header").removeClass("open");
  });
  
     /*=================================================
	PICK UP スライダー
	===================================================*/
// teacher //
if ($(".teacher-list").length) {
  $(".teacher-list").slick({
    slidesToShow: 2,           // ← PC基準
    slidesToScroll: 1,
    centerMode: false,         // ← PCではOFF
    centerPadding: "0px",
    autoplay: true,
    autoplaySpeed: 3000,

    arrows: true,
    prevArrow: $(".teacher .prev"),
    nextArrow: $(".teacher .next"),
    dots: true,
    appendDots: $(".teacher .dots"),

    responsive: [
      {
        breakpoint: 1200,       // 768px以下（スマホ）
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "35px",
        }
      }
    ],
  });
}
	// uservoice //
	if ($(".user-list").length) {
    $(".user-list").slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      centerMode: false,
      centerPadding: "0px",
      autoplay: true,
      autoplaySpeed: 3000,
  
      arrows: true,
      prevArrow: $(".uservoice .prev"),
      nextArrow: $(".uservoice .next"),
      dots: true,
      appendDots: $(".uservoice .dots"),
  
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 1,
            centerMode: true,
            centerPadding: "35px",
          }
        }
      ],
    });
  }

  function equalizeTeacherHeights() {
    const $cards = $(".teacher-list .teacher-inner");
    if (!$cards.length) return;
  
    $cards.css("height", "auto");
    let maxH = 0;
  
    $cards.each(function () {
      maxH = Math.max(maxH, $(this).outerHeight());
    });
  
    $cards.css("height", maxH);
  }
	
	$(window).on("load resize", equalizeTeacherHeights);
	$(".teacher-list").on("init reInit afterChange", equalizeTeacherHeights);
	
	// 初回も実行
	equalizeTeacherHeights();

  function equalizeTeacherHeights() {
	  const $cards = $(".user-list .user-inner");
	  if (!$cards.length) return;
	  
	  $cards.css("height", "auto");
	  let maxH = 0;
	  
	  $cards.each(function () {
		  maxH = Math.max(maxH, $(this).outerHeight());
		});
		
		$cards.css("height", maxH);
	}
	
	$(window).on("load resize", equalizeTeacherHeights);
	$(".user-list").on("init reInit afterChange", equalizeTeacherHeights);
	
	// 初回も実行
	equalizeTeacherHeights();
});
/*=================================================
  スムーススクロール
  ===================================================*/
  // ページ内のリンクをクリックした時に動作する
  $('a[href^="#"]').click(function () {
    // クリックしたaタグのリンクを取得
    let href = $(this).attr("href");
    // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
    let target = $(href == "#" || href == "" ? "html" : href);
    // ページトップからジャンプ先の要素までの距離を取得
    let position = target.offset().top;
    // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
    // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
    $("html, body").animate({ scrollTop: position }, 500, "swing");
    // urlが変化しないようにfalseを返す
    return false;
  });


/*=================================================
  アコーディオンアンサー
  ===================================================*/
  $('.faq-question').on('click', function () {

    // 他を閉じる（不要なら削除）
    $('.faq-question').not(this).removeClass('is-open');
    $('.faq-answer').not($(this).next()).slideUp();
  
    // 自分を開閉
    $(this).toggleClass('is-open');
    $(this).next('.faq-answer').slideToggle();
  });

