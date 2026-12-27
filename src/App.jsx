import { useMemo, useState } from 'react'
import './App.css'

const comics = [
  {
    id: 'mua-sao',
    title: 'Mùa Sao Rơi',
    author: 'An Nhiên',
    genre: 'Lãng mạn',
    chapter: 'Chương 24',
    update: '12 phút trước',
    rating: '9.8',
    art: 'starlight',
    cover: '/BiaTruyen/6.png',
    badge: 'Đang hot',
  },
  {
    id: 'tiem-ky-uc',
    title: 'Tiệm Ký Ức',
    author: 'Mochi',
    genre: 'Đời thường',
    chapter: 'Chương 18',
    update: '1 giờ trước',
    rating: '9.6',
    art: 'memory',
    cover: '/BiaTruyen/1.png',
  },
  {
    id: 'duong-den-mat-trang',
    title: 'Đường Đến Mặt Trăng',
    author: 'Hạ Lam',
    genre: 'Phiêu lưu',
    chapter: 'Chương 32',
    update: '3 giờ trước',
    rating: '9.5',
    art: 'moon',
    cover: '/BiaTruyen/2.png',
    badge: 'Mới cập nhật',
  },
  {
    id: 'hoi-ban-tang-may',
    title: 'Hội Bạn Tầng Mây',
    author: 'Taro',
    genre: 'Hài hước',
    chapter: 'Chương 11',
    update: '5 giờ trước',
    rating: '9.4',
    art: 'cloud',
    cover: '/BiaTruyen/3.png',
  },
  {
    id: 'vu-dieu-mua-ha',
    title: 'Vũ Điệu Mùa Hạ',
    author: 'Yuki',
    genre: 'Lãng mạn',
    chapter: 'Chương 27',
    update: 'Hôm qua',
    rating: '9.3',
    art: 'summer',
    cover: '/BiaTruyen/4.png',
  },
  {
    id: 'meo-den-van-phong',
    title: 'Mèo Đen Văn Phòng',
    author: 'Bắp',
    genre: 'Hài hước',
    chapter: 'Chương 08',
    update: 'Hôm qua',
    rating: '9.2',
    art: 'cat',
    cover: '/BiaTruyen/5.png',
  },
]

const categories = ['Tất cả', 'Lãng mạn', 'Phiêu lưu', 'Đời thường', 'Hài hước']

const rankings = [
  { comic: comics[0], score: '128.4K' },
  { comic: comics[1], score: '96.2K' },
  { comic: comics[2], score: '84.7K' },
]

function Icon({ name, size = 20 }) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'search') {
    return <svg {...shared}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
  }
  if (name === 'bookmark') {
    return <svg {...shared}><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z" /></svg>
  }
  if (name === 'arrow') {
    return <svg {...shared}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  }
  if (name === 'sparkle') {
    return <svg {...shared}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>
  }
  if (name === 'menu') {
    return <svg {...shared}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  }
  return null
}

function CoverArt({ art, cover, className = '' }) {
  const artClass = cover ? 'cover-art--image' : `cover-art--${art}`

  return (
    <div className={`cover-art ${artClass} ${className}`} aria-hidden="true">
      {cover ? (
        <img src={cover} alt="" loading="lazy" />
      ) : (
        <>
          <span className="cover-art__sun" />
          <span className="cover-art__orb" />
          <span className="cover-art__horizon" />
          <span className="cover-art__character" />
          <span className="cover-art__spark cover-art__spark--one">✦</span>
          <span className="cover-art__spark cover-art__spark--two">✧</span>
        </>
      )}
    </div>
  )
}

