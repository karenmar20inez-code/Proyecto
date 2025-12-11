function JobRecommendations({ userData, searchQuery }) {
  try {
    const [jobs, setJobs] = React.useState([]);
    // Estado de carga para el efecto visual
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
      // Simulamos tiempo de carga de 1.5 segundos para mostrar el Skeleton
      setIsLoading(true);
      const timer = setTimeout(() => {
        const recommendations = generateJobRecommendations(userData);
        setJobs(recommendations);
        setIsLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }, [userData]);

    const filteredJobs = jobs.filter(job => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        job.title.toLowerCase().includes(query) ||
        job.field.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
      );
    });

    // COMPONENTE SKELETON (Tarjeta de carga falsa)
    const JobSkeleton = () => (
      <div className="card animate-pulse">
        <div className="flex items-start justify-between mb-4">
          <div className="w-full">
            {/* Título falso */}
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
            {/* Subtítulo falso */}
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
          {/* Badge falso */}
          <div className="h-8 w-16 bg-gray-200 rounded-full ml-4"></div>
        </div>
        {/* Descripción falsa (3 líneas) */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
        {/* Tags falsos */}
        <div className="flex gap-2">
          <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
          <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
          <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    );

    return (
      <div data-name="job-recommendations" data-file="components/JobRecommendations.js">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-2">Empleos Recomendados</h2>
          <p className="text-[var(--text-secondary)]">Encuentra oportunidades perfectas para tu perfil</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {isLoading ? (
            // Si está cargando, mostramos 4 esqueletos
            <>
              <JobSkeleton />
              <JobSkeleton />
              <JobSkeleton />
              <JobSkeleton />
            </>
          ) : (
            // Si ya cargó, mostramos los trabajos reales
            filteredJobs.map(job => (
              <div key={job.id} className="card hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">{job.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm">{job.field}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-100 text-[var(--primary-color)] px-3 py-1 rounded-full text-sm font-bold border-2 border-[var(--primary-color)]">
                    <div className="icon-check-circle text-base"></div>
                    {job.match}%
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] mb-4">{job.description}</p>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, idx) => (
                    <span key={idx} className="bg-blue-100 text-[var(--primary-color)] px-3 py-1 rounded-full text-sm font-medium border border-blue-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {!isLoading && filteredJobs.length === 0 && (
          <div className="card text-center py-12">
            <div className="icon-search text-4xl text-[var(--text-secondary)] mb-4 mx-auto w-fit"></div>
            <p className="text-[var(--text-secondary)]">No se encontraron empleos que coincidan con tu búsqueda</p>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('JobRecommendations component error:', error);
    return null;
  }
}