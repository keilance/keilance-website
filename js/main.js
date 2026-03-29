/* ============================================================
   KEILANCE — Main JavaScript
   ============================================================ */

'use strict';

// ── Cursor ─────────────────────────────────────────────────
const cursor     = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');

if (cursor && cursorRing && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });
  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();
  document.querySelectorAll('a, button, .pillar, .aesthetic-card, .product-card, .vow-item').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('expand'); cursorRing.classList.add('expand'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('expand'); cursorRing.classList.remove('expand'); });
  });
}

// ── Navigation Scroll ─────────────────────────────────────
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

// ── Scroll Reveal ─────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
      // After transition completes, lock the state so it never replays
      const delay = parseFloat(getComputedStyle(entry.target).transitionDelay) || 0;
      const duration = parseFloat(getComputedStyle(entry.target).transitionDuration) || 1;
      setTimeout(() => {
        entry.target.classList.add('revealed-done');
      }, (delay + duration) * 1000 + 100);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Counter Animation ─────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  const start    = performance.now();
  const isFloat  = target % 1 !== 0;
  const parentNum = el.closest('.stat-number');
  const update   = time => {
    const p = Math.min((time - start) / duration, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = isFloat ? (e * target).toFixed(1) : Math.round(e * target);
    if (p < 1) {
      requestAnimationFrame(update);
    } else if (parentNum) {
      parentNum.classList.add('counter-done');
      setTimeout(() => parentNum.classList.remove('counter-done'), 500);
    }
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        animateCounter(el, parseFloat(el.dataset.count));
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);

// ── Translations ───────────────────────────────────────────
const T = {
  ja: {
    // nav
    'nav-philosophy': 'Philosophy',
    'nav-aesthetics':  'Aesthetics',
    'nav-treatment':   'Treatment',
    'nav-products':    'Products',
    'nav-salon':       'Salon',
    'nav-contact':     'Contact',
    // hero
    'hero-eyebrow': 'プロフェッショナル ボディ ブライトニング — 東京',
    'hero-tagline': 'プロフェッショナル ボディ ブライトニングの芸術',
    'hero-sub':     '身体の輝きを、芸術へ',
    'hero-scroll':  '発見する',
    // essence
    'e1-jp': '「身体は、最も長く忘れられてきた奢侈品だ」',
    'e1-en': '身体は、最も長く忘れられてきた奢侈品。',
    'e2-jp': '「私たちはスキンケアを売らない。信念を売る」',
    'e2-en': 'スキンケアを売るのではない。信念を売る。',
    'e3-jp': '「元々美しかったことを思い出させるために存在する」',
    'e3-en': 'あなたが元々美しかったことを思い出させるために存在する。',
    // philosophy
    'phil-label': 'Our Philosophy',
    'phil-title': 'Beauty Within Structure',
    'phil-sub':   '美的哲学の四柱',
    'p1-en': 'Structure',
    'p1-txt': '真の美は内なる秩序から。すべての工程・成分・空間デザインは深く考えられた構造。私たちは「差不多」に反対する。',
    'p2-en': 'Precision',
    'p2-txt': '曖昧さは顧客への不敬。成分・手法・コミュニケーション、すべてに精確さを求める。精准即尊重。',
    'p3-en': 'Balance',
    'p3-txt': '過ぎず足りず。肌が「ケアされている」と感じ、「侵害されている」とは感じさせない。平衡即智慧。',
    'p4-en': 'Longevity',
    'p4-txt': '一時の感動ではなく、3ヶ月後・3年後も感謝される選択を作る。恒久即価値。',
    'manifesto-quote': '"身体護理を、真剣に向き合うべき<br>生活哲学へ。"',
    'manifesto-meta-label': 'ブランドミッション',
    'manifesto-meta-text': '让身体护理，<br>成为一种值得被认真对待<br>的生活哲学',
    // origin
    'origin-label': 'Brand Origin',
    'origin-title': 'The Name<br><em>Keilance</em>',
    'origin-body':  '一文字一文字に、完璧と革新への揺るぎない想いが込められている。',
    'kei-desc': '<strong>創業者 Kei の魂</strong><br>「究極の美」への探求を体現する。創業者の名が示す通り、美への終わりなき問いが、このブランドの始まりである。',
    'lance-desc': '<strong>すべての女性の内なる光</strong><br>すべての女性の内なる美を照らす光の象徴。ランの花のように、気高く優雅に、独自の魅力を放ち続ける。',
    'origin-frame-label': '蘭の花のように——気高く、優雅に、<br>独自の輝きを放ち続ける。',
    // aesthetics
    'aes-label': 'Japanese Aesthetics',
    'aes-title': '四つの美の<br>見方',
    'aes-sub':   '日式身蕴美学 · 四次元情緒価値',
    'aes-body':  '気韻は全身に宿り、風骨は顔を超える。<br>身体を丁寧に慈しむことで、時を超えた美の姿勢が成就する。',
    'ma-romaji':      'Ma — 間 / 余白',
    'ma-text':        '手法のリズムに意図的な余白。沈黙は身体と意識の対話。その静けさの中にこそ、癒しが宿る。',
    'wa-romaji':      'Wa — 和 / 調和',
    'wa-text':        '力感・温度・リズムの調和。タオルの温度から手法の締めくくりまで——細部の気配が品格を生む。',
    'teinei-romaji':  'Teinei — 丁寧 / 繊細な心',
    'teinei-text':    '統一された圧力・温度・リズムの調和が日本美学の均衡を映す。細部への配慮こそが、最高の敬意の形。',
    'shizuka-romaji': 'Shizuka — 静 / 内なる静けさ',
    'shizuka-text':   '施術後、透明感ある肌だけでなく、深い静けさと自己帰属感を持ち帰る。それが KEILANCEの約束。',
    // treatment
    'treat-label': 'Signature Treatment',
    'treat-title': 'Hokkaido<br>Lactic Pelling',
    'treat-name':  '北海道乳酸 全身美白システム',
    'treat-body':  '世界初の「全身美白」コンセプトを実現した、北海道産低温発酵乳酸による唯一無二のボディセラピー。競合他社がトラネキサム酸やハーブ系成分を使う中、KEILANCEの北海道産乳酸は、原産地固有の菌株による特許成分であり、複製不可能。<br><br>AHA（α-ヒドロキシ酸）ファミリーとして、角質代謝を促進し、肌色を明るく整え、バリア機能を細胞レベルから再構築する。',
    'ingr-label':    '5大美白ターゲット成分',
    'ingr-la-name':  '天然乳酸 6%',
    'ingr-la-note':  '北海道由来・メラニン除去',
    'ingr-ar-name':  'α-アルブチン',
    'ingr-ar-note':  'チロシナーゼ抑制・シミ改善',
    'ingr-vc-name':  'ビタミンC誘導体',
    'ingr-vc-note':  '高浸透・くすみ防止',
    'ingr-ha-name':  'トリプルヒアルロン酸',
    'ingr-ha-note':  '超低分子・深層潤い',
    'ingr-tx-name':  'トラネキサム酸 & APPS',
    'ingr-tx-note':  'メラニン合成初期防止',
    'treat-cta':     '施術について問い合わせる',
    'treat-frame-label': '北海道乳酸',
    'treat-tag':         '独占処方',
    'process-label':    'トリートメント プロセス',
    'process-title':    '24時間めぐる美白サイクル',
    'process-subtitle': '9ステップ ブライトニング リチュアル',
    'step-1': 'オールインワン<br>クレンジングジェル',
    'step-2': '天然乳酸<br>ピーリング液',
    'step-3': 'pH<br>中和液',
    'step-4': '美白マスク<br>米発酵液配合',
    'step-5': '高濃度ヒアルロン酸<br>美容液',
    'step-6': 'ビタミンC<br>美容液',
    'step-7': 'α-アルブチン<br>美容液',
    'step-8': '美白保湿<br>ボディミルク',
    'step-9': 'SPF保護 &<br>仕上げ',
    'feat-1-title': 'Pure Origin',
    'feat-1-text':  '北海道の気候と雪解け水固有の低温発酵プロセスにより生成。この菌株は場所に固有であり、他では再現不可能。',
    'feat-2-title': 'Medical-Grade Precision',
    'feat-2-text':  '小売基準を遥かに超えるプロフェッショナルグレードの濃度。全身への治療的適用システムとして開発。',
    'feat-3-title': 'Compounding Results',
    'feat-3-text':  '一時的な明るさではなく、施術を重ねるごとに蓄積される。3ヶ月後・3年後も感謝される身体の輝きの体系。',
    // stats
    'stat1-label': '年間売上実績',
    'stat1-sub':   'Annual Revenue',
    'stat2-label': '認定提携サロン数',
    'stat2-sub':   'Certified Partner Salons',
    'stat3-label': '展開国・地域',
    'stat3-sub':   'Countries & Regions',
    'stat4-label': 'サロンネットワーク目標',
    'stat4-sub':   'Salon Network Vision',
    // products
    'prod-label': 'Product Ecosystem',
    'prod-title': 'Four Pillars<br>of Care',
    'prod-sub':   '製品エコシステム',
    'prod-body':  'プロサロン施術から、ホームケアの日常儀式まで。KEILANCE製品エコシステムは、輝きの旅のあらゆる段階を支える4つの柱で構成される。',
    'p1-cat': 'Professional', 'p1-subname': 'Salon Professional',
    'p1-desc': 'サロン専用・全身美白システム。9ステップ、24時間めぐる美白サイクル。プロ濃度の北海道乳酸。',
    'p2-cat': 'Home Care', 'p2-subname': '地中海イチジクシリーズ',
    'p2-desc': 'フランス・グラースの調香師による特注フレグランス。3日で透明感。72時間保湿持続。',
    'p2-price': 'Home Care Line',
    'p3-cat': 'Medical Grade', 'p3-subname': 'Exosome Anti-Aging',
    'p3-desc': '72時間でリバイタライズ。28日で逆転。エレクトロポレーション技術で真皮層2.0mmに直達。',
    'p3-price': 'Medical Line',
    'p4-cat': 'Longevity', 'p4-subname': 'Long-term Wellness',
    'p4-desc': '恒久的な美学のための長寿ウェルネス。美を一時のイベントではなく、持続する哲学として。',
    'p4-price': 'Longevity Line',
    'ficus-label': 'Ficus Shining — Featured',
    'ficus-title': '地中海の陽光を、<br><em>肌に閉じ込める</em>',
    'ficus-body':  'フランス・グラースの世界最高峰の調香師が手がける特注フレグランス。地中海の陽光・清らかさ・イチジクの芳醇な香りに肌を浸す、唯一無二のホームケア体験。',
    'note-top-label': 'トップ', 'note-mid-label': 'ミドル', 'note-last-label': 'ラスト',
    // step details
    'step-1-detail': '肌表面の汚れ・皮脂・メイク残りを優しく除去。施術の浸透効率を最大化するための第一歩。',
    'step-2-detail': '北海道産低温発酵乳酸6%を全身に塗布。古い角質を穏やかに溶解し、メラニンを含む老廃細胞を除去。',
    'step-3-detail': '酸性ピーリング後の肌pHを最適値に戻す。肌への刺激を最小限に抑え、バリア機能を保護。',
    'step-4-detail': '日本伝統の米発酵技術を活用。トラネキサム酸配合でメラニン生成を抑制しながら深層保湿。',
    'step-5-detail': '3種の分子量のヒアルロン酸が表皮から真皮まで多層保湿。ピーリング後の肌に即座に潤いを補充。',
    'step-6-detail': '高浸透型ビタミンC誘導体が酸化ストレスを中和。コラーゲン生成を促進し、くすみを防止。',
    'step-7-detail': 'チロシナーゼ活性を選択的に抑制。既存のシミを薄くし、新たなメラニン生成を未然に防ぐ。',
    'step-8-detail': '有効成分を肌に封じ込めるリッチなボディミルク。72時間持続保湿で施術効果を最大限に持続。',
    'step-9-detail': '施術後の敏感な肌を紫外線から保護。美白効果の維持と新たな色素沈着の予防を両立。',
    // before/after
    'ba-label': 'Results', 'ba-title': 'Visible Transformation', 'ba-before': 'Before', 'ba-after': 'After',
    // testimonials
    'test-label': 'Client Voices',
    'test-1-quote': '「たった3回の施術で、何年も見なかった透明感が戻りました。これはスキンケアではなく、変容です。」',
    'test-1-cite': '— Y.M. 様、東京',
    'test-2-quote': '「一つひとつのステップへの丁寧さが素晴らしい。触れるたびに、その哲学を感じます。」',
    'test-2-cite': '— S.L. 様、ニューヨーク',
    'test-3-quote': '「アジア中のブライトニング施術を試しました。KEILANCEの北海道乳酸システムに匹敵するものはありません。」',
    'test-3-cite': '— 陳薇 様、広州',
    'test-4-quote': '「結果だけでなく、体験そのもの。静けさ、精確さ、持ち帰る穏やかさ、すべてが特別です。」',
    'test-4-cite': '— M.T. 様、大阪',
    'test-5-quote': '「半年経っても、褒められ続けます。蓄積効果は本物——肌が日々良くなり続けています。」',
    'test-5-cite': '— I.R. 様、パリ',
    // spa
    'spa-label': 'Spa Experience',
    'spa-title': 'Hinoki Spa<br><em style="font-size:0.55em; opacity:0.5;">桧木スパ体験</em>',
    'spa1-en': '桧 / Hinoki', 'spa1-text': '日本桧木の芳息が、静寂と安神の空間を創る',
    'spa2-en': '石 / Stone',  'spa2-text': '天然石材の沈稳な質感が内なる安定をもたらす',
    'spa3-en': '水 / Water',  'spa3-text': '潺潺と流れる水音が、心身を静かに浄化する',
    'spa4-en': '光 / Light',  'spa4-text': '柔らかな光と余白が、禅の韻と沈黙の詩を生む',
    // manifesto
    'manifest-label': 'Brand Manifesto',
    'manifest-title': '六つの誓い<br><span style="font-size:0.55em; opacity:0.5; font-style:italic;">Six Sacred Vows</span>',
    'vow1-en': 'Never Mass-Market', 'vow1-text': '稀少性がブランド価値の一部。大衆化はブランドの意味を失わせる。排他性はエリート主義ではなく、誠実さである。',
    'vow2-en': 'Never Compete on Price', 'vow2-text': '価格戦争はブランドの自己否定。私たちは価値で勝つ。価格そのものが、基準の声明である。',
    'vow3-en': 'Never Exaggerate Efficacy', 'vow3-text': '奇跡の約束はしない。不安を煽らない。本物の効能は結果で語る。信頼を積み上げ、緊急性を演出しない。',
    'vow4-en': 'Never Compromise Ingredients', 'vow4-text': '北海道乳酸の純度基準は交渉不可。コスト削減のための成分妥協はない。成分こそがブランドである。',
    'vow5-en': 'Never Lose the Japanese Soul', 'vow5-text': '言語はローカライズできる。しかし、日本の美学的精神は希釈しない。すべての市場に、ひとつの魂。',
    'vow6-en': 'Never Rush Expansion', 'vow6-text': '3年遅れても、誤った方法で速く進まない。すべての市場・パートナー・製品ラインが問いに答えなければならない——「これはKEILANCEか?」',
    // salon
    'salon-label': 'Salon Partnership',
    'salon-title': 'Certified<br>Keilance Salons',
    'salon-sub':   '認定サロン制度',
    'benefit1-title': '独占販売権', 'benefit1-text': '認定サロンは地域のKEILANCEプロフェッショナル治療システムへの独占的な権利を受け取る。小売不可。チェーン不可。',
    'benefit2-title': '完全トレーニング＆認定', 'benefit2-text': 'KEILANCE技術・哲学・儀式の包括的トレーニング。医学博士・住吉周子医師監修のカリキュラム。',
    'benefit3-title': 'ブランドエコシステムサポート', 'benefit3-text': 'マーケティング素材、ビジュアル標準、クライアントジャーニー設計。すべての認定サロンが妥協なくKEILANCE基準を体現。',
    'salon-cta1': 'サロン提携を問い合わせる', 'salon-cta2': '施術について',
    'salon-cert-label': 'Certified Partner Salon', 'salon-cert-text': 'Certified Salon',
    // roadmap
    'road-label': 'Strategic Vision',
    'road-title': '成長ロードマップ<br><em style="font-size:0.5em; opacity:0.4; font-style:italic;">Growth Roadmap</em>',
    'phase1-marker': '現在', 'phase1-label': 'コアサロン 250店', 'phase1-desc': '日本・アジアの基盤確立。代理店80%・直営20%。',
    'phase2-marker': '3年後', 'phase2-label': '代理店 200店以上', 'phase2-desc': '中国・東南アジア規模化。ホームケア拡充。',
    'phase3-marker': '5年後', 'phase3-label': 'アジア全域安定', 'phase3-desc': 'SG・Dubai・HK 新市場立ち上げ。',
    'phase4-marker': '10年後', 'phase4-label': 'グローバルブランド', 'phase4-desc': 'ヨーロッパ進出。ウェルネス分野での確立。',
    // contact
    'contact-label': 'Contact',
    'contact-title': '東京銀座<br><em style="font-size:0.55em; opacity:0.6;">Tokyo Ginza HQ</em>',
    'c-hq-label': '本社', 'c-hq-value': '東京都中央区銀座7丁目14番15号 SKビル4階',
    'c-tel-label': '電話', 'c-tel-hours': '（平日 9:00〜18:00）',
    'c-access-label': 'アクセス', 'c-access-value': '東京メトロ銀座駅 徒歩2分 / 東銀座駅 徒歩4分',
    'c-gen-label': '一般', 'c-partner-label': 'サロン提携',
    'loc-title': 'Global Locations',
    // footer
    'foot-tagline': 'Defined by Structure. Refined by Beauty.',
    'foot-brand': 'Advanced Luminosity & Body Radiance Systems.<br>日本発・北海道乳酸を核心成分とした<br>プロフェッショナル・ボディブライトニングシステム。<br><br>アジアを起点に19カ国・地域へ展開。',
    'foot-col-nav': 'Navigation', 'foot-col-prod': 'Products', 'foot-col-contact': 'Contact',
    'foot-col-medical': 'Medical Supervision', 'foot-medical-text': '医学博士<br>住吉周子医師<br>監修・提携',
    'foot-col-markets': 'Markets', 'foot-copy': '© 2026 Kei.beauty株式会社 / KEILANCE. All rights reserved.',
    // brand story
    'story-0-label': 'Chapter One', 'story-0-title': 'The Beginning', 'story-0-sub': 'Ginza, Tokyo — 2015',
    'story-0-body': '銀座の中心で、創業者Keiは誰も問わなかった疑問を投げかけた——なぜ世界は身体を後回しにするのか？フェイシャルケアは芸術となった。ボディケアは日常のままだった。その差が、KEILANCEの原点となった。',
    'story-0-accent': '「なぜ身体は、忘れられた奢侈品なのか」',
    'story-1-label': 'Chapter Two', 'story-1-title': 'The Discovery', 'story-1-sub': 'Hokkaido, Japan',
    'story-1-body': '北海道の清らかな環境の奥深くで、独自の菌株が低温発酵により乳酸を生み出す——地球上の他のどこでも再現不可能。これが私たちの核心となった：ラボではなく、土地から生まれた特許成分。',
    'story-1-accent': '「北海道の大地が生んだ、唯一無二の成分」',
    'story-2-label': 'Chapter Three', 'story-2-title': 'The Philosophy', 'story-2-sub': 'Structure. Precision. Balance. Longevity.',
    'story-2-body': '私たちはスキンケアを売らない。信念を売る。すべての処方、すべての儀式、すべての空間は同じ信念で設計される：身体ケアは、真剣に向き合うべき生活哲学である。',
    'story-2-accent': '「身体護理を、生活哲学へ」',
    'story-3-label': 'Chapter Four', 'story-3-title': 'The Proof', 'story-3-sub': 'Numbers Tell the Story',
    'story-3-stat1': '展開国・地域', 'story-3-stat2': '認定サロン', 'story-3-stat3': '年間売上',
    'story-4-label': 'Chapter Five', 'story-4-title': 'The Future', 'story-4-sub': 'One Soul Across All Markets',
    'story-4-body': '東京から世界へ。言語はローカライズできる。しかし日本の美学的精神は希釈しない。すべての市場、すべてのパートナー、すべての製品が一つの問いに答えなければならない：これはKEILANCEか？',
    'story-4-accent': '「すべての市場に、ひとつの魂」',
  },

  en: {
    'nav-philosophy': 'Philosophy', 'nav-aesthetics': 'Aesthetics', 'nav-treatment': 'Treatment',
    'nav-products': 'Products', 'nav-salon': 'Salon', 'nav-contact': 'Contact',
    'hero-eyebrow': 'Professional Body Brightening — Tokyo, Japan',
    'hero-tagline': 'The Art of Professional Body Brightening',
    'hero-sub':     'Elevating the body to art.',
    'hero-scroll':  'Discover',
    'e1-jp': '"The body is the most long-forgotten luxury."',
    'e1-en': 'The body is the most long-forgotten luxury.',
    'e2-jp': '"We don\'t sell skincare. We sell belief."',
    'e2-en': 'We don\'t sell skincare. We sell belief.',
    'e3-jp': '"We exist to remind you of the beauty you always had."',
    'e3-en': 'We exist to remind you of the beauty you always had.',
    'phil-label': 'Our Philosophy', 'phil-title': 'Beauty Within Structure', 'phil-sub': 'Four Pillars of Aesthetic Philosophy',
    'p1-en': 'Structure', 'p1-txt': 'True beauty comes from inner order. Every step, ratio, and space design is deliberate. We oppose mediocrity.',
    'p2-en': 'Precision', 'p2-txt': 'Ambiguity disrespects the client. We demand precision in formulations, technique, and communication. Precision is respect.',
    'p3-en': 'Balance', 'p3-txt': 'Not too much, not too little. The skin feels cared for, never violated. Balance is wisdom.',
    'p4-en': 'Longevity', 'p4-txt': 'Not momentary impact but choices that earn gratitude 3 months, 3 years later. Longevity is value.',
    'manifesto-quote': '"Let body care become a life philosophy<br>worth taking seriously."',
    'manifesto-meta-label': 'Brand Mission',
    'manifesto-meta-text': 'Make body care a life philosophy<br>worth taking seriously.',
    'origin-label': 'Brand Origin', 'origin-title': 'The Name<br><em>Keilance</em>',
    'origin-body': 'Every letter carries an unwavering commitment to perfection and innovation.',
    'kei-desc': '<strong>The Soul of Founder Kei</strong><br>Embodying the pursuit of "ultimate beauty." As the founder\'s name reveals, the endless questioning of beauty is where this brand begins.',
    'lance-desc': '<strong>The Inner Light of Every Woman</strong><br>A symbol of the light that illuminates the inner beauty of all women. Like an orchid—noble, graceful, radiating its own unique brilliance.',
    'origin-frame-label': 'Like an orchid—noble, graceful,<br>radiating its own unique brilliance.',
    'aes-label': 'Japanese Aesthetics', 'aes-title': 'Four Ways of<br>Seeing Beauty', 'aes-sub': 'Japanese Body-Rooted Aesthetics',
    'aes-body': 'Spirit resides throughout the body; elegance transcends the face.<br>Through meticulous care, a timeless posture of beauty is achieved.',
    'ma-romaji': 'Ma — Whitespace', 'ma-text': 'The art of intentional pause—silence as dialogue between body and consciousness. In that stillness, healing resides.',
    'wa-romaji': 'Wa — Harmony', 'wa-text': 'Harmonized pressure, temperature, rhythm. From the warmth of the towel to the finishing touch—every detail signals character.',
    'teinei-romaji': 'Teinei — Meticulous Care', 'teinei-text': 'Unified pressure, temperature, and rhythm reflect the balance of Japanese aesthetics. Attention to detail is the highest form of respect.',
    'shizuka-romaji': 'Shizuka — Inner Quiet', 'shizuka-text': 'After the treatment, clients leave with more than radiant skin—they carry a deep calm and a sense of belonging to themselves. That is the KEILANCE promise.',
    'treat-label': 'Signature Treatment', 'treat-title': 'Hokkaido<br>Lactic Pelling', 'treat-name': 'Hokkaido Lactic Full-Body Brightening System',
    'treat-body': 'The world\'s only whole-body brightening concept, realized through Hokkaido\'s low-temperature fermented lactic acid. While competitors use Tranexamic Acid or herbal ingredients, KEILANCE\'s Hokkaido lactic acid is a patented ingredient from a location-specific bacterial strain—impossible to replicate.<br><br>As an AHA (alpha hydroxy acid), it promotes keratin metabolism, brightens skin tone, and rebuilds the barrier function at the cellular level.',
    'ingr-label': '5 Key Brightening Ingredients',
    'ingr-la-name': 'Natural Lactic Acid 6%', 'ingr-la-note': 'Hokkaido origin · Melanin removal',
    'ingr-ar-name': 'α-Arbutin', 'ingr-ar-note': 'Tyrosinase inhibition · Spot improvement',
    'ingr-vc-name': 'Vitamin C Derivative', 'ingr-vc-note': 'High penetration · Dullness prevention',
    'ingr-ha-name': 'Triple Hyaluronic Acid', 'ingr-ha-note': 'Ultra-low molecular · Deep hydration',
    'ingr-tx-name': 'Tranexamic Acid & APPS', 'ingr-tx-note': 'Prevents melanin synthesis at source',
    'treat-cta': 'Inquire About Treatment',
    'treat-frame-label': 'Hokkaido Lactic Acid', 'treat-tag': 'Exclusive Formula',
    'process-label': 'Treatment Process', 'process-title': '24-Hour Brightening Cycle', 'process-subtitle': '9-Step Brightening Ritual',
    'step-1': 'All-in-One<br>Cleansing Gel', 'step-2': 'Lactic Acid<br>Peeling', 'step-3': 'pH<br>Neutralizer',
    'step-4': 'Brightening Mask<br>w/ Rice Ferment', 'step-5': 'High-Density HA<br>Serum', 'step-6': 'Vitamin C<br>Serum',
    'step-7': 'α-Arbutin<br>Serum', 'step-8': 'Brightening<br>Body Milk', 'step-9': 'SPF Protection<br>& Finish',
    'feat-1-title': 'Pure Origin', 'feat-1-text': 'Created through Hokkaido\'s unique low-temperature fermentation process. This bacterial strain is location-specific and cannot be reproduced elsewhere.',
    'feat-2-title': 'Medical-Grade Precision', 'feat-2-text': 'Professional-grade concentration far exceeding retail standards. Developed as a therapeutic full-body application system.',
    'feat-3-title': 'Compounding Results', 'feat-3-text': 'Not temporary brightening, but a system that compounds with each treatment—earning gratitude 3 months and 3 years later.',
    'stat1-label': 'Annual Revenue', 'stat1-sub': '年間売上実績',
    'stat2-label': 'Certified Partner Salons', 'stat2-sub': '認定提携サロン数',
    'stat3-label': 'Countries & Regions', 'stat3-sub': '展開国・地域',
    'stat4-label': 'Salon Network Vision', 'stat4-sub': 'サロンネットワーク目標',
    'prod-label': 'Product Ecosystem', 'prod-title': 'Four Pillars<br>of Care', 'prod-sub': 'Product Ecosystem',
    'prod-body': 'From professional salon treatments to the daily home care ritual. The KEILANCE product ecosystem is built on four pillars supporting every stage of the radiance journey.',
    'p1-cat': 'Professional', 'p1-subname': 'Salon Professional',
    'p1-desc': 'Salon-exclusive full-body brightening system. 9-step 24-hour brightening cycle. Professional-grade Hokkaido lactic acid.',
    'p2-cat': 'Home Care', 'p2-subname': 'Mediterranean Fig Series',
    'p2-desc': 'Custom fragrance by a Grasse, France master perfumer. Clarity in 3 days. 72-hour hydration.',
    'p2-price': 'Home Care Line',
    'p3-cat': 'Medical Grade', 'p3-subname': 'Exosome Anti-Aging',
    'p3-desc': 'Revitalize in 72 hours. Reverse in 28 days. Electroporation directly to 2.0mm dermis.',
    'p3-price': 'Medical Line',
    'p4-cat': 'Longevity', 'p4-subname': 'Long-term Wellness',
    'p4-desc': 'Longevity wellness for enduring aesthetics. Beauty not as an event, but as a sustained philosophy.',
    'p4-price': 'Longevity Line',
    'ficus-label': 'Ficus Shining — Featured',
    'ficus-title': 'Capturing Mediterranean<br><em>sunlight in your skin</em>',
    'ficus-body': 'A bespoke fragrance crafted by one of Grasse, France\'s finest master perfumers. Immerse your skin in Mediterranean sunlight, clarity, and the rich scent of fig.',
    'note-top-label': 'Top', 'note-mid-label': 'Middle', 'note-last-label': 'Last',
    // step details
    'step-1-detail': 'Gently removes surface impurities, sebum, and residue. The essential first step to maximize treatment penetration.',
    'step-2-detail': 'Hokkaido low-temperature fermented lactic acid 6% applied full-body. Gently dissolves dead keratin and removes melanin-laden cells.',
    'step-3-detail': 'Restores skin pH to optimal levels after acid peeling. Minimizes irritation and protects barrier function.',
    'step-4-detail': 'Leveraging traditional Japanese rice fermentation. Tranexamic acid suppresses melanin while providing deep hydration.',
    'step-5-detail': 'Three molecular weights of hyaluronic acid deliver multi-layer hydration from epidermis to dermis. Instantly replenishes post-peel skin.',
    'step-6-detail': 'High-penetration vitamin C derivative neutralizes oxidative stress. Promotes collagen synthesis and prevents dullness.',
    'step-7-detail': 'Selectively inhibits tyrosinase activity. Fades existing spots while preventing new melanin formation.',
    'step-8-detail': 'Rich body milk that seals in active ingredients. 72-hour sustained hydration maximizes treatment longevity.',
    'step-9-detail': 'Protects sensitized post-treatment skin from UV. Maintains brightening results while preventing new pigmentation.',
    // before/after
    'ba-label': 'Results', 'ba-title': 'Visible Transformation', 'ba-before': 'Before', 'ba-after': 'After',
    // testimonials
    'test-label': 'Client Voices',
    'test-1-quote': '"After just three sessions, my skin had a luminosity I hadn\'t seen in years. This isn\'t skincare — it\'s transformation."',
    'test-1-cite': '— Yuki M., Tokyo',
    'test-2-quote': '"The attention to detail in every step is extraordinary. You can feel the philosophy behind each touch."',
    'test-2-cite': '— Sarah L., New York',
    'test-3-quote': '"I\'ve tried countless brightening treatments across Asia. Nothing compares to KEILANCE\'s Hokkaido lactic system."',
    'test-3-cite': '— Chen Wei, Guangzhou',
    'test-4-quote': '"It\'s not just about the results — it\'s the entire experience. The silence, the precision, the calm you carry home."',
    'test-4-cite': '— Mika T., Osaka',
    'test-5-quote': '"Six months later, I still receive compliments. The compounding effect is real — my skin keeps improving."',
    'test-5-cite': '— Isabelle R., Paris',
    'spa-label': 'Spa Experience',
    'spa-title': 'Hinoki Spa<br><em style="font-size:0.55em; opacity:0.5;">Japanese Hinoki Experience</em>',
    'spa1-en': 'Hinoki', 'spa1-text': 'The fragrance of Japanese hinoki cypress creates a space of silence and spiritual calm.',
    'spa2-en': 'Stone', 'spa2-text': 'The composed texture of natural stone brings inner stability.',
    'spa3-en': 'Water', 'spa3-text': 'The gentle sound of flowing water quietly purifies mind and body.',
    'spa4-en': 'Light', 'spa4-text': 'Soft light and whitespace create the rhythm of zen and poetry of silence.',
    'manifest-label': 'Brand Manifesto',
    'manifest-title': 'Six Sacred Vows<br><span style="font-size:0.55em; opacity:0.5; font-style:italic;">六つの誓い</span>',
    'vow1-en': 'Never Mass-Market', 'vow1-text': 'Scarcity is part of brand value. Mass-market kills meaning. Exclusivity is not elitism—it is integrity.',
    'vow2-en': 'Never Compete on Price', 'vow2-text': 'Price wars are self-negation. We win with value. Our price is a statement of standard.',
    'vow3-en': 'Never Exaggerate Efficacy', 'vow3-text': 'No miracle promises. No fear marketing. True efficacy speaks in results. We earn trust, not urgency.',
    'vow4-en': 'Never Compromise Ingredients', 'vow4-text': 'Hokkaido lactic acid purity standards are non-negotiable. No cost-cutting on the core formula. The ingredient is the brand.',
    'vow5-en': 'Never Lose the Japanese Soul', 'vow5-text': 'Language may be localized. But the Japanese aesthetic spirit is never diluted. One soul across all markets.',
    'vow6-en': 'Never Rush Expansion', 'vow6-text': 'Better to move slowly and correctly. Every market, partner, and product line must answer: "Is this KEILANCE?" If there is hesitation—stop.',
    'salon-label': 'Salon Partnership', 'salon-title': 'Certified<br>Keilance Salons', 'salon-sub': 'Certification Program',
    'benefit1-title': 'Exclusive Rights', 'benefit1-text': 'Certified salons receive exclusive regional rights to the KEILANCE professional treatment system. Not available in retail. Not in chains.',
    'benefit2-title': 'Full Training & Certification', 'benefit2-text': 'Comprehensive training in KEILANCE technique, philosophy, and ritual. Curriculum supervised by Medical Doctor Shuko Sumiyoshi.',
    'benefit3-title': 'Brand Ecosystem Support', 'benefit3-text': 'Marketing materials, visual standards, client journey design. Every certified salon embodies the KEILANCE standard without compromise.',
    'salon-cta1': 'Inquire for Partnership', 'salon-cta2': 'Learn About Treatment',
    'salon-cert-label': 'Certified Partner Salon', 'salon-cert-text': 'Certified Salon',
    'road-label': 'Strategic Vision',
    'road-title': 'Growth Roadmap<br><em style="font-size:0.5em; opacity:0.4; font-style:italic;">成長ロードマップ</em>',
    'phase1-marker': 'Now', 'phase1-label': '250 Core Salons', 'phase1-desc': 'Japan & Asia foundation. 80% agency / 20% direct.',
    'phase2-marker': '3 Years', 'phase2-label': '200+ Agencies', 'phase2-desc': 'Scale China & Southeast Asia. Expand home care.',
    'phase3-marker': '5 Years', 'phase3-label': 'Pan-Asia Stability', 'phase3-desc': 'Launch SG · Dubai · HK new markets.',
    'phase4-marker': '10 Years', 'phase4-label': 'Global Brand', 'phase4-desc': 'Europe entry. Wellness industry establishment.',
    'contact-label': 'Contact', 'contact-title': 'Tokyo Ginza<br><em style="font-size:0.55em; opacity:0.6;">Headquarters</em>',
    'c-hq-label': 'Headquarters', 'c-hq-value': '4F SK Building, 7-14-15 Ginza, Chuo-ku, Tokyo',
    'c-tel-label': 'Phone', 'c-tel-hours': ' (Weekdays 9:00–18:00)',
    'c-access-label': 'Access', 'c-access-value': '2 min walk from Ginza Station / 4 min from Higashi-Ginza',
    'c-gen-label': 'General', 'c-partner-label': 'Salon Partnership',
    'loc-title': 'Global Locations',
    'foot-tagline': 'Defined by Structure. Refined by Beauty.',
    'foot-brand': 'Advanced Luminosity & Body Radiance Systems.<br>Origin Japan · Hokkaido lactic acid core ingredient.<br>Professional body brightening system.<br><br>Expanding across 19 countries & regions.',
    'foot-col-nav': 'Navigation', 'foot-col-prod': 'Products', 'foot-col-contact': 'Contact',
    'foot-col-medical': 'Medical Supervision', 'foot-medical-text': 'Medical Doctor<br>Shuko Sumiyoshi<br>Supervising Physician',
    'foot-col-markets': 'Markets', 'foot-copy': '© 2026 Kei.beauty Co., Ltd. / KEILANCE. All rights reserved.',
    // brand story
    'story-0-label': 'Chapter One', 'story-0-title': 'The Beginning', 'story-0-sub': 'Ginza, Tokyo — 2015',
    'story-0-body': 'In the heart of Ginza, founder Kei asked a question no one was asking: why does the world treat the body as an afterthought? Facial care had become art. Body care remained routine. That gap became the origin of KEILANCE.',
    'story-0-accent': '"Why is the body the most forgotten luxury?"',
    'story-1-label': 'Chapter Two', 'story-1-title': 'The Discovery', 'story-1-sub': 'Hokkaido, Japan',
    'story-1-body': 'Deep in Hokkaido\'s pristine environment, a unique bacterial strain produces lactic acid through low-temperature fermentation — impossible to replicate anywhere else on Earth. This became our core: a patented ingredient born from place, not a lab.',
    'story-1-accent': '"An ingredient born from the land of Hokkaido"',
    'story-2-label': 'Chapter Three', 'story-2-title': 'The Philosophy', 'story-2-sub': 'Structure. Precision. Balance. Longevity.',
    'story-2-body': 'We don\'t sell skincare. We sell belief. Every formulation, every ritual, every space is designed with the same conviction: body care deserves to be a life philosophy worth taking seriously.',
    'story-2-accent': '"Let body care become a life philosophy"',
    'story-3-label': 'Chapter Four', 'story-3-title': 'The Proof', 'story-3-sub': 'Numbers Tell the Story',
    'story-3-stat1': 'Countries & Regions', 'story-3-stat2': 'Certified Salons', 'story-3-stat3': 'Annual Revenue',
    'story-4-label': 'Chapter Five', 'story-4-title': 'The Future', 'story-4-sub': 'One Soul Across All Markets',
    'story-4-body': 'From Tokyo to the world. Language may be localized, but the Japanese aesthetic spirit is never diluted. Every market, every partner, every product must answer one question: Is this KEILANCE?',
    'story-4-accent': '"One soul across all markets"',
  },

  zh: {
    'nav-philosophy': 'Philosophy', 'nav-aesthetics': 'Aesthetics', 'nav-treatment': 'Treatment',
    'nav-products': 'Products', 'nav-salon': 'Salon', 'nav-contact': 'Contact',
    'hero-eyebrow': '专业身体焕白系统 — 东京',
    'hero-tagline': '专业身体焕白的艺术',
    'hero-sub':     '让身体的光彩，升华为艺术',
    'hero-scroll':  '探索',
    'e1-jp': '「身体，是被遗忘最久的奢侈品」',
    'e1-en': '身体，是被遗忘最久的奢侈品。',
    'e2-jp': '「我们不卖护肤品。我们卖信念」',
    'e2-en': '我们不卖护肤品。我们卖信念。',
    'e3-jp': '「我们的存在，是为了让你想起自己本来的美」',
    'e3-en': '我们的存在，是为了让你想起自己本来的美。',
    'phil-label': 'Our Philosophy', 'phil-title': 'Beauty Within Structure', 'phil-sub': '美学哲学四大支柱',
    'p1-en': 'Structure', 'p1-txt': '真正的美来自内在秩序。每一步骤、配比、空间设计都是深思熟虑的构造。我们反对"差不多"。',
    'p2-en': 'Precision', 'p2-txt': '模糊是对客户的不敬。我们在成分、手法、沟通上要求精确。精准即尊重。',
    'p3-en': 'Balance', 'p3-txt': '不过度也不不足。让肌肤感受到"被呵护"而非"被侵扰"。平衡即智慧。',
    'p4-en': 'Longevity', 'p4-txt': '不是一时感动，而是创造3个月后、3年后仍值得感激的选择。恒久即价值。',
    'manifesto-quote': '"让身体护理，成为一种值得被<br>认真对待的生活哲学。"',
    'manifesto-meta-label': '品牌使命',
    'manifesto-meta-text': '让身体护理，<br>成为一种值得被认真对待<br>的生活哲学',
    'origin-label': 'Brand Origin', 'origin-title': 'The Name<br><em>Keilance</em>',
    'origin-body': '每一个字母，都承载着对完美与创新的坚定承诺。',
    'kei-desc': '<strong>创始人 Kei 的灵魂</strong><br>体现对「极致之美」的追求。正如创始人之名所示，对美的无尽追问，是这个品牌的起点。',
    'lance-desc': '<strong>每位女性内在的光</strong><br>照亮每位女性内在美的光的象征。如兰花般，高贵、优雅，散发着独特的魅力。',
    'origin-frame-label': '如兰花般——高贵、优雅，<br>散发着属于自己的独特光芒。',
    'aes-label': 'Japanese Aesthetics', 'aes-title': '四种审美<br>之道', 'aes-sub': '日式身蕴美学 · 四维情感价值',
    'aes-body': '气韵蕴于全身，风骨胜于面容。<br>通过细致的呵护，成就超越时间的美的姿态。',
    'ma-romaji': 'Ma — 间 / 留白', 'ma-text': '刻意留白的艺术——沉默是身体与意识的对话。在那份宁静中，治愈得以栖居。',
    'wa-romaji': 'Wa — 和 / 和谐', 'wa-text': '力度、温度、节奏的和谐。从毛巾的温度到手法的收尾——细节处的气息成就品格。',
    'teinei-romaji': 'Teinei — 丁寧 / 细腻用心', 'teinei-text': '统一的压力、温度、节奏和谐，映照日本美学的均衡。对细节的关注，是最高形式的尊重。',
    'shizuka-romaji': 'Shizuka — 静 / 内心宁静', 'shizuka-text': '疗程结束后，客户带走的不仅是透亮的肌肤，还有深沉的宁静与自我归属感。这是KEILANCE的承诺。',
    'treat-label': 'Signature Treatment', 'treat-title': 'Hokkaido<br>Lactic Pelling', 'treat-name': '北海道乳酸全身焕白系统',
    'treat-body': '实现全球首个"全身焕白"概念，以北海道低温发酵乳酸为核心的独一无二身体疗程。竞争对手使用氨甲环酸或草本成分，而KEILANCE的北海道乳酸是原产地特有菌株的专利成分——无法复制。<br><br>作为AHA（α-羟基酸），它促进角质代谢，提亮肤色，并在细胞层面重建屏障功能。',
    'ingr-label': '5大焕白核心成分',
    'ingr-la-name': '天然乳酸 6%', 'ingr-la-note': '北海道来源 · 淡化黑色素',
    'ingr-ar-name': 'α-熊果苷', 'ingr-ar-note': '抑制酪氨酸酶 · 改善色斑',
    'ingr-vc-name': '维生素C衍生物', 'ingr-vc-note': '高渗透 · 防暗沉',
    'ingr-ha-name': '三重透明质酸', 'ingr-ha-note': '超低分子 · 深层滋润',
    'ingr-tx-name': '氨甲环酸 & APPS', 'ingr-tx-note': '从源头抑制黑色素合成',
    'treat-cta': '咨询疗程详情',
    'treat-frame-label': '北海道乳酸', 'treat-tag': '独家配方',
    'process-label': '疗程流程', 'process-title': '24小时焕白循环', 'process-subtitle': '9步焕白仪式',
    'step-1': '多效<br>洁肤凝胶', 'step-2': '天然乳酸<br>焕肤液', 'step-3': 'pH<br>中和液',
    'step-4': '焕白面膜<br>含米发酵液', 'step-5': '高浓度玻尿酸<br>精华', 'step-6': '维生素C<br>精华',
    'step-7': 'α-熊果苷<br>精华', 'step-8': '焕白保湿<br>身体乳', 'step-9': 'SPF防护<br>& 收尾',
    'feat-1-title': 'Pure Origin', 'feat-1-text': '由北海道气候与融雪水独有的低温发酵工艺生成。此菌株具有地域专属性，无法在其他地方复制。',
    'feat-2-title': 'Medical-Grade Precision', 'feat-2-text': '专业级浓度远超零售标准。作为全身治疗性应用系统开发。',
    'feat-3-title': 'Compounding Results', 'feat-3-text': '不是一次性提亮，而是随每次疗程叠加积累的系统。3个月、3年后仍令人感激的身体焕白体系。',
    'stat1-label': '年营业额', 'stat1-sub': 'Annual Revenue',
    'stat2-label': '认证合作沙龙数', 'stat2-sub': 'Certified Partner Salons',
    'stat3-label': '覆盖国家及地区', 'stat3-sub': 'Countries & Regions',
    'stat4-label': '沙龙网络目标', 'stat4-sub': 'Salon Network Vision',
    'prod-label': 'Product Ecosystem', 'prod-title': 'Four Pillars<br>of Care', 'prod-sub': '产品生态系统',
    'prod-body': '从专业沙龙疗程到居家护理的日常仪式。KEILANCE产品生态系统由四大支柱构成，支撑焕亮之旅的每个阶段。',
    'p1-cat': 'Professional', 'p1-subname': 'Salon Professional',
    'p1-desc': '沙龙专属全身焕白系统。9步骤，24小时焕白循环。专业浓度北海道乳酸。',
    'p2-cat': 'Home Care', 'p2-subname': '地中海イチジクシリーズ',
    'p2-desc': '法国格拉斯调香师调制的定制香氛。3天透亮。72小时保湿持续。',
    'p2-price': 'Home Care Line',
    'p3-cat': 'Medical Grade', 'p3-subname': 'Exosome Anti-Aging',
    'p3-desc': '72小时焕活。28天逆转。电穿孔技术直达真皮层2.0mm。',
    'p3-price': 'Medical Line',
    'p4-cat': 'Longevity', 'p4-subname': 'Long-term Wellness',
    'p4-desc': '以持久美学为目标的长寿健康护理。将美不视为一次性事件，而是持续的哲学。',
    'p4-price': 'Longevity Line',
    'ficus-label': 'Ficus Shining — Featured',
    'ficus-title': '将地中海阳光，<br><em>封存于肌肤</em>',
    'ficus-body': '由法国格拉斯顶级调香师精心调制的定制香氛。将地中海的阳光、清澈与无花果醇厚的香气浸润肌肤，带来无与伦比的居家护理体验。',
    'note-top-label': '前调', 'note-mid-label': '中调', 'note-last-label': '后调',
    // step details
    'step-1-detail': '温和去除肌肤表面污垢、皮脂与残留。最大化后续疗程渗透效率的关键第一步。',
    'step-2-detail': '将北海道低温发酵乳酸6%全身涂抹。温和溶解老旧角质，去除含黑色素的废旧细胞。',
    'step-3-detail': '酸性焕肤后将肌肤pH恢复至最佳值。最小化刺激，保护屏障功能。',
    'step-4-detail': '运用日本传统米发酵技术。配合氨甲环酸抑制黑色素生成，同时深层保湿。',
    'step-5-detail': '三种分子量透明质酸从表皮到真皮多层保湿。立即为焕肤后肌肤补充水分。',
    'step-6-detail': '高渗透维生素C衍生物中和氧化应激。促进胶原蛋白合成，防止暗沉。',
    'step-7-detail': '选择性抑制酪氨酸酶活性。淡化现有色斑，从源头阻断新黑色素生成。',
    'step-8-detail': '丰盈身体乳锁住活性成分。72小时持续保湿，最大限度延续疗程效果。',
    'step-9-detail': '保护疗程后敏感肌肤免受紫外线侵害。维持焕白效果并预防新色素沉着。',
    // before/after
    'ba-label': 'Results', 'ba-title': 'Visible Transformation', 'ba-before': 'Before', 'ba-after': 'After',
    // testimonials
    'test-label': 'Client Voices',
    'test-1-quote': '「仅三次疗程，肌肤就恢复了多年未见的透亮感。这不是护肤——这是蜕变。」',
    'test-1-cite': '— Y.M.，东京',
    'test-2-quote': '「每一步的用心都令人惊叹。你能感受到每一次触碰背后的哲学。」',
    'test-2-cite': '— Sarah L.，纽约',
    'test-3-quote': '「我在亚洲尝试过无数焕白疗程。没有任何一个能与KEILANCE的北海道乳酸系统相比。」',
    'test-3-cite': '— 陈薇，广州',
    'test-4-quote': '「不仅是效果——而是整个体验。那份宁静、精准，以及你带回家的从容。」',
    'test-4-cite': '— M.T.，大阪',
    'test-5-quote': '「半年后依然收到赞美。累积效果是真实的——肌肤持续在变好。」',
    'test-5-cite': '— Isabelle R.，巴黎',
    'spa-label': 'Spa Experience',
    'spa-title': '桧木水疗<br><em style="font-size:0.55em; opacity:0.5;">Hinoki Spa</em>',
    'spa1-en': '桧 / Hinoki', 'spa1-text': '日本桧木的芬芳，营造宁静与安神的空间',
    'spa2-en': '石 / Stone', 'spa2-text': '天然石材沉稳的质感，带来内在的安定',
    'spa3-en': '水 / Water', 'spa3-text': '潺潺流水声，静静净化身心',
    'spa4-en': '光 / Light', 'spa4-text': '柔和的光与留白，生成禅意与沉默之诗',
    'manifest-label': 'Brand Manifesto',
    'manifest-title': '六大誓言<br><span style="font-size:0.55em; opacity:0.5; font-style:italic;">Six Sacred Vows</span>',
    'vow1-en': 'Never Mass-Market', 'vow1-text': '稀缺性是品牌价值的一部分。大众化使品牌失去意义。排他性不是精英主义——而是诚信。',
    'vow2-en': 'Never Compete on Price', 'vow2-text': '价格战是品牌的自我否定。我们以价值取胜。价格本身就是标准的声明。',
    'vow3-en': 'Never Exaggerate Efficacy', 'vow3-text': '不做奇迹承诺。不制造焦虑。真正的功效用结果说话。我们赢得信任，不制造紧迫感。',
    'vow4-en': 'Never Compromise Ingredients', 'vow4-text': '北海道乳酸的纯度标准不可谈判。不因降低成本而妥协核心配方。成分即品牌。',
    'vow5-en': 'Never Lose the Japanese Soul', 'vow5-text': '语言可以本地化。但日本美学精神绝不稀释。所有市场，只有一个灵魂。',
    'vow6-en': 'Never Rush Expansion', 'vow6-text': '宁可慢而正确，不急而错误。每个市场、合作伙伴、产品线都必须回答：「这是KEILANCE吗？」若有迟疑——停止。',
    'salon-label': 'Salon Partnership', 'salon-title': 'Certified<br>Keilance Salons', 'salon-sub': '认证沙龙体系',
    'benefit1-title': '独家销售权', 'benefit1-text': '认证沙龙获得KEILANCE专业治疗系统的地区独家权利。不在零售渠道销售。不在连锁店销售。',
    'benefit2-title': '全面培训与认证', 'benefit2-text': 'KEILANCE技术、哲学与仪式的全面培训。由医学博士住吉周子医师监督的课程体系。',
    'benefit3-title': '品牌生态支持', 'benefit3-text': '营销材料、视觉标准、客户旅程设计。每个认证沙龙都不妥协地体现KEILANCE标准。',
    'salon-cta1': '咨询沙龙合作', 'salon-cta2': '了解疗程详情',
    'salon-cert-label': 'Certified Partner Salon', 'salon-cert-text': 'Certified Salon',
    'road-label': 'Strategic Vision',
    'road-title': '增长路线图<br><em style="font-size:0.5em; opacity:0.4; font-style:italic;">成長ロードマップ</em>',
    'phase1-marker': '现在', 'phase1-label': '核心沙龙 250家', 'phase1-desc': '日本与亚洲基础建立。代理商80% / 直营20%。',
    'phase2-marker': '3年后', 'phase2-label': '代理商 200家以上', 'phase2-desc': '中国与东南亚规模化。扩充居家护理产品线。',
    'phase3-marker': '5年后', 'phase3-label': '全亚洲稳定布局', 'phase3-desc': '开拓新加坡·迪拜·香港新市场。',
    'phase4-marker': '10年后', 'phase4-label': '全球品牌', 'phase4-desc': '进军欧洲。在健康领域确立品牌地位。',
    'contact-label': 'Contact', 'contact-title': '东京银座<br><em style="font-size:0.55em; opacity:0.6;">总部</em>',
    'c-hq-label': '总部', 'c-hq-value': '〒104-0061 东京都中央区银座7丁目14番15号 SK大厦4楼',
    'c-tel-label': '电话', 'c-tel-hours': '（工作日 9:00〜18:00）',
    'c-access-label': '交通', 'c-access-value': '东京地铁银座站步行2分钟 / 东银座站步行4分钟',
    'c-gen-label': '一般咨询', 'c-partner-label': '沙龙合作',
    'loc-title': 'Global Locations',
    'foot-tagline': 'Defined by Structure. Refined by Beauty.',
    'foot-brand': 'Advanced Luminosity & Body Radiance Systems.<br>日本起源 · 以北海道乳酸为核心成分<br>的专业身体焕白系统。<br><br>以亚洲为起点，覆盖19个国家和地区。',
    'foot-col-nav': 'Navigation', 'foot-col-prod': 'Products', 'foot-col-contact': 'Contact',
    'foot-col-medical': 'Medical Supervision', 'foot-medical-text': '医学博士<br>住吉周子医师<br>监督医师',
    'foot-col-markets': 'Markets', 'foot-copy': '© 2026 Kei.beauty株式会社 / KEILANCE. 版权所有。',
    // brand story
    'story-0-label': 'Chapter One', 'story-0-title': 'The Beginning', 'story-0-sub': 'Ginza, Tokyo — 2015',
    'story-0-body': '在银座的中心，创始人Kei提出了一个无人问津的问题——为什么世界将身体护理视为附属品？面部护理已成为艺术。身体护理仍是例行公事。这个空白，成为了KEILANCE的起点。',
    'story-0-accent': '「为什么身体是被遗忘最久的奢侈品？」',
    'story-1-label': 'Chapter Two', 'story-1-title': 'The Discovery', 'story-1-sub': 'Hokkaido, Japan',
    'story-1-body': '在北海道纯净的环境深处，独特的菌株通过低温发酵产生乳酸——这在地球上任何其他地方都无法复制。这成为了我们的核心：不是实验室产物，而是源自土地的专利成分。',
    'story-1-accent': '「北海道大地孕育的，独一无二的成分」',
    'story-2-label': 'Chapter Three', 'story-2-title': 'The Philosophy', 'story-2-sub': 'Structure. Precision. Balance. Longevity.',
    'story-2-body': '我们不卖护肤品。我们卖信念。每一个配方、每一个仪式、每一个空间都以同样的信念设计：身体护理值得被当作一种认真对待的生活哲学。',
    'story-2-accent': '「让身体护理，成为生活哲学」',
    'story-3-label': 'Chapter Four', 'story-3-title': 'The Proof', 'story-3-sub': 'Numbers Tell the Story',
    'story-3-stat1': '覆盖国家及地区', 'story-3-stat2': '认证沙龙', 'story-3-stat3': '年营业额',
    'story-4-label': 'Chapter Five', 'story-4-title': 'The Future', 'story-4-sub': 'One Soul Across All Markets',
    'story-4-body': '从东京到世界。语言可以本地化，但日本美学精神绝不稀释。每个市场、每个合作伙伴、每个产品都必须回答一个问题：这是KEILANCE吗？',
    'story-4-accent': '「所有市场，一个灵魂」',
  }
};

// ── Language Toggle ────────────────────────────────────────
const langBtns = document.querySelectorAll('.nav-lang button');
let currentLang = 'en';

function setLang(lang) {
  if (!T[lang]) return;
  currentLang = lang;

  // Update active button
  langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));

  // Update html lang attribute
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

  // Apply translations
  const t = T[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key in t) {
      const val = t[key];
      // Use innerHTML if value contains HTML tags, else textContent
      if (/<[a-z]/i.test(val)) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  });
}

