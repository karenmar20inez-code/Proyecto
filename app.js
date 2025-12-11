// --- COMPONENTE TOAST (NOTIFICACIONES) ---
function Toast({ message, type = 'success', onClose }) {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // Se cierra solo a los 3 segundos
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: 'bg-green-600 border-green-700',
    error: 'bg-red-600 border-red-700',
    info: 'bg-blue-600 border-blue-700'
  };

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ'
  };

  return (
    <div 
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-2xl text-white transform transition-all duration-300 ${colors[type]}`}
      style={{ animation: 'slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards' }}
    >
      <div className="flex items-center justify-center w-6 h-6 bg-white bg-opacity-20 rounded-full font-bold text-sm">
        {icons[type]}
      </div>
      <p className="font-medium">{message}</p>
      <button 
        onClick={onClose}
        className="ml-4 hover:bg-white hover:bg-opacity-20 rounded p-1 transition-colors"
      >
        ✕
      </button>
    </div>
  );
}

// --- ERROR BOUNDARY ---
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <p className="text-gray-600 mb-4">Lo sentimos, ocurrió un error inesperado.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- COMPONENTE PRINCIPAL APP ---
function App() {
  try {
    const [currentView, setCurrentView] = React.useState('profile');
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const [userData, setUserData] = React.useState(null);
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showLoginModal, setShowLoginModal] = React.useState(false);
    const [darkMode, setDarkMode] = React.useState(false);
    
    // ESTADO PARA LAS NOTIFICACIONES (TOAST)
    const [toast, setToast] = React.useState(null);

    React.useEffect(() => {
      const savedData = localStorage.getItem('userProfile');
      const savedTheme = localStorage.getItem('theme');
      if (savedData) {
        setUserData(JSON.parse(savedData));
        setIsLoggedIn(true);
      }
      if (savedTheme === 'dark') {
        setDarkMode(true);
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    }, []);

    // FUNCIÓN AUXILIAR PARA LANZAR NOTIFICACIONES
    const showToast = (message, type = 'success') => {
      setToast({ message, type });
    };

    const toggleSidebar = () => {
      setSidebarOpen(!sidebarOpen);
    };

    const toggleDarkMode = () => {
      const newMode = !darkMode;
      setDarkMode(newMode);
      if (newMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        showToast('Modo Oscuro Activado 🌙', 'info');
      } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        showToast('Modo Claro Activado ☀️', 'info');
      }
    };

    const handleProfileSubmit = (profileData) => {
      setUserData(profileData);
      setIsLoggedIn(true);
      localStorage.setItem('userProfile', JSON.stringify(profileData));
      
      // LANZAMOS NOTIFICACIÓN DE ÉXITO
      showToast('¡Perfil guardado correctamente!', 'success');
      
      setCurrentView('recommendations');
    };

    const handleLogin = () => {
      setShowLoginModal(true);
    };

    const handleLoginSubmit = (email) => {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      if (!userData) {
        setUserData({ email, name: email.split('@')[0] });
      }
      // LANZAMOS NOTIFICACIÓN DE LOGIN
      showToast(`¡Bienvenido de nuevo, ${email.split('@')[0]}!`, 'success');
    };

    const handleLogout = () => {
      setIsLoggedIn(false);
      setUserData(null);
      localStorage.removeItem('userProfile');
      setCurrentView('profile');
      // LANZAMOS NOTIFICACIÓN DE LOGOUT
      showToast('Has cerrado sesión correctamente', 'info');
    };

    return (
      <div className="min-h-screen bg-[var(--bg-secondary)]" data-name="app" data-file="app.js">
        {/* Estilos para la animación del Toast */}
        <style>
          {`
            @keyframes slideUp {
              from { transform: translateY(100%); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
          `}
        </style>

        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)}
            onLogin={handleLoginSubmit}
          />
        )}
        
        <TopBar 
          userData={userData}
          isLoggedIn={isLoggedIn}
          onLogin={handleLogin}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuToggle={toggleSidebar}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
        
        <div className="flex relative">
          <Sidebar 
            isOpen={sidebarOpen}
            toggleSidebar={toggleSidebar}
            currentView={currentView}
            onViewChange={setCurrentView}
            hasProfile={!!userData}
          />
          
          <main className="flex-1 w-full transition-all duration-300">
            <div className="p-8 max-w-7xl mx-auto min-h-[calc(100vh-73px-200px)]">
              {currentView === 'profile' && (
                <ProfileForm onSubmit={handleProfileSubmit} initialData={userData} />
              )}
              {currentView === 'recommendations' && userData && (
                <JobRecommendations userData={userData} searchQuery={searchQuery} />
              )}
              {currentView === 'cv' && userData && (
                <CVGenerator userData={userData} />
              )}
              {currentView === 'settings' && (
                <Settings userData={userData} onUpdate={setUserData} />
              )}
            </div>
            
            <Footer />
          </main>
        </div>

        {/* RENDERIZADO DEL TOAST (SI EXISTE) */}
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

// Renderizado de la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);