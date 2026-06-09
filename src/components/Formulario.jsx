// Formulario.jsx
import { useState} from 'react';

const Formulario = ({ agregarVehiculo, capacidadTotal, vehiculosActuales }) => {
  const [patente, setPatente] = useState('');
  const [esPermanente, setEsPermanente] = useState(false);
  const  [error, setError] = useState('');

  // Validar formato de patente (4 letras + 2 números)
  const validarPatente = (patente) => {
    const regex = /^[A-Za-z]{4}[0-9]{2}$/;
    return regex.test(patente);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar campos vacíos
    if (!patente.trim()) {
      setError('La patente es obligatoria');
      return;
    }
    
    // Validar formato de patente
    if (!validarPatente(patente)) {
      setError(' formato invalido. Ejemplo: ABCD12 (4 letras + 2 numeros)');
      return;
    }
    
    // Validar que no exceda la capacidad
    if (vehiculosActuales.lenght >= capacidadTotal) {
      setError(' Estacionamiento lleno. Capacidad Maxima: ${capacidadTotal} vehiculos');
      return;
    }
    
    // Validar patente duplicada
    const patenteExiste = vehiculosActuales.some(
      (v) => v.patente.toUpperCase() === patente.toUpperCase()
    );
    
    if (patenteExiste) {
      setError('Esta patente ya esta registrada en el estacionamiento');
      return;
    }
    
    // Crear nuevo vehículo
    const nuevoVehiculo = {
      patente: patente.toUpperCase(),
      horaingreso: new Date().toLocaleDateString(),
      esPermanente: esPermanente,
      id: Date.now()
    };
    
    agregarVehiculo(nuevoVehiculo);





    
    
    // Limpiar formulario
    setPatente('');
    setEsPermanente(false);
    setError('');
  };
  
  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    }}>
      {error && (
        <div style={{
          backgroundColor: '#ffebee',
          color: '#c62828',
          padding: '10px',
          borderRadius: '5px',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}
      
      <div>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Patente (4 letras + 2 números):
        </label>
        <input
          type="text"
          value={patente}
          onChange={(e) => setPatente(e.target.value)}
          placeholder="Ej: ABCD12"
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            fontSize: '16px'
          }}
        />
      </div>
      
      <div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            checked={esPermanente}
            onChange={(e) => setEsPermanente(e.target.checked)}
          />
          🏷️ Vehículo Permanente (pase especial)
        </label>
      </div>
      
      <button
        type="submit"
        style={{
          backgroundColor: '#4169E1',
          color: 'white',
          padding: '12px',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        🚗 Registrar Vehículo
      </button>
    </form>
  );
};

export default Formulario;