langBtns.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));

// ── Theme Toggle (Dark / Brown Mode) ─────────────────────
const themeToggle = document.querySelector('.theme-toggle');
const iconLight = document.querySelector('.theme-icon-light');
const iconDark  = document.querySelector('.theme-icon-dark');

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (iconLight && iconDark) {
    iconLight.style.display = theme === 'dark' ? 'none' : '';
    iconDark.style.display  = theme === 'dark' ? '' : 'none';
  }
  try { localStorage.setItem('keilance-theme', theme); } catch(e) {}
}

// Load saved preference
const savedTheme = (() => { try { return localStorage.getItem('keilance-theme'); } catch(e) { return null; } })();
if (savedTheme) setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ── Mobile Menu ────────────────────────────────────────────
const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  function closeMobileMenu() {
    navLinks.classList.remove('mobile-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.contains('mobile-open');
    if (open) {
      closeMobileMenu();
    } else {
      navLinks.classList.add('mobile-open');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    }
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileMenu));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('mobile-open')) closeMobileMenu();
  });
}

// ── Smooth scroll ──────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── Parallax hero (scroll-based fade + vertical shift) ────
const heroContent  = document.querySelector('.hero-content');
const heroJpAccent = document.querySelector('.hero-jp-accent');
window.addEventListener('scroll', () => {
  if (!heroContent) return;
  const y = window.scrollY;
  // Use CSS custom property for scroll offset so it doesn't conflict with mouse parallax
  heroContent.style.setProperty('--scroll-y', y * 0.2 + 'px');
  heroContent.style.opacity = Math.max(0, 1 - y / 600);
  if (heroJpAccent) {
    heroJpAccent.style.setProperty('--scroll-y', y * 0.15 + 'px');
  }
}, { passive: true });

