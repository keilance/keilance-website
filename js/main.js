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
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Counter Animation ─────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  const start    = performance.now();
  const isFloat  = target % 1 !== 0;
  const update   = time => {
    const p = Math.min((time - start) / duration, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = isFloat ? (e * target).toFixed(1) : Math.round(e * target);
    if (p < 1) requestAnimationFrame(update);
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
    'phil-label': 'ブランド哲学',
    'phil-title': '構造の中に美がある',
    'phil-sub':   '美的哲学の四柱',
    'p1-en': '構造',
    'p1-txt': '真の美は内なる秩序から。すべての工程・成分・空間デザインは深く考えられた構造。私たちは「差不多」に反対する。',
    'p2-en': '精緻',
    'p2-txt': '曖昧さは顧客への不敬。成分・手法・コミュニケーション、すべてに精確さを求める。精准即尊重。',
    'p3-en': '均衡',
    'p3-txt': '過ぎず足りず。肌が「ケアされている」と感じ、「侵害されている」とは感じさせない。平衡即智慧。',
    'p4-en': '恒久',
    'p4-txt': '一時の感動ではなく、3ヶ月後・3年後も感謝される選択を作る。恒久即価値。',
    'manifesto-quote': '"身体護理を、真剣に向き合うべき<br>生活哲学へ。"',
    'manifesto-meta-label': 'ブランドミッション',
    'manifesto-meta-text': '让身体护理，<br>成为一种值得被认真对待<br>的生活哲学',
    // origin
    'origin-label': 'ブランドの起源',
    'origin-title': 'KEILANCEという名前<br><em>の由来</em>',
    'origin-body':  '一文字一文字に、完璧と革新への揺るぎない想いが込められている。',
    'kei-desc': '<strong>創業者 Kei の魂</strong><br>「究極の美」への探求を体現する。創業者の名が示す通り、美への終わりなき問いが、このブランドの始まりである。',
    'lance-desc': '<strong>すべての女性の内なる光</strong><br>すべての女性の内なる美を照らす光の象徴。ランの花のように、気高く優雅に、独自の魅力を放ち続ける。',
    'origin-frame-label': '蘭の花のように——気高く、優雅に、<br>独自の輝きを放ち続ける。',
    // aesthetics
    'aes-label': '日本の美意識',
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
    'treat-label': 'シグネチャー トリートメント',
    'treat-title': '北海道乳酸<br>Pelling',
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
    'feat-1-title': '純粋な起源',
    'feat-1-text':  '北海道の気候と雪解け水固有の低温発酵プロセスにより生成。この菌株は場所に固有であり、他では再現不可能。',
    'feat-2-title': '医療グレードの精確さ',
    'feat-2-text':  '小売基準を遥かに超えるプロフェッショナルグレードの濃度。全身への治療的適用システムとして開発。',
    'feat-3-title': '蓄積される結果',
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
    'prod-label': '製品エコシステム',
    'prod-title': '4つのケアの柱',
    'prod-sub':   '製品エコシステム',
    'prod-body':  'プロサロン施術から、ホームケアの日常儀式まで。KEILANCE製品エコシステムは、輝きの旅のあらゆる段階を支える4つの柱で構成される。',
    'p1-cat': 'プロフェッショナル', 'p1-subname': 'サロン プロフェッショナル',
    'p1-desc': 'サロン専用・全身美白システム。9ステップ、24時間めぐる美白サイクル。プロ濃度の北海道乳酸。',
    'p2-cat': 'ホームケア', 'p2-subname': '地中海イチジクシリーズ',
    'p2-desc': 'フランス・グラースの調香師による特注フレグランス。3日で透明感。72時間保湿持続。',
    'p2-price': 'ホームケアライン',
    'p3-cat': 'メディカルグレード', 'p3-subname': 'エクソソーム アンチエイジング',
    'p3-desc': '72時間でリバイタライズ。28日で逆転。エレクトロポレーション技術で真皮層2.0mmに直達。',
    'p3-price': 'メディカルライン',
    'p4-cat': 'ロンジェビティ', 'p4-subname': '長期ウェルネス',
    'p4-desc': '恒久的な美学のための長寿ウェルネス。美を一時のイベントではなく、持続する哲学として。',
    'p4-price': 'ロンジェビティライン',
    'ficus-label': 'Ficus Shining — フィーチャー',
    'ficus-title': '地中海の陽光を、<br><em>肌に閉じ込める</em>',
    'ficus-body':  'フランス・グラースの世界最高峰の調香師が手がける特注フレグランス。地中海の陽光・清らかさ・イチジクの芳醇な香りに肌を浸す、唯一無二のホームケア体験。',
    'note-top-label': 'トップ', 'note-mid-label': 'ミドル', 'note-last-label': 'ラスト',
    // spa
    'spa-label': 'スパ体験',
    'spa-title': 'Hinoki Spa<br><em style="font-size:0.55em; opacity:0.5;">桧木スパ体験</em>',
    'spa1-en': '桧 / Hinoki', 'spa1-text': '日本桧木の芳息が、静寂と安神の空間を創る',
    'spa2-en': '石 / Stone',  'spa2-text': '天然石材の沈稳な質感が内なる安定をもたらす',
    'spa3-en': '水 / Water',  'spa3-text': '潺潺と流れる水音が、心身を静かに浄化する',
    'spa4-en': '光 / Light',  'spa4-text': '柔らかな光と余白が、禅の韻と沈黙の詩を生む',
    // manifesto
    'manifest-label': 'ブランド マニフェスト',
    'manifest-title': '六つの誓い<br><span style="font-size:0.55em; opacity:0.5; font-style:italic;">Six Sacred Vows</span>',
    'vow1-en': '永遠に大衆化しない', 'vow1-text': '稀少性がブランド価値の一部。大衆化はブランドの意味を失わせる。排他性はエリート主義ではなく、誠実さである。',
    'vow2-en': '永遠に割引・セールをしない', 'vow2-text': '価格戦争はブランドの自己否定。私たちは価値で勝つ。価格そのものが、基準の声明である。',
    'vow3-en': '永遠に効能を誇張しない', 'vow3-text': '奇跡の約束はしない。不安を煽らない。本物の効能は結果で語る。信頼を積み上げ、緊急性を演出しない。',
    'vow4-en': '永遠に成分を妥協しない', 'vow4-text': '北海道乳酸の純度基準は交渉不可。コスト削減のための成分妥協はない。成分こそがブランドである。',
    'vow5-en': '永遠に日本の魂を失わない', 'vow5-text': '言語はローカライズできる。しかし、日本の美学的精神は希釈しない。すべての市場に、ひとつの魂。',
    'vow6-en': '永遠に急いで拡大しない', 'vow6-text': '3年遅れても、誤った方法で速く進まない。すべての市場・パートナー・製品ラインが問いに答えなければならない——「これはKEILANCEか?」',
    // salon
    'salon-label': 'サロン パートナーシップ',
    'salon-title': '認定<br>KEILANCEサロン',
    'salon-sub':   '認定サロン制度',
    'benefit1-title': '独占販売権', 'benefit1-text': '認定サロンは地域のKEILANCEプロフェッショナル治療システムへの独占的な権利を受け取る。小売不可。チェーン不可。',
    'benefit2-title': '完全トレーニング＆認定', 'benefit2-text': 'KEILANCE技術・哲学・儀式の包括的トレーニング。医学博士・住吉周子医師監修のカリキュラム。',
    'benefit3-title': 'ブランドエコシステムサポート', 'benefit3-text': 'マーケティング素材、ビジュアル標準、クライアントジャーニー設計。すべての認定サロンが妥協なくKEILANCE基準を体現。',
    'salon-cta1': 'サロン提携を問い合わせる', 'salon-cta2': '施術について',
    'salon-cert-label': '認定パートナーサロン', 'salon-cert-text': '認定サロン',
    // roadmap
    'road-label': '戦略的ビジョン',
    'road-title': '成長ロードマップ<br><em style="font-size:0.5em; opacity:0.4; font-style:italic;">Growth Roadmap</em>',
    'phase1-marker': '現在', 'phase1-label': 'コアサロン 250店', 'phase1-desc': '日本・アジアの基盤確立。代理店80%・直営20%。',
    'phase2-marker': '3年後', 'phase2-label': '代理店 200店以上', 'phase2-desc': '中国・東南アジア規模化。ホームケア拡充。',
    'phase3-marker': '5年後', 'phase3-label': 'アジア全域安定', 'phase3-desc': 'SG・Dubai・HK 新市場立ち上げ。',
    'phase4-marker': '10年後', 'phase4-label': 'グローバルブランド', 'phase4-desc': 'ヨーロッパ進出。ウェルネス分野での確立。',
    // contact
    'contact-label': 'お問い合わせ',
    'contact-title': '東京銀座<br><em style="font-size:0.55em; opacity:0.6;">Tokyo Ginza HQ</em>',
    'c-hq-label': '本社', 'c-hq-value': '東京都中央区銀座7丁目14番15号 SKビル4階',
    'c-tel-label': '電話', 'c-tel-hours': '（平日 9:00〜18:00）',
    'c-access-label': 'アクセス', 'c-access-value': '東京メトロ銀座駅 徒歩2分 / 東銀座駅 徒歩4分',
    'c-gen-label': '一般', 'c-partner-label': 'サロン提携',
    'loc-title': 'グローバル拠点',
    // footer
    'foot-tagline': '構造により定義され、美により洗練される。',
    'foot-brand': 'Advanced Luminosity & Body Radiance Systems.<br>日本発・北海道乳酸を核心成分とした<br>プロフェッショナル・ボディブライトニングシステム。<br><br>アジアを起点に19カ国・地域へ展開。',
    'foot-col-nav': 'ナビゲーション', 'foot-col-prod': '製品', 'foot-col-contact': 'お問い合わせ',
    'foot-col-medical': '医学監修', 'foot-medical-text': '医学博士<br>住吉周子医師<br>監修・提携',
    'foot-col-markets': '市場', 'foot-copy': '© 2026 Kei.beauty株式会社 / KEILANCE. All rights reserved.',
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
  },

  zh: {
    'nav-philosophy': '品牌哲学', 'nav-aesthetics': '日式美学', 'nav-treatment': '核心疗程',
    'nav-products': '产品系列', 'nav-salon': '沙龙合作', 'nav-contact': '联系我们',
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
    'phil-label': '品牌哲学', 'phil-title': '结构即美学', 'phil-sub': '美学哲学四大支柱',
    'p1-en': '结构', 'p1-txt': '真正的美来自内在秩序。每一步骤、配比、空间设计都是深思熟虑的构造。我们反对"差不多"。',
    'p2-en': '精准', 'p2-txt': '模糊是对客户的不敬。我们在成分、手法、沟通上要求精确。精准即尊重。',
    'p3-en': '平衡', 'p3-txt': '不过度也不不足。让肌肤感受到"被呵护"而非"被侵扰"。平衡即智慧。',
    'p4-en': '恒久', 'p4-txt': '不是一时感动，而是创造3个月后、3年后仍值得感激的选择。恒久即价值。',
    'manifesto-quote': '"让身体护理，成为一种值得被<br>认真对待的生活哲学。"',
    'manifesto-meta-label': '品牌使命',
    'manifesto-meta-text': '让身体护理，<br>成为一种值得被认真对待<br>的生活哲学',
    'origin-label': '品牌起源', 'origin-title': 'KEILANCE<br><em>名字的由来</em>',
    'origin-body': '每一个字母，都承载着对完美与创新的坚定承诺。',
    'kei-desc': '<strong>创始人 Kei 的灵魂</strong><br>体现对「极致之美」的追求。正如创始人之名所示，对美的无尽追问，是这个品牌的起点。',
    'lance-desc': '<strong>每位女性内在的光</strong><br>照亮每位女性内在美的光的象征。如兰花般，高贵、优雅，散发着独特的魅力。',
    'origin-frame-label': '如兰花般——高贵、优雅，<br>散发着属于自己的独特光芒。',
    'aes-label': '日式美学', 'aes-title': '四种审美<br>之道', 'aes-sub': '日式身蕴美学 · 四维情感价值',
    'aes-body': '气韵蕴于全身，风骨胜于面容。<br>通过细致的呵护，成就超越时间的美的姿态。',
    'ma-romaji': 'Ma — 间 / 留白', 'ma-text': '刻意留白的艺术——沉默是身体与意识的对话。在那份宁静中，治愈得以栖居。',
    'wa-romaji': 'Wa — 和 / 和谐', 'wa-text': '力度、温度、节奏的和谐。从毛巾的温度到手法的收尾——细节处的气息成就品格。',
    'teinei-romaji': 'Teinei — 丁寧 / 细腻用心', 'teinei-text': '统一的压力、温度、节奏和谐，映照日本美学的均衡。对细节的关注，是最高形式的尊重。',
    'shizuka-romaji': 'Shizuka — 静 / 内心宁静', 'shizuka-text': '疗程结束后，客户带走的不仅是透亮的肌肤，还有深沉的宁静与自我归属感。这是KEILANCE的承诺。',
    'treat-label': '招牌疗程', 'treat-title': '北海道乳酸<br>Pelling', 'treat-name': '北海道乳酸全身焕白系统',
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
    'feat-1-title': '纯净起源', 'feat-1-text': '由北海道气候与融雪水独有的低温发酵工艺生成。此菌株具有地域专属性，无法在其他地方复制。',
    'feat-2-title': '医疗级精准', 'feat-2-text': '专业级浓度远超零售标准。作为全身治疗性应用系统开发。',
    'feat-3-title': '累积效果', 'feat-3-text': '不是一次性提亮，而是随每次疗程叠加积累的系统。3个月、3年后仍令人感激的身体焕白体系。',
    'stat1-label': '年营业额', 'stat1-sub': 'Annual Revenue',
    'stat2-label': '认证合作沙龙数', 'stat2-sub': 'Certified Partner Salons',
    'stat3-label': '覆盖国家及地区', 'stat3-sub': 'Countries & Regions',
    'stat4-label': '沙龙网络目标', 'stat4-sub': 'Salon Network Vision',
    'prod-label': '产品生态系统', 'prod-title': '护理的<br>四大支柱', 'prod-sub': '产品生态系统',
    'prod-body': '从专业沙龙疗程到居家护理的日常仪式。KEILANCE产品生态系统由四大支柱构成，支撑焕亮之旅的每个阶段。',
    'p1-cat': '专业级', 'p1-subname': '沙龙专业级',
    'p1-desc': '沙龙专属全身焕白系统。9步骤，24小时焕白循环。专业浓度北海道乳酸。',
    'p2-cat': '居家护理', 'p2-subname': '地中海无花果系列',
    'p2-desc': '法国格拉斯调香师调制的定制香氛。3天透亮。72小时保湿持续。',
    'p2-price': '居家护理系列',
    'p3-cat': '医疗级', 'p3-subname': '外泌体抗衰老',
    'p3-desc': '72小时焕活。28天逆转。电穿孔技术直达真皮层2.0mm。',
    'p3-price': '医疗系列',
    'p4-cat': '长寿美学', 'p4-subname': '长期健康护理',
    'p4-desc': '以持久美学为目标的长寿健康护理。将美不视为一次性事件，而是持续的哲学。',
    'p4-price': '长寿系列',
    'ficus-label': 'Ficus Shining — 精选推荐',
    'ficus-title': '将地中海阳光，<br><em>封存于肌肤</em>',
    'ficus-body': '由法国格拉斯顶级调香师精心调制的定制香氛。将地中海的阳光、清澈与无花果醇厚的香气浸润肌肤，带来无与伦比的居家护理体验。',
    'note-top-label': '前调', 'note-mid-label': '中调', 'note-last-label': '后调',
    'spa-label': '水疗体验',
    'spa-title': '桧木水疗<br><em style="font-size:0.55em; opacity:0.5;">Hinoki Spa</em>',
    'spa1-en': '桧 / Hinoki', 'spa1-text': '日本桧木的芬芳，营造宁静与安神的空间',
    'spa2-en': '石 / Stone', 'spa2-text': '天然石材沉稳的质感，带来内在的安定',
    'spa3-en': '水 / Water', 'spa3-text': '潺潺流水声，静静净化身心',
    'spa4-en': '光 / Light', 'spa4-text': '柔和的光与留白，生成禅意与沉默之诗',
    'manifest-label': '品牌宣言',
    'manifest-title': '六大誓言<br><span style="font-size:0.55em; opacity:0.5; font-style:italic;">Six Sacred Vows</span>',
    'vow1-en': '永远不大众化', 'vow1-text': '稀缺性是品牌价值的一部分。大众化使品牌失去意义。排他性不是精英主义——而是诚信。',
    'vow2-en': '永远不参与价格战', 'vow2-text': '价格战是品牌的自我否定。我们以价值取胜。价格本身就是标准的声明。',
    'vow3-en': '永远不夸大功效', 'vow3-text': '不做奇迹承诺。不制造焦虑。真正的功效用结果说话。我们赢得信任，不制造紧迫感。',
    'vow4-en': '永远不妥协成分', 'vow4-text': '北海道乳酸的纯度标准不可谈判。不因降低成本而妥协核心配方。成分即品牌。',
    'vow5-en': '永远不失去日本灵魂', 'vow5-text': '语言可以本地化。但日本美学精神绝不稀释。所有市场，只有一个灵魂。',
    'vow6-en': '永远不急于扩张', 'vow6-text': '宁可慢而正确，不急而错误。每个市场、合作伙伴、产品线都必须回答：「这是KEILANCE吗？」若有迟疑——停止。',
    'salon-label': '沙龙合作', 'salon-title': '认证<br>KEILANCE沙龙', 'salon-sub': '认证沙龙体系',
    'benefit1-title': '独家销售权', 'benefit1-text': '认证沙龙获得KEILANCE专业治疗系统的地区独家权利。不在零售渠道销售。不在连锁店销售。',
    'benefit2-title': '全面培训与认证', 'benefit2-text': 'KEILANCE技术、哲学与仪式的全面培训。由医学博士住吉周子医师监督的课程体系。',
    'benefit3-title': '品牌生态支持', 'benefit3-text': '营销材料、视觉标准、客户旅程设计。每个认证沙龙都不妥协地体现KEILANCE标准。',
    'salon-cta1': '咨询沙龙合作', 'salon-cta2': '了解疗程详情',
    'salon-cert-label': '认证合作沙龙', 'salon-cert-text': '认证沙龙',
    'road-label': '战略愿景',
    'road-title': '增长路线图<br><em style="font-size:0.5em; opacity:0.4; font-style:italic;">成長ロードマップ</em>',
    'phase1-marker': '现在', 'phase1-label': '核心沙龙 250家', 'phase1-desc': '日本与亚洲基础建立。代理商80% / 直营20%。',
    'phase2-marker': '3年后', 'phase2-label': '代理商 200家以上', 'phase2-desc': '中国与东南亚规模化。扩充居家护理产品线。',
    'phase3-marker': '5年后', 'phase3-label': '全亚洲稳定布局', 'phase3-desc': '开拓新加坡·迪拜·香港新市场。',
    'phase4-marker': '10年后', 'phase4-label': '全球品牌', 'phase4-desc': '进军欧洲。在健康领域确立品牌地位。',
    'contact-label': '联系我们', 'contact-title': '东京银座<br><em style="font-size:0.55em; opacity:0.6;">总部</em>',
    'c-hq-label': '总部', 'c-hq-value': '〒104-0061 东京都中央区银座7丁目14番15号 SK大厦4楼',
    'c-tel-label': '电话', 'c-tel-hours': '（工作日 9:00〜18:00）',
    'c-access-label': '交通', 'c-access-value': '东京地铁银座站步行2分钟 / 东银座站步行4分钟',
    'c-gen-label': '一般咨询', 'c-partner-label': '沙龙合作',
    'loc-title': '全球据点',
    'foot-tagline': '以结构定义，以美学精炼。',
    'foot-brand': 'Advanced Luminosity & Body Radiance Systems.<br>日本起源 · 以北海道乳酸为核心成分<br>的专业身体焕白系统。<br><br>以亚洲为起点，覆盖19个国家和地区。',
    'foot-col-nav': '导航', 'foot-col-prod': '产品', 'foot-col-contact': '联系我们',
    'foot-col-medical': '医学监督', 'foot-medical-text': '医学博士<br>住吉周子医师<br>监督医师',
    'foot-col-markets': '市场', 'foot-copy': '© 2026 Kei.beauty株式会社 / KEILANCE. 版权所有。',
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

// ── Mobile Menu ────────────────────────────────────────────
const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.contains('mobile-open');
    navLinks.classList.toggle('mobile-open', !open);
    hamburger.setAttribute('aria-expanded', String(!open));
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = open ? '' : 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity   = open ? '' : '0';
    spans[2].style.transform = open ? '' : 'rotate(-45deg) translate(5px,-5px)';
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }));
}

// ── Smooth scroll ──────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── Parallax hero ─────────────────────────────────────────
const heroContent  = document.querySelector('.hero-content');
const heroJpAccent = document.querySelector('.hero-jp-accent');
window.addEventListener('scroll', () => {
  if (!heroContent) return;
  const y = window.scrollY;
  if (heroJpAccent) heroJpAccent.style.transform = `translateY(calc(-50% + ${y * 0.15}px))`;
  heroContent.style.transform = `translateY(${y * 0.2}px)`;
  heroContent.style.opacity   = Math.max(0, 1 - y / 600);
}, { passive: true });

// ── Init: set English as default ──────────────────────────
setLang('en');
