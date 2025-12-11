function Footer({ sidebarOpen }) {
  try {
    return (
      <footer 
        className={`bg-[var(--bg-primary)] border-t-2 border-[var(--border-color)] py-12 transition-all duration-300 relative z-10 ${sidebarOpen ? 'lg:ml-[var(--sidebar-width)]' : 'ml-0'}`}
        data-name="footer" 
        data-file="components/Footer.js"
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center shadow-md">
                <div className="icon-rocket text-xl text-white"></div>
              </div>
              <div>
                <h3 className="font-bold text-[var(--primary-color)]">CareerBoost</h3>
                <p className="text-xs text-[var(--text-secondary)]">Tu Impulso Profesional</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a 
                href="https://instagram.com/careerboost" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link bg-[var(--primary-color)] text-white shadow-md hover:shadow-lg hover:bg-[var(--accent-color)]"
                aria-label="Instagram"
              >
                <div className="icon-instagram text-xl"></div>
              </a>
              <a 
                href="mailto:contacto@careerboost.com"
                className="social-link bg-[var(--secondary-color)] text-white shadow-md hover:shadow-lg hover:bg-[var(--primary-color)]"
                aria-label="Email"
              >
                <div className="icon-mail text-xl"></div>
              </a>
            </div>

            <div>
              <p className="text-sm text-[var(--text-secondary)]">
                © 2025 CareerBoost. Todos los derechos reservados.
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Impulsando carreras profesionales
              </p>
            </div>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}