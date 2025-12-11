function LoginModal({ onClose, onLogin }) {
  try {
    const [email, setEmail] = React.useState('');
    const [error, setError] = React.useState('');

    const validateEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!email.trim()) {
        setError('El correo electrónico es requerido');
        return;
      }
      if (!validateEmail(email)) {
        setError('Por favor ingresa un correo electrónico válido');
        return;
      }
      onLogin(email);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-name="login-modal" data-file="components/LoginModal.js">
        <div className="bg-[var(--bg-primary)] rounded-xl shadow-2xl max-w-md w-full p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[var(--primary-color)]">Iniciar Sesión</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-all">
              <div className="icon-x text-xl text-[var(--text-secondary)]"></div>
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Correo Electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="input-field"
                placeholder="tu@email.com"
              />
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
            <button type="submit" className="btn-primary w-full">
              Continuar
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginModal component error:', error);
    return null;
  }
}