// ── Init: set English as default ──────────────────────────
setLang('en');

// ══════════════════════════════════════════════════════════════
// FEATURE 1: Scroll Progress Bar
// ══════════════════════════════════════════════════════════════
const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0) scrollProgress.style.width = (window.scrollY / h * 100) + '%';
  }, { passive: true });
}

// ══════════════════════════════════════════════════════════════
// FEATURE 2: Hero Enhancements
// ══════════════════════════════════════════════════════════════

// -- Staggered text reveals (Aman-paced: slower, more deliberate) --
setTimeout(() => document.querySelector('.hero-eyebrow')?.classList.add('hero-visible'), 500);
setTimeout(() => document.querySelector('.hero-title')?.classList.add('hero-visible'), 900);
setTimeout(() => document.querySelector('.hero-divider')?.classList.add('hero-visible'), 1400);
setTimeout(() => document.querySelector('.hero-tagline')?.classList.add('hero-visible'), 1800);
setTimeout(() => document.querySelector('.hero-jp-sub')?.classList.add('hero-visible'), 2200);

// -- Canvas particle system --
(function initHeroParticles() {
  const canvas = document.querySelector('.hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animId = null;
  let heroVisible = true;
  const particles = [];
  const PARTICLE_COUNT = 45;

  function resize() {
    const hero = canvas.closest('.hero');
    if (!hero) return;
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const warmColors = [
    'rgba(184,160,128,0.3)',
    'rgba(200,180,152,0.25)',
    'rgba(200,196,188,0.2)',
    'rgba(226,224,218,0.2)',
    'rgba(184,160,128,0.15)'
  ];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.5,
      speed: Math.random() * 0.3 + 0.1,
      phase: Math.random() * Math.PI * 2,
      freq: Math.random() * 0.008 + 0.003,
      color: warmColors[Math.floor(Math.random() * warmColors.length)]
    });
  }

  function animate() {
    if (!heroVisible) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.y -= p.speed;
      p.x += Math.sin(p.phase) * 0.3;
      p.phase += p.freq;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    animId = requestAnimationFrame(animate);
  }

  const heroEl = document.querySelector('.hero');
  const heroObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      heroVisible = entry.isIntersecting;
      if (heroVisible && !animId) animate();
      if (!heroVisible && animId) { cancelAnimationFrame(animId); animId = null; }
    });
  }, { threshold: 0 });
  if (heroEl) heroObs.observe(heroEl);
  animate();
})();

