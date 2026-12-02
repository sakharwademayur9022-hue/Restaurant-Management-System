export default function Header({
  cartCount,
  search,
  onSearch,
  onCartOpen,
  onHome,
  userName,
  onLogout,
}) {
  return (
    <header className="topbar">
      <button className="brand" type="button" onClick={onHome}>
        <div className="lux-brand">
          <span className="brand-icon">L</span>
          <span>LUXJURIS</span>
        </div>
      </button>
      <label className="search">
        <span aria-hidden="true">⌕</span>
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search dishes..."
          aria-label="Search dishes"
        />
      </label>
      <div className="header-actions">
        {userName && <span className="current-user">Hi, {userName}</span>}
        {onLogout && (
          <button className="logout-button" type="button" onClick={onLogout}>
            Logout
          </button>
        )}
        <button className="cart-button" type="button" onClick={onCartOpen}>
          <span aria-hidden="true">🛍</span>
          <span>Cart</span>
          {cartCount > 0 && <b key={cartCount}>{cartCount}</b>}
        </button>
      </div>
    </header>
  )
}
