import React from 'react';

import p0101 from './photos/01-01.jpg';
import p0102 from './photos/01-02.jpg';
import p0103 from './photos/01-03.jpg';
import p0104 from './photos/01-04.jpg';
import p0105 from './photos/01-05.jpg';
import p0106 from './photos/01-06.jpg';
import p0107 from './photos/01-07.jpg';
import p0301 from './photos/03-01.jpg';
import p0302 from './photos/03-02.jpg';
import p0303 from './photos/03-03.jpg';
import p0304 from './photos/03-04.jpg';
import p0305 from './photos/03-05.jpg';
import p0306 from './photos/03-06.jpg';
import p0401 from './photos/04-01.jpg';
import p0501 from './photos/05-01.jpg';
import p0502 from './photos/05-02.jpg';
import p0601 from './photos/06-01.jpg';
import p0602 from './photos/06-02.jpg';
import p0701 from './photos/07-01.jpg';
import heroPiece from './photos/hero-piece.webp';
import p0702 from './photos/07-02.jpg';
import p0703 from './photos/07-03.jpg';
import p0801 from './photos/08-01.jpg';
import p0901 from './photos/09-01.jpg';
import p0902 from './photos/09-02.jpg';
import p0903 from './photos/09-03.jpg';
import p1001 from './photos/10-01.jpg';
import p1002 from './photos/10-02.jpg';

type Piece = {
    en: string;
    ar: string;
    descEn: string;
    descAr: string;
    images: { src: string; alt: string }[];
};

type Section = { en: string; ar: string; pieces: Piece[] };

