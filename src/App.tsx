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
                ar: 'مثلث ونجمة حمرا',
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
                ar: 'بيضة خضرا بوردة',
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
                ar: 'بيضة شمس',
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
                ar: 'بيضة خضرا منقطة',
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
        en: 'Lighters',
        ar: 'ولاعات',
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
        en: 'Trinket dishes & holders',
        ar: 'أطباق وحاملات',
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
                ar: 'حلق حلزون أسود',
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

/* ---------- intro: her logo, and her shapes growing out of it ---------- */

function Grow() {
    return (
        <svg className="cv-grow" viewBox="0 0 720 300" fill="none" aria-hidden="true">
            <g className="cv-shape s1">
                <path className="cv-draw" d="M62 300V286" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle className="cv-pop" cx="62" cy="274" r="9" stroke="currentColor" strokeWidth="1.6" />
                <circle className="cv-pop" cx="62" cy="252" r="9" stroke="currentColor" strokeWidth="1.6" />
                <circle className="cv-pop" cx="62" cy="230" r="9" stroke="currentColor" strokeWidth="1.6" />
                <circle className="cv-pop" cx="62" cy="208" r="9" stroke="currentColor" strokeWidth="1.6" />
            </g>

            <g className="cv-shape s2">
                <path className="cv-draw" d="M170 300V206" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path className="cv-draw d2" d="M162 206h16v-34h-16z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path className="cv-pop" d="M170 168c7-9 2-20 0-24-2 4-7 15 0 24z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </g>

            <g className="cv-shape s3">
                <path className="cv-draw" d="M300 300v-52" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path className="cv-pop" d="M264 248c0-26 16-38 36-38s36 12 36 38c-24 6-48 6-72 0z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <circle className="cv-pop dot" cx="286" cy="234" r="2.4" fill="currentColor" />
                <circle className="cv-pop dot" cx="314" cy="230" r="2.4" fill="currentColor" />
            </g>

            <g className="cv-shape s4">
                <path className="cv-draw" d="M430 300v-64c0-14 0-22 0-32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path className="cv-pop" d="M430 178l7 16 17 2-12 13 3 17-15-9-15 9 3-17-12-13 17-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </g>

            <g className="cv-shape s5">
                <path className="cv-draw" d="M540 300v-56" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path className="cv-pop" d="M540 244c-20 0-30-16-30-32 18-2 30 12 30 32zM540 244c20 0 30-16 30-32-18-2-30 12-30 32z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path className="cv-pop" d="M540 244v-28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            <g className="cv-shape s6">
                <path className="cv-draw" d="M654 300c0-34 14-52 14-74" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle className="cv-pop" cx="662" cy="214" r="6" stroke="currentColor" strokeWidth="1.6" />
                <circle className="cv-pop" cx="666" cy="194" r="5" stroke="currentColor" strokeWidth="1.6" />
                <circle className="cv-pop" cx="670" cy="176" r="4" stroke="currentColor" strokeWidth="1.6" />
            </g>
        </svg>
    );
}

export function App() {
    const [gate, setGate] = React.useState(true);

    React.useEffect(() => {
        const t = window.setTimeout(() => setGate(false), 3400);
        return () => window.clearTimeout(t);
    }, []);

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

    return (
        <main className="file-card">
            <div className={`cv${gate ? ' is-gated' : ''}`}>
                {gate && (
                    <div className="cv-gate">
                        <div className="cv-gate-inner">
                            <Grow />
                            <div className="cv-gate-mark">Créova</div>
                            <p className="cv-gate-line">art is for you</p>
                            <p className="cv-gate-ar" lang="ar">الفن ليك</p>
                            <button className="cv-gate-skip" type="button" onClick={() => setGate(false)}>
                                Skip intro
                            </button>
                        </div>
                    </div>
                )}

                <header className="cv-hero" id="top">
                    <span className="cv-hero-mark" aria-hidden="true">Créova</span>
                    <div className="cv-hero-sides">
                        <div className="cv-side">
                            <span className="cv-side-en">Pendants &amp; chains</span>
                            <span className="cv-side-ar" lang="ar">دلايات وسلاسل</span>
                        </div>
                        <div className="cv-side cv-side-r">
                            <span className="cv-side-en">Dishes, lighters &amp; candles</span>
                            <span className="cv-side-ar" lang="ar">أطباق وولاعات وشمع</span>
                        </div>
                    </div>
                    <figure className="cv-hero-fig">
                        <img src={mushroom.images[0].src} alt={mushroom.images[0].alt} />
                    </figure>
                    <div className="cv-hero-actions">
                        <a className="cv-btn" href="#shop">See the pieces</a>
                        <a className="cv-btn cv-btn-ghost" href={DM} target="_blank" rel="noreferrer">Order by message</a>
                    </div>
                </header>

                <main>
                    <section className="cv-shop" id="shop">
                        <div className="cv-wrap">
                            <header className="cv-sec-head" data-rv="">
                                <p className="cv-eyebrow">Shop</p>
                                <h2 className="cv-h2">The pieces, by category</h2>
                                <p className="cv-h2-ar" lang="ar">القطع، مقسمة على المجموعات</p>
                            </header>

                            {sections.map((section) => (
                                <div className="cv-cat" key={section.en}>
                                    <div className="cv-cat-head" data-rv="">
                                        <h3 className="cv-cat-en">{section.en}</h3>
                                        <p className="cv-cat-ar" lang="ar">{section.ar}</p>
                                        <span className="cv-cat-count">{section.pieces.length} pieces</span>
                                    </div>
                                    <div className="cv-grid">
                                        {section.pieces.map((piece) => (
                                            <figure className="cv-card" key={piece.en} data-rv="">
                                                <div className="cv-card-fig">
                                                    <img src={piece.images[0].src} alt={piece.images[0].alt} />
                                                </div>
                                                <figcaption>
                                                    <span className="cv-card-en">{piece.en}</span>
                                                    <span className="cv-card-ar" lang="ar">{piece.ar}</span>
                                                </figcaption>
                                            </figure>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="cv-feedback">
                        <div className="cv-wrap-narrow" data-rv="">
                            <p className="cv-eyebrow">Your words</p>
                            <h2 className="cv-fb-h">From the people who own a piece</h2>
                            <p className="cv-fb-ar" lang="ar">
                                القطع لسه جديدة، والكلام اللي هنا هييجي من الناس اللي معاها قطعة، مش منّا. لو عندك واحدة، ابعت
                                صورة ليها أو كلمتين على الرسائل، وهنحطهم هنا.
                            </p>
                            <p className="cv-fb-p">
                                The pieces are new, so the words on this page will come from the people who own one, not from
                                us. If you have a piece, send a photo of it or a few words by message and it goes here.
                            </p>
                            <a className="cv-fb-link" href={DM} target="_blank" rel="noreferrer">Send a photo or a few words</a>
                        </div>
                    </section>
                </main>

                <footer className="cv-footer">
                    <div className="cv-footer-mark">Créova</div>
                    <p className="cv-footer-line" lang="ar">كل قطعة ليها حكاية، ومصنوعة مخصوص عشانك</p>
                    <nav className="cv-footer-nav">
                        {sections.map((section) => (
                            <a key={section.en} href="#shop">{section.en}</a>
                        ))}
                    </nav>
                    <a className="cv-btn cv-btn-ghost cv-footer-btn" href={DM} target="_blank" rel="noreferrer">
                        Order by message
                    </a>
                    <p className="cv-credit">Pieces and photos: the Créova Instagram account, @creova_0.</p>
                </footer>
            </div>
        </main>
    );
}
