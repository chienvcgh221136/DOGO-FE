import './Pagination.css'

interface Props {
  page: number
  pages: number
  total: number
  onPage: (p: number) => void
}

export default function Pagination({ page, pages, total, onPage }: Props) {
  if (pages <= 1) return null

  // Tạo dãy số trang có dấu "..." thông minh
  const getRange = (): (number | '...')[] => {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
    const range: (number | '...')[] = []
    // luôn show trang 1
    range.push(1)
    if (page > 3) range.push('...')
    for (let i = Math.max(2, page - 1); i <= Math.min(pages - 1, page + 1); i++) {
      range.push(i)
    }
    if (page < pages - 2) range.push('...')
    // luôn show trang cuối
    range.push(pages)
    return range
  }

  return (
    <nav className="pgn" aria-label="Phân trang">
      <span className="pgn__total">{total} kết quả</span>

      <div className="pgn__controls">
        {/* Prev */}
        <button
          className="pgn__btn pgn__btn--arrow"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          aria-label="Trang trước"
        >
          ‹
        </button>

        {/* Pages */}
        {getRange().map((p, i) =>
          p === '...'
            ? <span key={`dot-${i}`} className="pgn__dots">…</span>
            : <button
                key={p}
                className={`pgn__btn ${p === page ? 'pgn__btn--active' : ''}`}
                onClick={() => onPage(p as number)}
              >
                {p}
              </button>
        )}

        {/* Next */}
        <button
          className="pgn__btn pgn__btn--arrow"
          onClick={() => onPage(page + 1)}
          disabled={page === pages}
          aria-label="Trang sau"
        >
          ›
        </button>
      </div>
    </nav>
  )
}
