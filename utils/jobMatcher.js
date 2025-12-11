function generateJobRecommendations(userData) {
  const profile = analyzeProfile(userData);
  const skills = profile.skills.map(s => s.toLowerCase());
  
  const jobDatabase = [
    { id: 1, title: 'Desarrollador Full Stack', field: 'Tecnología', description: 'Desarrollo de aplicaciones web completas con tecnologías modernas', skills: ['JavaScript', 'React', 'Node.js'], match: 92 },
    { id: 2, title: 'Analista de Datos', field: 'Análisis', description: 'Análisis de datos empresariales y generación de insights', skills: ['Python', 'SQL', 'Excel'], match: 85 },
    { id: 3, title: 'Diseñador UX/UI', field: 'Diseño', description: 'Diseño de experiencias digitales centradas en el usuario', skills: ['Figma', 'Diseño', 'Prototipado'], match: 78 },
    { id: 4, title: 'Gerente de Proyectos', field: 'Gestión', description: 'Coordinación y supervisión de proyectos empresariales', skills: ['Liderazgo', 'Planificación', 'Comunicación'], match: 88 },
    { id: 5, title: 'Especialista en Marketing Digital', field: 'Marketing', description: 'Estrategias de marketing online y gestión de redes sociales', skills: ['SEO', 'Marketing', 'Redes Sociales'], match: 82 },
    { id: 6, title: 'Ingeniero de Software', field: 'Tecnología', description: 'Desarrollo de soluciones de software escalables', skills: ['Java', 'Python', 'Docker'], match: 90 }
  ];

  const matchedJobs = jobDatabase.map(job => {
    let matchScore = job.match;
    const jobSkills = job.skills.map(s => s.toLowerCase());
    const commonSkills = skills.filter(s => jobSkills.some(js => js.includes(s) || s.includes(js)));
    
    if (commonSkills.length > 0) {
      matchScore = Math.min(95, matchScore + (commonSkills.length * 5));
    }
    
    return { ...job, match: matchScore };
  });

  return matchedJobs.sort((a, b) => b.match - a.match);
}
