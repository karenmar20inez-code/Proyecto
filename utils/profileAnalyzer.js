function analyzeProfile(userData) {
  const skills = userData.skills.split(',').map(s => s.trim()).filter(s => s);
  const keywords = [
    ...userData.objectives.toLowerCase().split(' '),
    ...userData.goals.toLowerCase().split(' '),
    ...userData.development.toLowerCase().split(' ')
  ];
  
  return {
    skills,
    keywords: keywords.filter(k => k.length > 3),
    experience: userData.development,
    goals: userData.goals
  };
}

function generateCVData(userData) {
  const skills = userData.skills.split(',').map(s => s.trim()).filter(s => s);
  
  return {
    name: userData.name,
    email: userData.email || '',
    phone: userData.phone || '',
    address: userData.address || '',
    title: 'Profesional en Desarrollo',
    objectives: userData.objectives,
    skills,
    development: userData.development,
    goals: userData.goals
  };
}