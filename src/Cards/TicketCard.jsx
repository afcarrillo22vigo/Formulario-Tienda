function TarjetaTicket({ empleado, gravedad, averia, numSerie, onBorrar }) {
  return (
    <div className="card border-success">
      <div className="card-body d-flex justify-content-between align-items-center gap-4 p-3">
        <div className="text-start">
          <p className="fs-5 fw-bold mb-1">Empleado: {empleado}</p>
          <p className="mb-1">Gravedad: {gravedad}</p>
          <p className="mb-1">Averia: {averia}</p>

          {numSerie && <p className="mb-0">Número de serie: {numSerie}</p>}
        </div>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onBorrar(empleado)}
        >
          Borrar
        </button>
      </div>
    </div>
  );
}

export default TarjetaTicket;
