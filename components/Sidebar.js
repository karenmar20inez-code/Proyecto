function Sidebar({ isOpen, toggleSidebar, currentView, onViewChange, hasProfile }) {
  try {
    // Definimos los items DENTRO del render para usar lógica dinámica (como hasProfile)
    const menuItems = [
      { 
        id: 'profile', 
        label: 'Datos del Perfil', 
        icon: 'user', 
        // DINAMISMO 1: Si tiene perfil, mostramos estado 'success'
        status: hasProfile ? 'success' : 'pending' 
      },
      { 
        id: 'recommendations', 
        label: 'Empleos Recomendados', 
        icon: 'briefcase', 
        disabled: !hasProfile,
        // DINAMISMO 2: Un badge de notificación si el perfil está listo
        badge: hasProfile ? '3 Nuevos' : null,
        badgeColor: 'bg-red-500'
      },
      { 
        id: 'cv', 
        label: 'Generar CV', 
        icon: 'file-text', 
        disabled: !hasProfile 
      },
      { 
        id: 'settings', 
        label: 'Configuración', 
        icon: 'settings' 
      }
    ];

    return (
      <React.Fragment>
        {/* OVERLAY (Fondo oscuro para móvil) */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 top-[73px]"
            onClick={toggleSidebar} 
          />
        )}

        {/* SIDEBAR */}
        <aside 
          className={`fixed left-0 top-[73px] bottom-0 bg-[var(--bg-primary)] border-r border-[var(--border-color)] transition-transform duration-300 z-40 shadow-xl overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          style={{ width: 'var(--sidebar-width, 260px)' }}
          data-name="sidebar" 
          data-file="components/Sidebar.js"
        >
          {/* CABECERA */}
          <div className="flex justify-between items-center p-4 border-b border-[var(--border-color)]">
            <h2 className="font-bold text-[var(--text-primary)]">Menú</h2>
            <button 
              onClick={toggleSidebar}
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-[var(--text-primary)]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      if (!item.disabled) {
                        onViewChange(item.id);
                        if (window.innerWidth < 1024) toggleSidebar(); 
                      }
                    }}
                    disabled={item.disabled}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 font-medium group
                      ${currentView === item.id 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 transform scale-[1.02]' // Activo
                        : item.disabled 
                          ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' // Deshabilitado
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:translate-x-1' // Inactivo
                      }`}
                  >
                    {/* Contenedor Izquierdo (Icono + Texto) */}
                    <div className="flex items-center gap-3">
                      <div className={`icon-${item.icon} text-xl ${currentView === item.id ? 'animate-pulse' : ''}`}></div>
                      <span>{item.label}</span>
                    </div>

                    {/* ELEMENTOS DINÁMICOS (Derecha) */}
                    <div className="flex items-center">
                      
                      {/* 1. Icono de Check si el perfil está completo */}
                      {item.status === 'success' && (
                        <span className={`flex items-center justify-center w-5 h-5 rounded-full ${currentView === item.id ? 'bg-white text-blue-600' : 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300'}`}>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                      )}

                      {/* 2. Badge de Notificación (Ej: "3 Nuevos") */}
                      {item.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ml-2 shadow-sm
                          ${currentView === item.id 
                            ? 'bg-white text-blue-600' 
                            : 'bg-red-500 text-white animate-bounce'
                          }`}>
                          {item.badge}
                        </span>
                      )}

                      {/* 3. Candado si está bloqueado */}
                      {item.disabled && (
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                         </svg>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Pie del Sidebar (Opcional - Info extra) */}
          {hasProfile && (
             <div className="p-4 mt-auto border-t border-[var(--border-color)]">
                <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-3 text-xs text-blue-800 dark:text-blue-200">
                  <p className="font-bold mb-1">Tu perfil está al 100%</p>
                  <div className="w-full bg-blue-200 dark:bg-blue-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-full"></div>
                  </div>
                </div>
             </div>
          )}
        </aside>
      </React.Fragment>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}