function ProfileForm({ onSubmit, initialData }) {
  try {
    const [formData, setFormData] = React.useState(initialData || {
      name: '',
      email: '',
      phone: '',
      address: '',
      goals: '',
      objectives: '',
      skills: '',
      development: '',
      profileImage: ''
    });

    const [errors, setErrors] = React.useState({});
    // Estado para mostrar "Guardando..." en el botón
    const [isSaving, setIsSaving] = React.useState(false);

    const handleChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: '' }));
      }
    };

    const validate = () => {
      const newErrors = {};
      if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
      if (!formData.goals.trim()) newErrors.goals = 'Las metas son requeridas';
      if (!formData.objectives.trim()) newErrors.objectives = 'Los objetivos son requeridos';
      if (!formData.skills.trim()) newErrors.skills = 'Las habilidades son requeridas';
      if (!formData.development.trim()) newErrors.development = 'El desarrollo profesional es requerido';
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validate();
      if (Object.keys(newErrors).length === 0) {
        setIsSaving(true);
        // Simulamos un pequeño delay para que se vea la animación
        setTimeout(() => {
            onSubmit(formData);
            setIsSaving(false);
        }, 800);
      } else {
        setErrors(newErrors);
      }
    };

    return (
      <div className="card max-w-4xl mx-auto" data-name="profile-form" data-file="components/ProfileForm.js">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-2">Perfil Profesional</h2>
          <p className="text-[var(--text-secondary)]">Completa tu información para recibir recomendaciones personalizadas</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Nombre Completo</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="input-field"
              placeholder="Ej: Juan Pérez"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Correo Electrónico</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="input-field"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Teléfono</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="input-field"
                placeholder="+52 123 456 7890"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Dirección</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="input-field"
              placeholder="Ciudad, País"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Objetivos Profesionales</label>
            <textarea
              value={formData.objectives}
              onChange={(e) => handleChange('objectives', e.target.value)}
              className="input-field min-h-24"
              placeholder="Describe tus objetivos profesionales a corto y largo plazo"
            />
            {errors.objectives && <p className="text-red-500 text-sm mt-1">{errors.objectives}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Metas</label>
            <textarea
              value={formData.goals}
              onChange={(e) => handleChange('goals', e.target.value)}
              className="input-field min-h-24"
              placeholder="¿Qué metas específicas quieres alcanzar?"
            />
            {errors.goals && <p className="text-red-500 text-sm mt-1">{errors.goals}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Habilidades</label>
            <textarea
              value={formData.skills}
              onChange={(e) => handleChange('skills', e.target.value)}
              className="input-field min-h-24"
              placeholder="Lista tus habilidades principales separadas por comas"
            />
            {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Desarrollo Profesional</label>
            <textarea
              value={formData.development}
              onChange={(e) => handleChange('development', e.target.value)}
              className="input-field min-h-24"
              placeholder="Describe tu experiencia y desarrollo profesional"
            />
            {errors.development && <p className="text-red-500 text-sm mt-1">{errors.development}</p>}
          </div>

          <button 
            type="submit" 
            disabled={isSaving}
            className={`btn-primary w-full flex items-center justify-center gap-2 ${isSaving ? 'opacity-80 cursor-wait' : ''}`}
          >
            {isSaving ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Guardando Perfil...
                </>
            ) : (
                'Generar Perfil Profesional'
            )}
          </button>
        </form>
      </div>
    );
  } catch (error) {
    console.error('ProfileForm component error:', error);
    return null;
  }
}