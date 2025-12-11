function Settings({ userData, onUpdate }) {
  try {
    const [formData, setFormData] = React.useState(userData || {});
    const [saved, setSaved] = React.useState(false);

    const handleSave = () => {
      onUpdate(formData);
      localStorage.setItem('userProfile', JSON.stringify(formData));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    };
    

    return (
      <div className="max-w-4xl mx-auto" data-name="settings" data-file="components/Settings.js">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-2">Configuración</h2>
          <p className="text-[var(--text-secondary)]">Personaliza tu experiencia en CareerBoost</p>
        </div>

        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Imagen de Perfil</h3>
          <div className="flex items-center gap-6">
            <img
              src={formData.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'}
              alt="Perfil"
              className="w-24 h-24 rounded-full object-cover"
            />
            <div>
              <input
                type="text"
                value={formData.profileImage || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, profileImage: e.target.value }))}
                placeholder="URL de la imagen"
                className="input-field mb-2"
              />
              <p className="text-sm text-[var(--text-secondary)]">Ingresa la URL de tu imagen de perfil</p>
            </div>
          </div>
        </div>

        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Preferencias</h3>
          <div className="space-y-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" className="w-5 h-5 text-[var(--primary-color)] rounded" />
              <span className="text-[var(--text-primary)]">Recibir notificaciones de nuevos empleos</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="w-5 h-5 text-[var(--primary-color)] rounded" />
              <span className="text-[var(--text-primary)]">Permitir que mi perfil sea visible para empleadores</span>
            </label>
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={handleSave} className="btn-primary">
            Guardar Cambios
          </button>
          {saved && (
            <div className="flex items-center gap-2 text-[var(--accent-color)] font-medium">
              <div className="icon-check-circle text-xl"></div>
              <span>¡Cambios guardados exitosamente!</span>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Settings component error:', error);
    return null;
  }
}