function CVGenerator({ userData }) {
  try {
    const [cvData, setCvData] = React.useState(null);
    const [profileImage, setProfileImage] = React.useState(userData.profileImage || '');
    const [isGenerating, setIsGenerating] = React.useState(false); // Estado para feedback visual

    React.useEffect(() => {
      const generated = generateCVData(userData);
      setCvData(generated);
    }, [userData]);

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProfileImage(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };

    // --- FUNCIÓN DE DESCARGA PDF ---
    const handleDownload = () => {
      setIsGenerating(true);
      const element = document.getElementById('cv-preview'); // Seleccionamos por ID
      
      const opt = {
        margin:       0,
        filename:     `CV_${cvData.name.replace(/\s+/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true }, // useCORS es vital para que salga la foto
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      // Generamos el PDF
      html2pdf().set(opt).from(element).save().then(() => {
        setIsGenerating(false);
      });
    };

    if (!cvData) return null;

    return (
      <div data-name="cv-generator" data-file="components/CVGenerator.js">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-1">Curriculum Vitae</h2>
            <p className="text-[var(--text-secondary)]">Tu perfil profesional listo para descargar</p>
          </div>
          <button 
            onClick={handleDownload} 
            disabled={isGenerating}
            className={`btn-primary flex items-center gap-2 ${isGenerating ? 'opacity-75 cursor-wait' : ''}`}
          >
            {isGenerating ? (
               // Spinner simple
               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
            ) : (
               <div className="icon-download text-lg"></div>
            )}
            {isGenerating ? 'Generando...' : 'Descargar PDF'}
          </button>
        </div>

        {/* AGREGADO ID="cv-preview" AQUÍ PARA QUE LA LIBRERÍA SEPA QUÉ IMPRIMIR */}
        <div id="cv-preview" className="bg-white rounded-xl shadow-2xl max-w-4xl mx-auto overflow-hidden">
          {/* Header Section */}
          <div className="bg-[var(--primary-color)] px-8 py-10">
            <div className="flex items-start gap-8">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'}
                    alt={cvData.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl bg-white"
                  />
                  {/* El input de archivo no debe salir en el PDF, html2pdf suele ignorar inputs ocultos pero el label sí podría salir si no tenemos cuidado. Para imprimir, es mejor que se vea limpio. */}
                  <label className="absolute bottom-0 right-0 cursor-pointer data-html2canvas-ignore"> 
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <div className="icon-camera text-lg text-[var(--primary-color)]"></div>
                    </div>
                  </label>
                </div>
              </div>
              <div className="flex-1 text-white pt-2">
                <h1 className="text-4xl font-bold mb-3">{cvData.name}</h1>
                <p className="text-xl text-white text-opacity-90 font-light mb-4">{cvData.title}</p>
                <div className="space-y-2 text-sm">
                  {cvData.email && (
                    <div className="flex items-center gap-2">
                      <div className="icon-mail text-base"></div>
                      <span>{cvData.email}</span>
                    </div>
                  )}
                  {cvData.phone && (
                    <div className="flex items-center gap-2">
                      <div className="icon-phone text-base"></div>
                      <span>{cvData.phone}</span>
                    </div>
                  )}
                  {cvData.address && (
                    <div className="flex items-center gap-2">
                      <div className="icon-map-pin text-base"></div>
                      <span>{cvData.address}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-8 space-y-8 text-left">
            {/* Professional Objectives */}
            <div>
              <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <div className="icon-target text-xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Objetivos Profesionales</h3>
              </div>
              <p className="text-gray-600 leading-relaxed pl-13">{cvData.objectives}</p>
            </div>

            {/* Skills */}
            <div>
              <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <div className="icon-award text-xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Competencias Clave</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pl-13">
                {cvData.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-lg border-l-4 border-[var(--primary-color)]">
                    <div className="icon-check-circle text-base text-[var(--primary-color)]"></div>
                    <span className="font-medium text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Development */}
            <div>
              <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <div className="icon-briefcase text-xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Experiencia y Desarrollo</h3>
              </div>
              <p className="text-gray-600 leading-relaxed pl-13">{cvData.development}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">Curriculum Vitae - Generado por CareerBoost</p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CVGenerator component error:', error);
    return null;
  }
}