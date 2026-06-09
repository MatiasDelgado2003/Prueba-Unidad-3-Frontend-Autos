// ListaVehiculos.jsx
import CardVehiculo from './CardVehiculo';

const ListaVehiculos = ({ vehiculos }) => {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: '10px',
      marginTop: '15px'
    }}>
      {vehiculos.length === 0 ? (
        <p style={{ color: '#666', textAlign: 'center', width: '100%' }}>
          No hay vehículos estacionados
        </p>
      ) : (
        vehiculos.map((vehiculo) => (
          <CardVehiculo
            key={vehiculo.patente}
            patente={vehiculo.patente}
            horaIngreso={vehiculo.horaIngreso}
            esPermanente={vehiculo.esPermanente}
          />
        ))
      )}
    </div>
  );
};

export default ListaVehiculos;