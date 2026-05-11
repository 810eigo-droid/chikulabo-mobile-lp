/* =====================================================
   CHIKU LABO ｜ main.js （v3）
   ─────────────────────────────────────────────
   ・スクロールに合わせてフェードイン
   ・問合せフォームの送信処理（mailto:方式）
   ─────────────────────────────────────────────
   ▼ 重要：問合せフォームの送信先について
   現状は「mailto:方式」で動作します。
   送信ボタンを押すと、ユーザーのメーラーが起動して送信できます。

   ▼ 本格的なフォームに切り替える場合（Formspree等）
     HTMLの <form> タグに action="https://formspree.io/f/xxx" を追加
     ＋ method="POST" を追加
     ＋ ボタンの type を "submit" のまま使用
   ===================================================== */


/* 送信先メールアドレス */
const CONTACT_EMAIL = 'info@chikulabo.jp';  // ← 実際の宛先に変更


/* =====================================================
   1. スクロール演出（reveal）
   ===================================================== */
(function initRevealAnimation() {
  if (!('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();


/* =====================================================
   2. 問合せフォーム送信（mailto:方式）
   ===================================================== */
function handleContactSubmit(event) {
  event.preventDefault();

  const form = document.querySelector('.contact-form-wrap');
  if (!form) return;

  const name  = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const tel   = form.querySelector('[name="tel"]').value.trim();
  const plan  = form.querySelector('[name="plan"]').value;
  const msg   = form.querySelector('[name="message"]').value.trim();

  if (!name || !email) {
    alert('お名前とメールアドレスは必須項目です。');
    return;
  }

  const subject = `【無料相談】CHIKU LABO お問合せ - ${name}様`;
  const body = [
    '以下の内容で無料相談を申し込みます。',
    '',
    '【お名前】　　 ' + name,
    '【メール】　　 ' + email,
    '【電話番号】 ' + (tel || '未入力'),
    '【希望プラン】 ' + (plan || '未選択'),
    '',
    '【お問合せ内容】',
    msg || '（内容未入力）',
    '',
    '---',
    'このメールは CHIKU LABO LP より自動作成されました。'
  ].join('\n');

  const mailtoUrl = `mailto:${CONTACT_EMAIL}`
    + `?subject=${encodeURIComponent(subject)}`
    + `&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
}


/* =====================================================
   3. スムーズスクロール
   ===================================================== */
function scrollToElement(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


/* =====================================================
   4. 初期化
   ===================================================== */
document.addEventListener('DOMContentLoaded', function() {
  // フォーム送信
  const submitBtn = document.querySelector('.form-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', handleContactSubmit);
  }

  // 各セクションへのスクロールボタン
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-scroll');
      scrollToElement(target);
    });
  });
});
