import { useState, useEffect } from 'react';
import Formulario from './components/Formulario';
import ListaVehiculos from './components/ListaVehiculos';
import './index.css';

function App() {
  // Estado principal: lista de vehículos
  const [vehiculos, setVehiculos] = useState([]);
  
  // Capacidad total del estacionamiento
  const CAPACIDAD_TOTAL = 10;
  
  // Cargar datos desde LocalStorage al iniciar
  useEffect(() => {
    const vehiculosGuardados = localStorage.getItem('vehiculos');
    if (vehiculosGuardados) {
      setVehiculos(JSON.parse(vehiculosGuardados));
    }
  }, []);
  
  // Guardar datos en LocalStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
  }, [vehiculos]);
  
  // Función para agregar vehículo (Lifting State Up)
  const agregarVehiculo = (nuevoVehiculo) => {
    setVehiculos([...vehiculos, nuevoVehiculo]);
  };
  
  // Calcular cupos disponibles
  const cuposDisponibles = CAPACIDAD_TOTAL - vehiculos.length;

  return (
    <div className="main-container">
      {/* Header semántico */}
      <header>
        <h1>🚗 Sistema de Gestión de Estacionamientos</h1>
        <div className="cupos-disponibles">
          📊 Cupos disponibles: {cuposDisponibles} / {CAPACIDAD_TOTAL}
        </div>
      </header>

      {/* Main semántico */}
      <main style={{ width: '100%' }}>
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '10px',
          marginBottom: '20px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <h3>📝 Registrar nuevo vehículo</h3>
          <Formulario 
            agregarVehiculo={agregarVehiculo}
            capacidadTotal={CAPACIDAD_TOTAL}
            vehiculosActuales={vehiculos}
          />
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <h3>🚙 Vehículos estacionados ({vehiculos.length})</h3>
          <ListaVehiculos vehiculos={vehiculos} />
        </div>
      </main>

      {/* Footer semántico */}
      <footer>
        <p>© 2024 - Sistema de Gestión de Estacionamientos</p>
        <p>Programación Front End TI3031</p>
      </footer>
    </div>
  );
}

export default App;