const sections: Section[] = [
    {
        en: 'Necklaces & pendants',
        ar: 'دلايات وعقود',
        pieces: [
            {
                en: 'Your Star',
                ar: 'دلاية «Your Star»',
                descEn: 'A star with a green spiral in its centre, on a black cord with two wooden beads.',
                descAr: 'نجمة في وسطها حلزون أخضر، على حبل أسود بخرزتين خشب.',
                images: [
                    { src: p1001, alt: 'Green star pendant with a spiral centre on a black cord, on dark green velvet' },
                    { src: p1002, alt: 'The same star pendant resting on a patterned fabric' },
                ],
            },
            {
                en: 'Leaf pendant',
                ar: 'دلاية ورقة',
                descEn: 'A ridged leaf in grey blue, on a black cord with a small metal clasp.',
                descAr: 'ورقة بتخطيطات رمادي مائل للأزرق، على حبل أسود بقفل معدني صغير.',
                images: [{ src: p0103, alt: 'Grey blue ridged leaf pendant on a black cord over cream faux fur' }],
            },
            {
                en: 'Triangle with a red star',
                ar: 'دلاية مثلثة بنجمة حمراء',
                descEn: 'A glossy black triangle, a small red star and green beads, on a green cord.',
                descAr: 'مثلث أسود لامع، نجمة حمرا صغيرة وخرزات خضرا، على حبل أخضر.',
                images: [{ src: p0101, alt: 'Black triangle pendant with a red star and green beads on a green cord' }],
            },
            {
                en: 'Bat pendant',
                ar: 'دلاية خفاش',
                descEn: 'A black bat with its wings open, on a black cord.',
                descAr: 'خفاش أسود فارد جناحاته، على حبل أسود.',
                images: [{ src: p0102, alt: 'Black bat pendant on a black cord' }],
            },
            {
                en: 'Red ring pendant',
                ar: 'دلاية حلقة حمرا',
                descEn: 'A twisted red ring, brown beads and a red cord.',
                descAr: 'حلقة حمرا ملتوية، خرزات بني وحبل أحمر.',
                images: [{ src: p0104, alt: 'Red twisted ring pendant with brown beads on a red cord' }],
            },
            {
                en: 'Purple ring pendant',
                ar: 'دلاية حلقة بنفسجي',
                descEn: 'A glossy purple ring on a purple cord, with a brown bead.',
                descAr: 'حلقة بنفسجي لامعة على حبل بنفسجي، بخرزة بني.',
                images: [{ src: p0105, alt: 'Purple ring pendant with a brown bead on a purple cord' }],
            },
            {
                en: 'Long green pendant',
                ar: 'دلاية خضرا طويلة',
                descEn: 'A long dark green pendant with fine lines, on a thin black cord.',
                descAr: 'دلاية خضرا غامقة طويلة بخطوط رفيعة، على حبل أسود رفيع.',
                images: [{ src: p0106, alt: 'Long dark green ribbed pendant on a fine black cord' }],
            },
            {
                en: 'Green fan pendant',
                ar: 'دلاية مروحة خضرا',
                descEn: 'A green fan with white ribs, on a green cord.',
                descAr: 'مروحة خضرا بخطوط بيضا، على حبل أخضر.',
                images: [{ src: p0107, alt: 'Green fan shaped pendant with white ribs on a green cord' }],
            },
            {
                en: 'Green oval with a rose',
                ar: 'دلاية بيضاوية خضراء عليها وردة',
                descEn: 'A green oval with a red rose painted inside it, on a green cord with beads.',
                descAr: 'بيضة خضرا فيها وردة حمرا مرسومة، على حبل أخضر وخرزات.',
                images: [{ src: p0301, alt: 'Green oval pendant with a painted red rose on a green cord' }],
            },
            {
                en: 'Monstera leaf',
                ar: 'ورقة مونستيرا',
                descEn: 'A teal monstera leaf on a black cord, with pale green beads.',
                descAr: 'ورقة مونستيرا فيروزي على حبل أسود، بخرزات خضرا فاتحة.',
                images: [{ src: p0302, alt: 'Teal monstera leaf pendant on a black cord with pale green beads' }],
            },
            {
                en: 'Black knot',
                ar: 'عقدة سودا',
                descEn: 'A glossy black knot on a black cord.',
                descAr: 'عقدة سودا لامعة على حبل أسود.',
                images: [{ src: p0303, alt: 'Glossy black knot pendant on a black cord' }],
            },
            {
                en: 'Sunflower oval',
                ar: 'دلاية بيضاوية عليها زهرة عباد الشمس',
                descEn: 'An amber oval with a painted sunflower, on a brown cord.',
                descAr: 'بيضة عسلي فيها شمس مرسومة، على حبل بني.',
                images: [{ src: p0304, alt: 'Amber oval pendant with a painted sunflower on a brown cord' }],
            },
            {
                en: 'Black rose',
                ar: 'وردة سودا',
                descEn: 'A glossy black rose on a black cord.',
                descAr: 'وردة سودا لامعة على حبل أسود.',
                images: [{ src: p0305, alt: 'Glossy black rose pendant on a black cord' }],
            },
            {
                en: 'Speckled green oval',
                ar: 'دلاية بيضاوية خضراء منقطة',
                descEn: 'A speckled green oval on a black cord, and the same piece held in the hand.',
                descAr: 'بيضة خضرا منقطة على حبل أسود، والقطعة نفسها في اليد.',
                images: [
                    { src: p0502, alt: 'Speckled green oval pendant on a black cord, on green fabric' },
                    { src: p0501, alt: 'The same pendant held in a hand with black nails' },
                ],
            },
            {
                en: 'Blue and white figure',
                ar: 'تمثال أزرق وأبيض',
                descEn: 'A small blue and white figure on a black cord, on grey wood.',
                descAr: 'تمثال صغير أزرق وأبيض على حبل أسود، على خشب رمادي.',
                images: [{ src: p0901, alt: 'Small blue and white figure pendant on a black cord on grey wood' }],
            },
            {
                en: 'Red and black pendant',
                ar: 'دلاية حمرا وسودا',
                descEn: 'A red and black striped pendant with a brown bead on the cord.',
                descAr: 'دلاية حمرا وسودا بخطوط، بخرزة بني على الحبل.',
                images: [{ src: p0902, alt: 'Red and black striped pendant with a brown bead on a black cord' }],
            },
            {
                en: 'Green heart',
                ar: 'قلب أخضر',
                descEn: 'A glossy green heart with a hole through the middle, on a black cord.',
                descAr: 'قلب أخضر لامع في نصه فتحة، على حبل أسود.',
                images: [{ src: p0903, alt: 'Glossy green heart pendant with a hole in the middle on a black cord' }],
            },
        ],
    },
    {
        en: 'Charms & keychains',
        ar: 'تعليقات وميداليات مفاتيح',
        pieces: [
            {
                en: 'Ladybird charm',
                ar: 'تعليقة دعسوقة',
                descEn: 'A clip charm: green beads, a black stone and a small red ladybird.',
                descAr: 'تعليقة بمشبك: خرزات خضرا، حجر أسود ودعسوقة حمرا صغيرة.',
                images: [{ src: p0601, alt: 'Clip charm with green beads, a black stone and a red ladybird on cream fur' }],
            },
            {
                en: 'Gourd charm',
                ar: 'تعليقة قرعة',
                descEn: 'A clip charm: a brass gourd, a black square and dark beads.',
                descAr: 'تعليقة بمشبك: قرعة نحاسية، مربع أسود وخرزات غامقة.',
                images: [{ src: p0602, alt: 'Clip charm with a brass gourd, a black square and dark beads' }],
            },
            {
                en: 'Heart with an eye',
                ar: 'قلب فيه عين',
                descEn: 'A keyring shaped as a glossy red heart, with an eye set in the middle.',
                descAr: 'ميدالية مفاتيح على شكل قلب أحمر لامع، وفي نصه عين.',
                images: [{ src: p0801, alt: 'Red glossy heart keyring with an eye in the centre on maroon fabric' }],
            },
        ],
    },
    {
        en: 'Lighter cases',
        ar: 'جرابات الولّاعات',
        pieces: [
            {
                en: 'Spider lighter case',
                ar: 'جراب ولاعه بعنكبوت',
                descEn: 'A red lighter case with a black spider across it.',
                descAr: 'جراب ولاعه أحمر، وعليه عنكبوت أسود.',
                images: [{ src: p0401, alt: 'Red lighter case with a black spider on cream fur' }],
            },
        ],
    },
    {
        en: 'Jewellery holders',
        ar: 'حاملات الإكسسوارات',
        pieces: [
            {
                en: 'Mushroom holder',
                ar: 'حامل مشروم',
                descEn: 'A mushroom jewellery holder: a red spotted cap on a green base, with a small frog, and rings resting on it.',
                descAr: 'حامل مشغولات على شكل مشروم: قبعة حمرا منقطة أبيض على قاعدة خضرا، وضفدع صغير، وبيتحط عليه الخواتم.',
                images: [
                    { src: p0701, alt: 'Mushroom jewellery holder with a red spotted cap, a green base and a small frog' },
                    { src: p0702, alt: 'The mushroom holder with rings hanging on it' },
                    { src: p0703, alt: 'The mushroom holder held in a hand, with rings resting on the base' },
                ],
            },
        ],
    },
    {
        en: 'Earrings',
        ar: 'حلق',
        pieces: [
            {
                en: 'Black spiral earrings',
                ar: 'أقراط سوداء بتصميم حلزوني',
                descEn: 'A pair of black spiral discs on silver hooks.',
                descAr: 'حلق دائري أسود بحلزون، بتعليقة فضية.',
                images: [{ src: p0306, alt: 'Pair of black spiral disc earrings with silver hooks on linen' }],
            },
        ],
    },
];