// ══════════════════════════════════════════════════════════════
// FEATURE 3: Treatment Process Interactive
// ══════════════════════════════════════════════════════════════
(function initProcessSteps() {
  const processSection = document.querySelector('.treatment-process');
  if (!processSection) return;
  const steps = processSection.querySelectorAll('.process-step');
  const lineTrack = processSection.querySelector('.process-line-track');

  // Accordion
  steps.forEach(step => {
    step.addEventListener('click', () => {
      const isActive = step.classList.contains('step-active');
      steps.forEach(s => s.classList.remove('step-active'));
      if (!isActive) step.classList.add('step-active');
    });
  });

  // Animate connecting line + stagger entrance
  const processObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (lineTrack) lineTrack.classList.add('animated');
        steps.forEach((step, i) => {
          setTimeout(() => step.classList.add('step-revealed'), i * 80);
        });
        processObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  processObs.observe(processSection);
})();

// ══════════════════════════════════════════════════════════════
// FEATURE 4: Products Horizontal Carousel
// ══════════════════════════════════════════════════════════════
(function initProductsCarousel() {
  const grid = document.querySelector('.products-grid');
  if (!grid) return;
  const cards = grid.querySelectorAll('.product-card');
  const dotsContainer = document.querySelector('.carousel-dots');
  const arrowLeft = document.querySelector('.carousel-arrow-left');
  const arrowRight = document.querySelector('.carousel-arrow-right');
  if (!dotsContainer) return;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to product ' + (i + 1));
    dot.addEventListener('click', () => {
      cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll('.carousel-dot');

  function updateDots() {
    const scrollLeft = grid.scrollLeft;
    const cardWidth = cards[0].offsetWidth + 2;
    const idx = Math.round(scrollLeft / cardWidth);
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }
  grid.addEventListener('scroll', updateDots, { passive: true });

  // Arrows
  if (arrowLeft) arrowLeft.addEventListener('click', () => {
    const cardWidth = cards[0].offsetWidth + 2;
    grid.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  });
  if (arrowRight) arrowRight.addEventListener('click', () => {
    const cardWidth = cards[0].offsetWidth + 2;
    grid.scrollBy({ left: cardWidth, behavior: 'smooth' });
  });

  // Drag-to-scroll with momentum
  let isDragging = false, startX = 0, scrollStart = 0, velX = 0, lastX = 0, lastT = 0;

  function onDown(e) {
    isDragging = true;
    grid.classList.add('dragging');
    startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    scrollStart = grid.scrollLeft;
    velX = 0;
    lastX = startX;
    lastT = Date.now();
  }
  function onMove(e) {
    if (!isDragging) return;
    const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    const diff = startX - x;
    grid.scrollLeft = scrollStart + diff;
    const now = Date.now();
    const dt = now - lastT;
    if (dt > 0) velX = (lastX - x) / dt;
    lastX = x;
    lastT = now;
  }
  function onUp() {
    if (!isDragging) return;
    isDragging = false;
    grid.classList.remove('dragging');
    // Momentum
    const momentum = velX * 150;
    grid.scrollBy({ left: momentum, behavior: 'smooth' });
  }

  grid.addEventListener('mousedown', onDown);
  grid.addEventListener('mousemove', onMove);
  grid.addEventListener('mouseup', onUp);
  grid.addEventListener('mouseleave', onUp);
  grid.addEventListener('touchstart', onDown, { passive: true });
  grid.addEventListener('touchmove', onMove, { passive: true });
  grid.addEventListener('touchend', onUp);

  // Prevent click on drag
  grid.addEventListener('click', e => {
    if (Math.abs(velX) > 0.2) e.preventDefault();
  }, true);
})();

// ══════════════════════════════════════════════════════════════
// FEATURE 5: Fragrance Notes Pyramid Entrance
// ══════════════════════════════════════════════════════════════
(function initPyramid() {
  const layers = document.querySelectorAll('.pyramid-layer');
  if (!layers.length) return;
  const ficusSection = document.querySelector('.ficus-detail');
  if (!ficusSection) return;

  const pyramidObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Bottom-to-top stagger: last first, top last
        const reversed = Array.from(layers).reverse();
        reversed.forEach((layer, i) => {
          setTimeout(() => layer.classList.add('pyramid-revealed'), i * 200);
        });
        pyramidObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  pyramidObs.observe(ficusSection);
})();

// ══════════════════════════════════════════════════════════════
// FEATURE 6: Before/After Slider
// ══════════════════════════════════════════════════════════════
(function initBeforeAfter() {
  const container = document.querySelector('.ba-compare');
  if (!container) return;
  const slider = container.querySelector('.ba-slider');
  const beforeSide = container.querySelector('.ba-before-side');
  if (!slider || !beforeSide) return;

  let isDragging = false;

  function setPosition(x) {
    const rect = container.getBoundingClientRect();
    let pct = ((x - rect.left) / rect.width) * 100;
    pct = Math.max(5, Math.min(95, pct));
    slider.style.left = pct + '%';
    beforeSide.style.width = pct + '%';
  }

  function onDown(e) {
    isDragging = true;
    e.preventDefault();
  }
  function onMove(e) {
    if (!isDragging) return;
    const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    setPosition(x);
  }
  function onUp() { isDragging = false; }

  slider.addEventListener('mousedown', onDown);
  slider.addEventListener('touchstart', onDown, { passive: false });
  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('mouseup', onUp);
  window.addEventListener('touchend', onUp);
})();

// ══════════════════════════════════════════════════════════════
// FEATURE 7: Testimonial Carousel
// ══════════════════════════════════════════════════════════════
(function initTestimonials() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.querySelector('.testimonial-dots');
  if (!track || slides.length === 0 || !dotsContainer) return;

  let current = 0;
  let interval = null;
  const INTERVAL_MS = 5000;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll('.testimonial-dot');

  // Crossfade mode: use opacity, not translateX
  slides[0].classList.add('active');

  function goTo(idx) {
    slides[current].classList.remove('active');
    current = idx % slides.length;
    slides[current].classList.add('active');
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function startAuto() {
    stopAuto();
    interval = setInterval(next, INTERVAL_MS);
  }
  function stopAuto() {
    if (interval) { clearInterval(interval); interval = null; }
  }

  const section = document.querySelector('.testimonials');
  if (section) {
    section.addEventListener('mouseenter', stopAuto);
    section.addEventListener('mouseleave', startAuto);
  }

  startAuto();
})();

// ══════════════════════════════════════════════════════════════
// FEATURE 8: Micro-Interactions
// ══════════════════════════════════════════════════════════════
const isDesktop = window.matchMedia('(pointer: fine)').matches;

// -- Magnetic Buttons --
if (isDesktop) {
  const magneticEls = document.querySelectorAll('.btn-primary, .btn-secondary, .treatment-cta');
  magneticEls.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = 100;
      if (dist < radius) {
        const pull = (1 - dist / radius) * 8;
        const tx = (dx / dist) * pull || 0;
        const ty = (dy / dist) * pull || 0;
        el.style.transform = 'translate(' + tx + 'px, ' + ty + 'px)';
      }
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.transition = 'transform 0.4s ease';
      setTimeout(() => { el.style.transition = ''; }, 400);
    });
  });

  // -- Card Tilt --
  const tiltEls = document.querySelectorAll('.product-card, .aesthetic-card');
  tiltEls.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = 'perspective(600px) rotateX(' + (-y * 3) + 'deg) rotateY(' + (x * 3) + 'deg)';
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.transition = 'transform 0.5s ease';
      setTimeout(() => { el.style.transition = ''; }, 500);
    });
  });
}

