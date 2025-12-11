# CareerBoost - Tu Impulso Profesional

## Descripción
Aplicación web vibrante e intuitiva que impulsa tu carrera profesional. Descubre oportunidades laborales perfectas para ti y crea CV impactantes en minutos con nuestro diseño dinámico y llamativo.

## Características Principales

### 1. Formulario de Perfil
- Captura información del usuario: nombre, objetivos, metas, habilidades y desarrollo profesional
- Validación de campos requeridos
- Almacenamiento local de datos

### 2. Sistema de Recomendaciones
- Análisis inteligente del perfil del usuario
- Generación de recomendaciones personalizadas de empleos
- Porcentaje de compatibilidad basado en habilidades y objetivos
- Filtrado por título, sector o habilidad mediante barra de búsqueda

### 3. Generador de CV
- Creación automática de CV profesional
- Visualización previa del documento
- Función de descarga (en desarrollo)

### 4. Interfaz de Usuario
- **Top Bar**: navegación principal, búsqueda, perfil de usuario y sesión
- **Sidebar**: menú lateral colapsable con acceso a todas las secciones
- **Footer**: derechos reservados, enlaces a redes sociales (Instagram) y correo electrónico
- **Diseño responsivo**: adaptado para móviles y escritorio
- **Animaciones dinámicas**: botones con efectos de escala y transiciones suaves

### 5. Configuración
- Gestión de imagen de perfil
- Preferencias de notificaciones
- Opciones de privacidad

## Estructura del Proyecto

```
├── index.html                    # Punto de entrada principal
├── app.js                        # Componente principal y gestión de estado
├── components/
│   ├── TopBar.js                # Barra de navegación superior
│   ├── Sidebar.js               # Menú lateral
│   ├── ProfileForm.js           # Formulario de datos del perfil
│   ├── JobRecommendations.js    # Vista de empleos recomendados
│   ├── CVGenerator.js           # Generador de CV
│   └── Settings.js              # Panel de configuración
└── utils/
    ├── profileAnalyzer.js       # Análisis de perfil de usuario
    └── jobMatcher.js            # Lógica de recomendaciones
```

## Tecnologías Utilizadas
- React 18
- TailwindCSS con paleta de colores vibrante
- Lucide Icons
- LocalStorage para persistencia de datos

## Diseño
- **Paleta de Colores**: Rojo coral (#ff6b6b), amarillo brillante (#ffe66d), turquesa (#4ecdc4)
- **Estilo**: Moderno, vibrante y energético
- **Gradientes**: Uso de degradados en títulos y elementos destacados
- **Interacciones**: Transiciones suaves y efectos hover mejorados

## Estado Actual
✅ Formulario de perfil completo con validación
✅ Sistema de recomendaciones funcional
✅ Generador de CV con vista previa
✅ Navegación completa entre secciones
✅ Diseño responsivo
🚧 Descarga de CV en PDF (próximamente)
🚧 Sistema de autenticación completo (próximamente)

---

*Última actualización: Diciembre 2025*