const allPieces = sections.flatMap((section) => section.pieces.map((piece) => ({ ...piece, cat: section })));

const findPiece = (en: string) => {
    const found = allPieces.find((piece) => piece.en === en);
    if (!found) throw new Error(`Unknown piece: ${en}`);
    return found;
};

const DM = 'https://ig.me/m/creova_0';

const mushroom = findPiece('Mushroom holder');

/* ---------- intro: a little bouquet of clay, growing out of the dish ---------- */

function Leaf({ x, y, r }: { x: number; y: number; r: number }) {
    return <ellipse cx={x} cy={y} rx="9.5" ry="4.4" fill="#6FA35A" transform={`rotate(${r} ${x} ${y})`} />;
}

function Intro() {
    /* Forms are drawn behind the wordmark and start at its baseline, then rise
       into place, so each one reads as growing out of the letters. The pieces
       come from the catalogue: the spider lighter case, a pendant on its
       swinging chain, the black spiral earrings and the star pendant. */
    return (
        <svg className="ci-svg" viewBox="0 0 700 460" fill="none" aria-hidden="true">
            <g transform="translate(196 226) scale(1.1)">
                <g className="ci-pop" style={{ '--from': '164px', animationDelay: '600ms' } as React.CSSProperties}>
                    <path d="M0-40V-52" stroke="#C9A227" strokeWidth="2" />
                    <path d="M0-26L6.5-8.9 24.7-8 10.5 3.4 15.3 21 0 11-15.3 21-10.5 3.4-24.7-8-6.5-8.9Z" fill="#E4D3B8" />
                </g>
            </g>

            <g transform="translate(322 176) rotate(-7) scale(1.14)">
                <g className="ci-pop" style={{ '--from': '214px', animationDelay: '740ms' } as React.CSSProperties}>
                    <rect x="-28" y="-30" width="56" height="88" rx="10" fill="#B32E24" />
                    <rect x="-16" y="-54" width="32" height="26" rx="4" fill="#C9CCCE" />
                    <rect x="-16" y="-54" width="32" height="7" rx="3" fill="#9A9EA1" />
                    <ellipse cx="0" cy="6" rx="13" ry="16" fill="#141414" />
                    <ellipse cx="0" cy="-11" rx="8" ry="7" fill="#141414" />
                    <g stroke="#141414" strokeWidth="3.4" strokeLinecap="round">
                        <path d="M-8-14L-23-23" /><path d="M-9-6L-25-6" />
                        <path d="M-8 2L-24 9" /><path d="M-7 11L-20 21" />
                        <path d="M8-14L23-23" /><path d="M9-6L25-6" />
                        <path d="M8 2L24 9" /><path d="M7 11L20 21" />
                    </g>
                </g>
            </g>

            <g transform="translate(444 190) scale(1.08)">
                <g className="ci-pop" style={{ '--from': '200px', animationDelay: '880ms' } as React.CSSProperties}>
                    <g className="ci-swing">
                        <path d="M0-58V-12" stroke="#C9A227" strokeWidth="1.6" />
                        <circle cx="0" cy="-52" r="3.6" stroke="#C9A227" strokeWidth="1.6" />
                        <circle cx="0" cy="-40" r="3.6" stroke="#C9A227" strokeWidth="1.6" />
                        <circle cx="0" cy="-28" r="3.6" stroke="#C9A227" strokeWidth="1.6" />
                        <circle cx="0" cy="-16" r="3.6" stroke="#C9A227" strokeWidth="1.6" />
                        <circle cx="0" cy="12" r="24" fill="#E4D3B8" />
                        <circle cx="0" cy="12" r="14" stroke="#8C6A3F" strokeWidth="1.6" opacity=".45" />
                    </g>
                </g>
            </g>

            <g transform="translate(544 214) scale(1.06)">
                <g className="ci-pop" style={{ '--from': '176px', animationDelay: '1000ms' } as React.CSSProperties}>
                    <path d="M0-36c0-12 12-12 12 0" stroke="#D8DBDD" strokeWidth="2" strokeLinecap="round" />
                    <path d="M0-24v6" stroke="#D8DBDD" strokeWidth="2" />
                    <circle cx="0" cy="6" r="19" fill="#161616" />
                    <path d="M0 6a9 9 0 1 1 6.4-2.6" stroke="#4E4E4E" strokeWidth="2" fill="none" strokeLinecap="round" />
                </g>
            </g>

            <text className="ci-word" x="350" y="390" textAnchor="middle">Créova</text>
        </svg>
    );
}

