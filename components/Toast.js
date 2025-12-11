function Toast({ message, type = 'success', onClose }) {
  // Efecto para auto-cerrarse después de 3 segundos
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: 'bg-green-500 border-green-600',
    error: 'bg-red-500 border-red-600',
    info: 'bg-blue-500 border-blue-600'
  };

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ'
  };

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-2xl text-white transform transition-all duration-500 animate-slide-up ${colors[type]}`}>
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