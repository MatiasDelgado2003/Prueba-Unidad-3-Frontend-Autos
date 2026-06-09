// CardVehiculo.jsx
const CardVehiculo = ({ patente, horaIngreso, esPermanente }) => {
  return (
    <div style={{
      border: `2px solid ${esPermanente ? 'gold' : 'royalblue'}`,
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      backgroundColor: 'white',
      width: '200px',
      textAlign: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h4>🚗 {patente}</h4>
      <p>🕐 Hora: {horaIngreso}</p>
      <p>🏷️ {esPermanente ? '📌 Permanente' : '🎟️ Visitante'}</p>
    </div>
  );
};

export default CardVehiculo;