function ComicCard({ comic, saved, onToggleSave }) {
  return (
    <article className="comic-card">
      <a className="comic-card__cover-link" href="#truyen-moi" aria-label={`Đọc ${comic.title}`}>
        <CoverArt art={comic.art} cover={comic.cover} />
      </a>
      <div className="comic-card__details">
        <button
          className={`bookmark-button${saved ? ' is-saved' : ''}`}
          type="button"
          onClick={() => onToggleSave(comic.id)}
          aria-label={saved ? `Bỏ lưu ${comic.title}` : `Lưu ${comic.title}`}
          aria-pressed={saved}
        >
          <Icon name="bookmark" size={17} />
        </button>
        <div className="comic-card__meta">
          <span className="eyebrow">{comic.genre}</span>
          {comic.badge && <span className="comic-card__badge">{comic.badge}</span>}
        </div>
        <h3><a href="#truyen-moi">{comic.title}</a></h3>
        <p>{comic.author} <span aria-hidden="true">·</span> {comic.chapter}</p>
        <span className="comic-card__rating">★ {comic.rating}</span>
      </div>
    </article>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('Tất cả')
  const [search, setSearch] = useState('')
  const [savedComics, setSavedComics] = useState([])

  const visibleComics = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('vi')
    return comics.filter((comic) => {
      const matchesCategory = activeCategory === 'Tất cả' || comic.genre === activeCategory
      const matchesSearch = !query || `${comic.title} ${comic.author} ${comic.genre}`.toLocaleLowerCase('vi').includes(query)
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  function toggleSaved(id) {
    setSavedComics((current) => (
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]
    ))
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#trang-chu" aria-label="TruyenVui.com - Trang chủ">
          <span className="brand__mark">T<span>!</span></span>
          <span className="brand__word">TruyenVui<span>.com</span></span>
        </a>
        <nav className="main-nav" aria-label="Điều hướng chính">
          <a className="main-nav__link is-active" href="#trang-chu">Trang chủ</a>
          <a className="main-nav__link" href="#truyen-moi">Truyện mới</a>
          <a className="main-nav__link" href="#bang-xep-hang">Bảng xếp hạng</a>
        </nav>
        <label className="search-box">
          <Icon name="search" size={18} />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Tìm truyện, tác giả..."
            aria-label="Tìm truyện hoặc tác giả"
          />
        </label>
        <a className="header-cta" href="#truyen-moi">Khám phá <Icon name="arrow" size={16} /></a>
      </header>

      <main id="trang-chu">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="hero-kicker__spark">✳</span> Góc nhỏ cho tâm hồn mê truyện</div>
            <h1 id="hero-title">Mỗi trang truyện,<br />một <span>thế giới</span> mới.</h1>
            <p>Trốn vào những câu chuyện thật hay, gặp những nhân vật thật thương. Hành trình của bạn bắt đầu từ đây.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#truyen-moi">Đọc truyện ngay <Icon name="arrow" size={17} /></a>
              <span className="hero-note"><span className="hero-note__avatars">✿ ☺ ✦</span> Cùng 12K+ độc giả</span>
            </div>
            <div className="hero-stats">
              <div><strong>2.4K<span>+</span></strong><span>câu chuyện</span></div>
              <span className="hero-stats__divider" />
              <div><strong>48K<span>+</span></strong><span>độc giả mỗi ngày</span></div>
              <span className="hero-stats__doodle">↗</span>
            </div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art">
              <span className="hero-art__label">CHUYỆN CỦA TUẦN</span>
              <span className="hero-art__moon" />
              <span className="hero-art__cloud hero-art__cloud--one" />
              <span className="hero-art__cloud hero-art__cloud--two" />
              <span className="hero-art__mountain hero-art__mountain--back" />
              <span className="hero-art__mountain hero-art__mountain--front" />
              <span className="hero-art__figure"><span /></span>
              <span className="hero-art__caption">the little<br />things</span>
              <span className="hero-art__sticker">ĐỌC<br />THỬ!</span>
            </div>
            <div className="hero-feature">
              <div>
                <span className="eyebrow">LÃNG MẠN · CHỮA LÀNH</span>
                <h2>Mùa Sao Rơi</h2>
                <p>Một mùa hè, một lời hứa và những vì sao chưa kịp tắt.</p>
              </div>
              <a className="round-arrow" href="#truyen-moi" aria-label="Đọc Mùa Sao Rơi"><Icon name="arrow" size={19} /></a>
            </div>
            <span className="hero-art-doodle hero-art-doodle--one">✳</span>
            <span className="hero-art-doodle hero-art-doodle--two">✦</span>
          </div>
          <span className="hero-watermark" aria-hidden="true">STORY<br />TIME</span>
        </section>

        <section className="content-layout" id="truyen-moi">
          <div className="discover-column">
            <div className="section-heading">
              <div>
                <span className="section-kicker"><Icon name="sparkle" size={15} /> ĐỌC GÌ HÔM NAY?</span>
                <h2>Truyện dành cho bạn <span>✳</span></h2>
                <p>Những câu chuyện mới nhất vừa lên kệ.</p>
              </div>
              <a className="text-link" href="#truyen-moi">Xem tất cả <Icon name="arrow" size={16} /></a>
            </div>
            <div className="category-list" aria-label="Lọc theo thể loại">
              {categories.map((category) => (
                <button
                  className={`category-chip${activeCategory === category ? ' is-active' : ''}`}
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
            {visibleComics.length > 0 ? (
              <div className="comic-grid">
                {visibleComics.map((comic) => (
                  <ComicCard
                    comic={comic}
                    key={comic.id}
                    saved={savedComics.includes(comic.id)}
                    onToggleSave={toggleSaved}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span>✧</span>
                <h3>Chưa tìm thấy câu chuyện này</h3>
                <p>Thử một từ khóa khác hoặc chọn thể loại khác nhé.</p>
                <button type="button" onClick={() => { setSearch(''); setActiveCategory('Tất cả') }}>Xem tất cả truyện</button>
              </div>
            )}
          </div>

          <aside className="sidebar" id="bang-xep-hang">
            <div className="ranking-panel">
              <div className="ranking-heading">
                <div><span className="section-kicker">ĐỘC GIẢ ĐANG MÊ</span><h2>Đọc nhiều nhất <span>↗</span></h2></div>
                <span className="ranking-period">Tuần này⌄</span>
              </div>
              <ol className="ranking-list">
                {rankings.map(({ comic, score }, index) => (
                  <li className="ranking-item" key={comic.id}>
                    <span className={`ranking-number${index === 0 ? ' is-first' : ''}`}>0{index + 1}</span>
                    <CoverArt art={comic.art} cover={comic.cover} className="ranking-item__cover" />
                    <div className="ranking-item__info">
                      <h3><a href="#truyen-moi">{comic.title}</a></h3>
                      <p>{comic.author}</p>
                      <span>♥ {score} lượt đọc</span>
                    </div>
                  </li>
                ))}
              </ol>
              <a className="ranking-link" href="#truyen-moi">Khám phá bảng xếp hạng <Icon name="arrow" size={16} /></a>
            </div>

            <div className="reading-note">
              <span className="reading-note__scribble">“</span>
              <p>Một chương truyện hay có thể làm dịu cả ngày dài.</p>
              <span className="reading-note__sign">— TruyenVui, đọc một chút vui một ngày</span>
              <span className="reading-note__doodle">✿</span>
            </div>
          </aside>
        </section>

        <section className="newsletter">
          <div className="newsletter__decoration" aria-hidden="true">✳</div>
          <div><span className="section-kicker">BẠN ƠI, ĐỪNG BỎ LỠ</span><h2>Truyện hay mới cập nhật,<br />gửi đến bạn mỗi tuần.</h2></div>
          <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="newsletter-email">Email của bạn</label>
            <input id="newsletter-email" type="email" placeholder="Email của bạn" />
            <button type="submit">Đăng ký <Icon name="arrow" size={17} /></button>
          </form>
          <span className="newsletter__note">Không spam đâu, hứa đó ✿</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#trang-chu"><span className="brand__mark">T<span>!</span></span><span className="brand__word">TruyenVui<span>.com</span></span></a>
        <p>Đọc một chút, vui một ngày. <span>✿</span></p>
        <span className="site-footer__copyright">© 2026 TruyenVui.com</span>
      </footer>
    </div>
  )
}

export default App