// ══════════════════════════════════════════════════════════════
// BRAND STORY — Apple-style scroll-driven chapters
// ══════════════════════════════════════════════════════════════
const storySection = document.querySelector('.brand-story');
if (storySection) {
  const scrollSpace = storySection.querySelector('.story-scroll-space');
  const chapters = storySection.querySelectorAll('.story-chapter');
  const dots = storySection.querySelectorAll('.story-dot');
  const counterEl = storySection.querySelector('.story-counter-current');
  const bgChar = storySection.querySelector('.story-bg-char');
  const totalChapters = chapters.length;
  const bgChars = ['始', '酸', '哲', '証', '未'];
  let currentChapter = 0;
  let storyStatsAnimated = false;

  function setChapter(idx) {
    if (idx === currentChapter && chapters[idx].classList.contains('active')) return;
    chapters.forEach((ch, i) => {
      ch.classList.remove('active', 'exit-up');
      if (i < idx) ch.classList.add('exit-up');
    });
    chapters[idx].classList.add('active');
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    if (counterEl) counterEl.textContent = String(idx + 1).padStart(2, '0');
    if (bgChar) bgChar.textContent = bgChars[idx] || '';
    currentChapter = idx;

    // Animate stats on chapter 3
    if (idx === 3 && !storyStatsAnimated) {
      storyStatsAnimated = true;
      storySection.querySelectorAll('.story-stat-num[data-target]').forEach(el => {
        const target = parseFloat(el.dataset.target);
        const start = performance.now();
        const duration = 2000;
        const isFloat = target % 1 !== 0;
        (function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = isFloat ? (e * target).toFixed(1) : Math.round(e * target);
          if (p < 1) requestAnimationFrame(tick);
        })(start);
      });
    }
  }

  // Scroll-driven chapter switching
  window.addEventListener('scroll', () => {
    const rect = scrollSpace.getBoundingClientRect();
    const sectionTop = -rect.top;
    const sectionHeight = scrollSpace.offsetHeight - window.innerHeight;
    if (sectionTop < 0 || sectionTop > sectionHeight) return;
    const progress = sectionTop / sectionHeight;
    const idx = Math.min(Math.floor(progress * totalChapters), totalChapters - 1);
    setChapter(idx);
  }, { passive: true });

  // Click on dots to navigate
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.chapter);
      const sectionTop = storySection.offsetTop;
      const sectionHeight = scrollSpace.offsetHeight - window.innerHeight;
      const targetScroll = sectionTop + (idx / totalChapters) * sectionHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    });
  });
}