const slugify = (s: string) =>
    s
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

const sectionId = (section: Section) => `collection-${slugify(section.en)}`;

/* ---------- one horizontal row per collection ---------- */

function PieceRow({ section, onOpen }: { section: Section; onOpen: (piece: Piece) => void }) {
    const row = React.useRef<HTMLDivElement>(null);

    const nudge = (dir: number) => {
        const el = row.current;
        if (!el) return;
        const card = el.querySelector<HTMLElement>('.cv-card');
        const step = card ? card.offsetWidth + 18 : el.clientWidth * 0.8;
        el.scrollBy({ left: dir * step, behavior: 'smooth' });
    };

    return (
        <div className="cv-cat" id={sectionId(section)}>
            <div className="cv-cat-head" data-rv="">
                <h3 className="cv-cat-en">{section.en}</h3>
                <span className="cv-cat-count">{section.pieces.length} {section.pieces.length === 1 ? 'piece' : 'pieces'}</span>
            </div>

            <div className="cv-row-wrap">
                <div className="cv-row" ref={row}>
                    {section.pieces.map((piece) => (
                        <figure className="cv-card" key={piece.en}>
                            <button className="cv-card-btn" type="button" onClick={() => onOpen(piece)}>
                                <span className="cv-card-fig">
                                    <img src={piece.images[0].src} alt={piece.images[0].alt} loading="lazy" />
                                </span>
                                <span className="cv-card-en">{piece.en}</span>
                            </button>
                        </figure>
                    ))}
                </div>
                {section.pieces.length > 1 && (
                    <>
                        <button className="cv-row-nav cv-row-prev" type="button" aria-label={`Scroll ${section.en} back`} onClick={() => nudge(-1)}>
                            <span aria-hidden="true">‹</span>
                        </button>
                        <button className="cv-row-nav cv-row-next" type="button" aria-label={`Scroll ${section.en} forward`} onClick={() => nudge(1)}>
                            <span aria-hidden="true">›</span>
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

/* ---------- piece detail ---------- */

function PieceModal({ piece, onClose }: { piece: Piece; onClose: () => void }) {
    const close = React.useRef<HTMLButtonElement>(null);
    const [ask, setAsk] = React.useState<string | null>(null);

    const timer = React.useRef<number | null>(null);

    React.useEffect(() => () => {
        if (timer.current) window.clearTimeout(timer.current);
    }, []);

    const askAbout = (p: Piece) => {
        const text = `أهلاً، ممكن أعرف سعر قطعة "${p.en}"؟`;
        setAsk(text);
        navigator.clipboard?.writeText(text).catch(() => undefined);
        if (timer.current) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => {
            window.location.href = DM;
        }, 3500);
    };

    React.useEffect(() => {
        close.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return (
        <div className="cv-modal" role="dialog" aria-modal="true" aria-label={piece.en} onClick={onClose}>
            <div className="cv-modal-inner" onClick={(e) => e.stopPropagation()}>
                <button className="cv-modal-x" type="button" onClick={onClose} aria-label="Close" ref={close}>
                    <span aria-hidden="true">×</span>
                </button>
                <div className="cv-modal-imgs">
                    {piece.images.map((image) => (
                        <img key={image.src} src={image.src} alt={image.alt} />
                    ))}
                </div>
                <div className="cv-modal-body">
                    <h3 className="cv-modal-en">{piece.en}</h3>
                    <p className="cv-modal-p">{piece.descEn}</p>
                    <button className="cv-btn cv-modal-cta" type="button" onClick={() => askAbout(piece)}>
                        Ask about this piece
                    </button>
                    {ask && (
                        <div className="cv-dm" aria-live="polite">
                            <p className="cv-dm-label">Your message is copied. Opening Instagram in a moment.</p>
                            <p className="cv-dm-text" dir="rtl" lang="ar">{ask}</p>
                            <div className="cv-dm-actions">
                                <button
                                    className="cv-dm-copy"
                                    type="button"
                                    onClick={() => navigator.clipboard?.writeText(ask).catch(() => undefined)}
                                >
                                    Copy again
                                </button>
                                <button
                                    className="cv-dm-copy"
                                    type="button"
                                    onClick={() => {
                                        if (timer.current) window.clearTimeout(timer.current);
                                        window.location.href = DM;
                                    }}
                                >
                                    Open Instagram
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export function App() {
    const [gate, setGate] = React.useState(true);
    const [menu, setMenu] = React.useState(false);
    const [openPiece, setOpenPiece] = React.useState<Piece | null>(null);

    React.useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const t = window.setTimeout(() => setGate(false), reduce ? 500 : 3000);
        return () => window.clearTimeout(t);
    }, []);

    React.useEffect(() => {
        if (!menu) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMenu(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [menu]);

    React.useEffect(() => {
        const root = document.querySelector('.cv');
        if (!root) return;
        const els = Array.from(root.querySelectorAll<HTMLElement>('[data-rv]'));
        if (!('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('cv-in'));
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('cv-in');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -4% 0px', threshold: 0.04 },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    const nav = [
        { label: 'Home', href: '#top' },
        { label: 'Shop', href: '#shop' },
        { label: 'Feedback', href: '#feedback' },
    ];

    return (
        <div className="file-card">
            <div className={`cv${gate ? ' is-gated' : ''}`}>
                {gate && (
                    <div className="cv-gate">
                        <div className="cv-gate-inner">
                            <Intro />
                            <button className="cv-gate-skip" type="button" onClick={() => setGate(false)}>
                                Skip
                            </button>
                        </div>
                    </div>
                )}

                <div className="cv-top">
                <header className="cv-header">
                    <a className="cv-brand" href="#top">Créova</a>

                    <nav className="cv-nav" aria-label="Main">
                        {nav.map((item) => (
                            <a key={item.href} href={item.href}>{item.label}</a>
                        ))}
                        <a className="cv-nav-contact" href={DM} target="_blank" rel="noreferrer">Contact</a>
                    </nav>

                    <button
                        className="cv-menu-btn"
                        type="button"
                        aria-expanded={menu}
                        aria-controls="cv-menu"
                        onClick={() => setMenu((v) => !v)}
                    >
                        {menu ? 'Close' : 'Menu'}
                    </button>
                </header>

                <nav id="cv-menu" className={`cv-menu${menu ? ' is-open' : ''}`} aria-label="Mobile" hidden={!menu}>
                    {nav.map((item) => (
                        <a key={item.href} href={item.href} onClick={() => setMenu(false)}>{item.label}</a>
                    ))}
                    <a href={DM} target="_blank" rel="noreferrer" onClick={() => setMenu(false)}>Contact</a>
                </nav>
                </div>

                <main>
                    <section className="cv-hero" id="top">
                        <div className="cvh-stage">
                            <span className="cvh-mark" aria-hidden="true">Créova</span>
                            <figure className="cvh-fig">
                                <img src={heroPiece} fetchPriority="high" decoding="async" alt="The mushroom jewellery holder: a red spotted cap on a green base, with a small clay frog" />
                            </figure>
                        </div>
                        <a className="cv-btn cvh-cta" href="#shop">Explore the pieces</a>
                    </section>

                    <section className="cv-shop" id="shop">
                        <div className="cv-wrap">
                            <header className="cv-sec-head" data-rv="">
                                <h2 className="cv-h2">The pieces, by collection</h2>
                                <p className="cv-sec-sub">
                                    {allPieces.length} pieces, shaped by hand in air-dry clay. Each one exists once.
                                </p>
                            </header>

                            {sections.map((section) => (
                                <PieceRow key={section.en} section={section} onOpen={setOpenPiece} />
                            ))}
                        </div>
                    </section>

                    <section className="cv-feedback" id="feedback">
                        <div className="cv-wrap-narrow" data-rv="">
                            <h2 className="cv-fb-h">Words from people who own a piece</h2>
                            <p className="cv-fb-p">
                                The pieces are new. What appears here will come from the people who own one, not from us.
                                If you have one, send a photo or a few words, and we will put them here.
                            </p>
                            <a className="cv-fb-link" href={DM} target="_blank" rel="noreferrer">Send a photo or a few words</a>
                        </div>
                    </section>
                </main>

                <footer className="cv-footer">
                    <div className="cv-footer-mark">Créova</div>
                    <p className="cv-footer-line">Every piece has a story, made just for you</p>
                    <nav className="cv-footer-nav" aria-label="Collections">
                        {sections.map((section) => (
                            <a key={section.en} href={`#${sectionId(section)}`}>{section.en}</a>
                        ))}
                    </nav>
                    <a className="cv-btn cv-btn-ghost cv-footer-btn" href={DM} target="_blank" rel="noreferrer">
                        Order by message
                    </a>
                    <p className="cv-credit">Photos from the Créova Instagram, @creova_0.</p>
                </footer>

                {openPiece && <PieceModal piece={openPiece} onClose={() => setOpenPiece(null)} />}
            </div>
        </div>
    );
}
