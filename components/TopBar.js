function TopBar({ userData, isLoggedIn, onLogin, onLogout, searchQuery, onSearchChange, onMenuToggle, darkMode, onToggleDarkMode }) {
  try {
    const [showDropdown, setShowDropdown] = React.useState(false);
    const dropdownRef = React.useRef(null);

    React.useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setShowDropdown(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
      <header className="bg-[var(--bg-primary)] border-b border-[var(--border-color)] sticky top-0 z-50 transition-colors duration-300" data-name="topbar" data-file="components/TopBar.js">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={onMenuToggle} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-200 transition-colors"
            >
              <div className="icon-menu text-xl"></div>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-md">
                <div className="icon-rocket text-xl text-white"></div>
              </div>
              <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">CareerBoost</h1>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <div className="icon-search absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400"></div>
              <input
                type="text"
                placeholder="Buscar empleos por título, sector o habilidad..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onToggleDarkMode}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all text-gray-700 dark:text-gray-200"
              aria-label="Toggle dark mode"
            >
              <div className={`${darkMode ? 'icon-sun' : 'icon-moon'} text-xl`}></div>
            </button>
            
            {isLoggedIn && userData ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  // CORRECCIÓN PERFIL: Colores explícitos para modo oscuro
                  className="flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg px-3 py-2 transition-all border border-transparent focus:border-gray-200 dark:focus:border-gray-700"
                >
                  <img
                    src={userData.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'}
                    alt={userData.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-700"
                  />
                  <span className="font-medium text-gray-700 dark:text-gray-200 hidden sm:inline">{userData.name}</span>
                  <div className={`icon-chevron-down text-sm text-gray-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`}></div>
                </button>
                
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50">
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-all"
                    >
                      <div className="icon-log-out text-lg"></div>
                      <span>Cerrar Sesión</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // CORRECCIÓN BOTÓN INICIAR SESIÓN: Colores fijos (Azul fondo, Blanco texto)
              <button 
                onClick={onLogin} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium shadow-md transition-transform hover:scale-105 active:scale-95"
              >
                Iniciar Sesión
              </button>
            )}
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('TopBar component error:', error);
    return null;
  }
}