// ── Re-apply translations after DOM injection ──────────────
setLang(currentLang);

// ══════════════════════════════════════════════════════════════
// FEATURE: Page Preloader
// ══════════════════════════════════════════════════════════════
// Dismiss preloader — with safety timeout in case 'load' is delayed
function dismissPreloader() {
  const preloader = document.querySelector('.preloader');
  if (!preloader || preloader.dataset.dismissed) return;
  preloader.dataset.dismissed = '1';
  setTimeout(() => preloader.classList.add('loaded'), 400);
  setTimeout(() => { preloader.style.display = 'none'; }, 1200);
}

window.addEventListener('load', () => {
  dismissPreloader();

  // Nav stagger entrance
  const navLogo = document.querySelector('.nav-logo');
  const navLinks = document.querySelectorAll('.nav-links a');
  const navLang = document.querySelector('.nav-lang');
  const navTheme = document.querySelector('.theme-toggle');

  const navEls = [navLogo, ...navLinks, navLang, navTheme].filter(Boolean);
  navEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-8px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Start after preloader fades
  setTimeout(() => {
    navEls.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 80);
    });
  }, 800);
});

// Safety: dismiss preloader after 5s even if 'load' hasn't fired
setTimeout(dismissPreloader, 5000);

// ══════════════════════════════════════════════════════════════
// FEATURE: Back to Top Button
// ══════════════════════════════════════════════════════════════
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ══════════════════════════════════════════════════════════════
// FEATURE: Active Nav Section Highlighting
// ══════════════════════════════════════════════════════════════
(function initActiveNav() {
  // Only run on homepage
  const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
  if (!isHome) return;

  const navAnchors = document.querySelectorAll('.nav-links a');
  if (!navAnchors.length) return;

  // Map page URLs to section IDs on the homepage
  const linkToSection = {
    'philosophy.html': 'philosophy',
    'aesthetics.html': 'aesthetics',
    'treatment.html': 'treatment',
    'products.html': 'products',
    'salon.html': 'salon',
    'contact.html': 'contact',
  };

  // Build ordered list of sections
  const entries = [];
  navAnchors.forEach(a => {
    const href = a.getAttribute('href');
    const sectionId = linkToSection[href];
    if (sectionId) {
      const section = document.getElementById(sectionId);
      if (section) entries.push({ anchor: a, section: section, id: sectionId });
    }
  });
  if (!entries.length) return;

  let ticking = false;
  function updateActiveNav() {
    const scrollY = window.scrollY;
    const offset = 120;
    let currentEntry = entries[0];

    for (const entry of entries) {
      if (entry.section.offsetTop - offset <= scrollY) {
        currentEntry = entry;
      }
    }

    // If near bottom of page, activate last nav item
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 100) {
      currentEntry = entries[entries.length - 1];
    }

    navAnchors.forEach(a => a.classList.remove('nav-active'));
    if (currentEntry) currentEntry.anchor.classList.add('nav-active');
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateActiveNav);
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  updateActiveNav();
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Lenis Smooth Scroll
// ══════════════════════════════════════════════════════════════
(function initLenis() {
  if (typeof Lenis === 'undefined') {
    // Retry once Lenis loads
    window.addEventListener('load', () => {
      if (typeof Lenis !== 'undefined') startLenis();
    });
    return;
  }
  startLenis();
  function startLenis() {
    const lenis = new Lenis({
      duration: 1.6,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    // Make anchors work with smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });
  }
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Atmospheric Floating Particles
// ══════════════════════════════════════════════════════════════
(function initAtmosphere() {
  const container = document.getElementById('atmosphere');
  if (!container) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'atmosphere-particle';
    const size = 1.5 + Math.random() * 2.5;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (15 + Math.random() * 25) + 's';
    p.style.animationDelay = (Math.random() * 20) + 's';
    container.appendChild(p);
  }
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Timeline Drag Scroll
// ══════════════════════════════════════════════════════════════
(function initTimelineDrag() {
  const wrapper = document.querySelector('.timeline-track-wrapper');
  if (!wrapper) return;

  let isDown = false, startX, scrollLeft;

  wrapper.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX - wrapper.offsetLeft;
    scrollLeft = wrapper.scrollLeft;
  });
  wrapper.addEventListener('mouseleave', () => { isDown = false; });
  wrapper.addEventListener('mouseup', () => { isDown = false; });
  wrapper.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - wrapper.offsetLeft;
    wrapper.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });

  // Observe timeline nodes for reveal
  const nodes = wrapper.querySelectorAll('.timeline-node');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, root: null });
  nodes.forEach(n => obs.observe(n));
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Re-observe new reveal elements
// ══════════════════════════════════════════════════════════════
document.querySelectorAll('.brand-timeline .reveal, .global-presence .reveal, .ficus-standalone .reveal').forEach(el => {
  revealObserver.observe(el);
});

// ══════════════════════════════════════════════════════════════
// LUXURY: World Map Entrance Animation + Interactive Features
// ══════════════════════════════════════════════════════════════
(function initWorldMap() {
  const wrap = document.querySelector('.world-map-wrap');
  if (!wrap) return;

  const svg = wrap.querySelector('.world-map-svg');
  const locs = wrap.querySelectorAll('.map-loc');
  const arcs = wrap.querySelectorAll('.map-arcs path');
  const dots = wrap.querySelectorAll('.map-land-dot');

  // ── City data for rich tooltips ──────────────────────────
  const cityData = {
    'Tokyo (HQ)':  { status: 'Headquarters', detail: 'Global R&D Center', year: '2019' },
    'Guangzhou':    { status: 'Active', detail: 'South China Hub', year: '2021' },
    'Seoul':        { status: 'Active', detail: 'K-Beauty Partnership', year: '2022' },
    'Taiwan':       { status: 'Active', detail: 'Greater China Market', year: '2022' },
    'Hong Kong':    { status: 'Active', detail: 'Asia-Pacific Trading', year: '2021' },
    'Vietnam':      { status: 'Active', detail: 'Southeast Asia Growth', year: '2023' },
    'Thailand':     { status: 'Active', detail: 'Wellness Tourism Hub', year: '2023' },
    'Philippines':  { status: 'Active', detail: 'Island Beauty Market', year: '2024' },
    'Malaysia':     { status: 'Active', detail: 'Halal Beauty Division', year: '2023' },
    'Singapore':    { status: 'Active', detail: 'SEA Flagship Salon', year: '2022' },
    'Indonesia':    { status: 'Active', detail: 'Archipelago Network', year: '2024' },
    'New York':     { status: 'Coming 2027', detail: 'North America Debut', year: '' },
    'Los Angeles':  { status: 'Coming 2028', detail: 'West Coast Salon', year: '' },
    'Toronto':      { status: 'Coming 2028', detail: 'Canadian Expansion', year: '' },
    'London':       { status: 'Coming 2027', detail: 'European Flagship', year: '' },
    'Australia':    { status: 'Coming 2028', detail: 'Oceania Market', year: '' },
  };

  // ── Create HTML tooltip element ──────────────────────────
  const tooltip = document.createElement('div');
  tooltip.className = 'map-tooltip-card';
  tooltip.innerHTML = `
    <div class="map-tooltip-city"></div>
    <div class="map-tooltip-detail"></div>
    <div class="map-tooltip-status"></div>
  `;
  wrap.style.position = 'relative';
  wrap.appendChild(tooltip);

  // ── Tooltip show/hide on location hover ──────────────────
  locs.forEach(loc => {
    loc.addEventListener('mouseenter', function(e) {
      const city = this.getAttribute('data-city');
      const data = cityData[city] || { status: '', detail: '', year: '' };
      const core = this.querySelector('.loc-core');
      const cx = parseFloat(core.getAttribute('cx'));
      const cy = parseFloat(core.getAttribute('cy'));

      // Convert SVG coords to screen position
      const pt = svg.createSVGPoint();
      pt.x = cx; pt.y = cy;
      const screenPt = pt.matrixTransform(svg.getScreenCTM());
      const wrapRect = wrap.getBoundingClientRect();

      tooltip.querySelector('.map-tooltip-city').textContent = city.toUpperCase();
      tooltip.querySelector('.map-tooltip-detail').textContent = data.detail;
      const statusEl = tooltip.querySelector('.map-tooltip-status');
      statusEl.textContent = data.year ? `${data.status} · Est. ${data.year}` : data.status;
      statusEl.className = 'map-tooltip-status' + (data.status.startsWith('Coming') ? ' coming' : '');

      tooltip.style.left = (screenPt.x - wrapRect.left) + 'px';
      tooltip.style.top = (screenPt.y - wrapRect.top - 12) + 'px';
      tooltip.classList.add('visible');
    });

    loc.addEventListener('mouseleave', function() {
      tooltip.classList.remove('visible');
    });
  });

  // ── Cursor proximity glow on land dots ───────────────────
  // Pre-compute dot positions for performance
  const dotPositions = [];
  dots.forEach(dot => {
    dotPositions.push({
      el: dot,
      cx: parseFloat(dot.getAttribute('cx')),
      cy: parseFloat(dot.getAttribute('cy'))
    });
  });

  const GLOW_RADIUS = 3.5; // SVG units
  let rafId = null;
  let svgMouseX = -100, svgMouseY = -100;

  svg.addEventListener('mousemove', function(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgPt = pt.matrixTransform(svg.getScreenCTM().inverse());
    svgMouseX = svgPt.x;
    svgMouseY = svgPt.y;

    if (!rafId) {
      rafId = requestAnimationFrame(updateDotGlow);
    }
  });

  svg.addEventListener('mouseleave', function() {
    svgMouseX = -100;
    svgMouseY = -100;
    if (!rafId) rafId = requestAnimationFrame(updateDotGlow);
  });

  function updateDotGlow() {
    rafId = null;
    const rSq = GLOW_RADIUS * GLOW_RADIUS;
    for (let i = 0; i < dotPositions.length; i++) {
      const d = dotPositions[i];
      const dx = d.cx - svgMouseX;
      const dy = d.cy - svgMouseY;
      const distSq = dx * dx + dy * dy;
      if (distSq < rSq) {
        const t = 1 - Math.sqrt(distSq) / GLOW_RADIUS;
        const brightness = 0.08 + t * 0.35;
        d.el.style.fill = `rgba(200, 180, 152, ${brightness})`;
      } else {
        d.el.style.fill = '';
      }
    }
  }

  // ── Traveling light particles on arcs ────────────────────
  function createArcParticles() {
    const ns = 'http://www.w3.org/2000/svg';
    const arcGroup = svg.querySelector('.map-arcs');

    arcs.forEach((arc, i) => {
      const len = arc.getTotalLength();
      if (len < 1) return;

      // Create glowing particle
      const particle = document.createElementNS(ns, 'circle');
      particle.setAttribute('r', '0.18');
      particle.setAttribute('fill', '#C8B498');
      particle.setAttribute('filter', 'url(#softGlow)');
      particle.setAttribute('opacity', '0');
      particle.classList.add('arc-particle');
      arcGroup.parentNode.appendChild(particle);

      // Create trailing glow
      const trail = document.createElementNS(ns, 'circle');
      trail.setAttribute('r', '0.5');
      trail.setAttribute('fill', 'url(#locGlow)');
      trail.setAttribute('opacity', '0');
      trail.classList.add('arc-particle-trail');
      arcGroup.parentNode.insertBefore(trail, particle);

      // Animate with staggered delays and varying speeds
      const duration = 3000 + len * 400;
      const delay = i * 600 + Math.random() * 2000;
      const repeatDelay = 4000 + Math.random() * 6000;

      function animateParticle() {
        particle.setAttribute('opacity', '0');
        trail.setAttribute('opacity', '0');

        const start = performance.now() + delay;

        function tick(now) {
          const elapsed = now - start;
          if (elapsed < 0) { requestAnimationFrame(tick); return; }

          const progress = elapsed / duration;
          if (progress > 1) {
            particle.setAttribute('opacity', '0');
            trail.setAttribute('opacity', '0');
            setTimeout(animateParticle, repeatDelay);
            return;
          }

          const pt = arc.getPointAtLength(progress * len);
          particle.setAttribute('cx', pt.x);
          particle.setAttribute('cy', pt.y);
          trail.setAttribute('cx', pt.x);
          trail.setAttribute('cy', pt.y);

          // Fade in/out at ends
          const fade = progress < 0.1 ? progress / 0.1
                     : progress > 0.85 ? (1 - progress) / 0.15
                     : 1;
          particle.setAttribute('opacity', fade * 0.9);
          trail.setAttribute('opacity', fade * 0.4);

          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }

      // Start after entrance animation completes
      setTimeout(animateParticle, 2500);
    });
  }

  // ── Set initial states ───────────────────────────────────
  locs.forEach(loc => {
    loc.style.opacity = '0';
    loc.style.transform = 'scale(0)';
    loc.style.transformOrigin = 'center';
    loc.style.transformBox = 'fill-box';
    loc.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });

  arcs.forEach(arc => {
    const len = arc.getTotalLength();
    arc.style.strokeDasharray = len;
    arc.style.strokeDashoffset = len;
  });

  dots.forEach(dot => {
    dot.style.opacity = '0';
    dot.style.transition = 'opacity 1.2s ease, fill 0.6s ease';
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Phase 1: Land dots fade in
      dots.forEach((dot, i) => {
        setTimeout(() => { dot.style.opacity = '1'; }, i * 2);
      });

      // Phase 2: Connection arcs draw in (after dots)
      setTimeout(() => {
        arcs.forEach((arc, i) => {
          setTimeout(() => {
            arc.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            arc.style.strokeDashoffset = '0';
          }, i * 80);
        });
      }, 600);

      // Phase 3: Location markers pop in (after arcs start)
      setTimeout(() => {
        locs.forEach((loc, i) => {
          setTimeout(() => {
            loc.style.opacity = '1';
            loc.style.transform = 'scale(1)';
          }, i * 60);
        });
      }, 900);

      // Phase 4: Start traveling particles after entrance
      createArcParticles();

      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  obs.observe(wrap);
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Word-by-Word Text Reveal
// ══════════════════════════════════════════════════════════════
(function initWordReveal() {
  const titles = document.querySelectorAll('.section-title-display');
  titles.forEach(title => {
    if (title.querySelector('.word-reveal')) return;

    // Walk text nodes only — leaves <br>, <em>, <span> etc. intact
    let wordIndex = 0;
    function processNode(node) {
      if (node.nodeType === 3) {
        const text = node.textContent;
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'word-reveal';
            span.style.transitionDelay = (wordIndex * 0.1) + 's';
            span.textContent = part;
            wordIndex++;
            frag.appendChild(span);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        Array.from(node.childNodes).forEach(child => processNode(child));
      }
    }
    processNode(title);
    title.classList.add('word-reveal-container');
  });

  // Observe containers
  const wordObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('words-visible');
        wordObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.word-reveal-container').forEach(el => wordObs.observe(el));
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Parallax Kanji Backgrounds
// ══════════════════════════════════════════════════════════════
(function initParallaxKanji() {
  const kanjiEls = document.querySelectorAll('.philosophy-bg-char, .hero-jp-accent, .story-bg-char, .testimonials-watermark');
  if (!kanjiEls.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  function updateParallax() {
    const scrollY = window.scrollY;
    kanjiEls.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      const sectionTop = rect.top + scrollY;
      const offset = (scrollY - sectionTop) * 0.15;
      el.style.transform = `translateY(calc(-50% + ${offset}px))`;
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Horizontal Scroll Products (横スクロール製品)
// ══════════════════════════════════════════════════════════════
(function initHorizontalProducts() {
  const section = document.querySelector('.products');
  const grid = document.querySelector('.products-grid');
  if (!section || !grid) return;

  // Calculate how much horizontal scroll we need
  function getScrollWidth() {
    return grid.scrollWidth - window.innerWidth + 200;
  }

  let ticking = false;
  function updateHorizontalScroll() {
    const rect = section.getBoundingClientRect();
    const sectionHeight = section.offsetHeight;
    // Delay the start so products are fully visible first, then scroll
    const rawProgress = -rect.top / (sectionHeight - window.innerHeight);
    // Start horizontal movement only after 15% of vertical scroll (gives time to see cards)
    const progress = Math.max(0, Math.min(1, (rawProgress - 0.15) / 0.85));
    const translateX = -progress * getScrollWidth();
    grid.style.transform = `translateX(${translateX}px)`;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHorizontalScroll);
      ticking = true;
    }
  }, { passive: true });
})();

// (Testimonial crossfade now handled in main initTestimonials above)

// ══════════════════════════════════════════════════════════════
// LUXURY: Scroll-Driven Process Line (プロセス線連動)
// ══════════════════════════════════════════════════════════════
(function initScrollProcessLine() {
  const track = document.querySelector('.process-line-track');
  const fill = document.querySelector('.process-line-fill');
  const steps = document.querySelectorAll('.process-step');
  if (!track || !fill || !steps.length) return;

  // Remove the old animated class behavior
  track.classList.remove('animated');

  let ticking = false;
  function updateProcessLine() {
    const rect = track.parentElement.getBoundingClientRect();
    const viewH = window.innerHeight;
    const progress = Math.max(0, Math.min(1, (viewH - rect.top) / (rect.height + viewH * 0.5)));
    fill.style.width = (progress * 100) + '%';

    // Activate steps based on progress
    const stepProgress = progress * steps.length;
    steps.forEach((step, i) => {
      step.classList.toggle('step-visible', i < stepProgress);
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateProcessLine);
      ticking = true;
    }
  }, { passive: true });
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Theme Fade Overlay (ダークモード フェード)
// ══════════════════════════════════════════════════════════════
(function initThemeFade() {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'theme-fade-overlay';
  document.body.appendChild(overlay);

  // Find the theme toggle button
  const toggleBtn = document.querySelector('.theme-toggle');
  if (!toggleBtn) return;

  // Clone and replace to remove old click listeners
  const newBtn = toggleBtn.cloneNode(true);
  toggleBtn.parentNode.replaceChild(newBtn, toggleBtn);

  newBtn.addEventListener('click', () => {
    // Start fade
    overlay.classList.add('fading');

    setTimeout(() => {
      // Toggle theme at peak of fade
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);

      // Update icon visibility
      const lightIcon = newBtn.querySelector('.theme-icon-light');
      const darkIcon = newBtn.querySelector('.theme-icon-dark');
      if (lightIcon && darkIcon) {
        lightIcon.style.display = next === 'dark' ? 'none' : '';
        darkIcon.style.display = next === 'dark' ? '' : 'none';
      }
    }, 350);

    setTimeout(() => {
      overlay.classList.remove('fading');
    }, 750);
  });
})();

// ══════════════════════════════════════════════════════════════
// LUXURY: Scroll Velocity Blur (スクロール速度ブラー)
// ══════════════════════════════════════════════════════════════
// Scroll blur disabled — was distracting

// ══════════════════════════════════════════════════════════════
// LUXURY: CTA Gold Flash (CTA金色発光)
// ══════════════════════════════════════════════════════════════
(function initCtaFlash() {
  document.querySelectorAll('.btn-primary, .treatment-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.remove('flash');
      // Force reflow to restart animation
      void btn.offsetWidth;
      btn.classList.add('flash');
      setTimeout(() => btn.classList.remove('flash'), 500);
    });
  });
})();

// ══════════════════════════════════════════════════════════════
// AMBIENT SOUND TOGGLE
// ══════════════════════════════════════════════════════════════
(function initAmbientSound() {
  const btn = document.querySelector('.ambient-sound-toggle');
  const audio = document.getElementById('ambient-audio');
  if (!btn || !audio) return;

  const onIcon = btn.querySelector('.sound-on-icon');
  const offIcon = btn.querySelector('.sound-off-icon');
  audio.volume = 0.15;

  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => {
        btn.classList.add('playing');
        if (onIcon) onIcon.style.display = '';
        if (offIcon) offIcon.style.display = 'none';
      }).catch(() => {});
    } else {
      audio.pause();
      btn.classList.remove('playing');
      if (onIcon) onIcon.style.display = 'none';
      if (offIcon) offIcon.style.display = '';
    }
  });
})();

// ══════════════════════════════════════════════════════════════
// SALON LOCATOR — Filter buttons
// ══════════════════════════════════════════════════════════════
(function initSalonLocator() {
  const filters = document.querySelectorAll('.locator-filter');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
    });
  });
})();

// ══════════════════════════════════════════════════════════════
// PWA — Register Service Worker
// ══════════════════════════════════════════════════════════════
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
