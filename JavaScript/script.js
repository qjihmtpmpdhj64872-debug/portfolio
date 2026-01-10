/*ハンバーガーメニュー*/
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

/*title*/
const title = document.querySelectorAll('.fade, .brown-square, .white-frame');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // フェード用
            entry.target.classList.add('active');

            // 白枠だけ回転させる
            if (entry.target.classList.contains('white-frame')) {
                entry.target.animate(
                    {
                        opacity: [0, 1],
                        transform: ['rotate(180deg)', 'rotate(0deg)'],
                    },
                    {
                        duration: 1000,
                        easing: 'ease-out',
                        fill: 'forwards',
                    }
                );
            }

            observer.unobserve(entry.target);/*一回だけ実行する*/ 
        }
    });
});

//targetを監視する　＝　titleで指定した要素がobserverのとき監視する
title.forEach(target => {
    observer.observe(target);
});

//スキルレベルのオレンジバー
const bars = document.querySelectorAll('.bars');

bars.forEach(barGroup => {
    const level = barGroup.dataset.level;

    for(let i = 0; i < 5; i++){
        const bar = document.createElement('span');
        bar.classList.add('bar');
        if(i < level)bar.classList.add('active');
        barGroup.appendChild(bar);
    }
});

//slideshow
const slides = document.querySelector('.slideshow-track');
const item = document.querySelectorAll('.slideshow-item');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let index = 0;
let interval;

console.log(index);

function showSlide() {
    slides.style.transform = `translateX(${-index * 100}%)`;

    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    document.querySelectorAll('.dot')[index].classList.add('active');
};

function startSlide() {
    interval = setInterval(() => {
        index = (index + 1)% item.length;
        showSlide();
    }, 3000);
}

function stopSlide(){
    clearInterval(interval);
}

/* 矢印操作 */
next.addEventListener('click', () => {
  index = (index + 1) % item.length;
  showSlide();
});

prev.addEventListener('click', () => {
  index = (index - 1 + item.length) % item.length;
  showSlide();
});

/* ドット生成 */
item.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');

  dot.addEventListener('click', () => {
    index = i;
    showSlide();
  });

  dotsContainer.appendChild(dot);
});

/* ホバーで停止 */
const slideshow = document.querySelector('.slideshow');
slideshow.addEventListener('mouseenter', stopSlide);
slideshow.addEventListener('mouseleave', startSlide);

startSlide();