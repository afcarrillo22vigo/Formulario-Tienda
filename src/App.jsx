import { useForm } from "react-hook-form";
import { useState } from "react";
import TarjetaTicket from "./Cards/TicketCard";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    defaultValues: {
      empleado: "",
      gravedad: "",
      averia: "",
    },
  });

  const [reportes, setReportes] = useState([]);

  const resolverTicket = (nombreEmpleado) => {
    const reportesFiltrado = reportes.filter(
      (item) => item.empleado !== nombreEmpleado,
    );
    setReportes(reportesFiltrado);
  };

  const onSubmit = handleSubmit((data) => {
    console.log(data);
    setReportes([...reportes, data]);

    reset();
  });

  return (
    <div
      className="container"
      style={{ width: "fit-content", marginTop: "25px" }}
    >
      <div className="card">
        <div className="card-header fw-bold fs-2">Gestión de Incidencias</div>
        <div className="card-body row-gap-3">
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label" htmlFor="empleado">
                Usuario:{" "}
              </label>
              <input
                type="text"
                className="form-control"
                {...register("empleado", {
                  required: {
                    value: true,
                    message: "El nombre del empleado es obligatorio",
                  },
                  minLength: {
                    value: 3,
                    message: "El nombre del empleado es demasiado corto",
                  },
                })}
              />
              {errors.empleado && (
                <span className="fst-italic text-danger">
                  {errors.empleado.message}
                </span>
              )}
            </div>

            <div className="d-flex justify-content-center gap-3">
              <div className="mb-3 flex-fill ">
                <label className="form-label" htmlFor="gravedad">
                  Gravedad Incidencia:{" "}
                </label>
                <select
                  className="form-select"
                  {...register("gravedad", {
                    required: {
                      value: true,
                      message: "La gravedad de la incidencia es obligatoria",
                    },
                  })}
                >
                  <option>Baja</option>
                  <option>Media</option>
                  <option>Urgente</option>
                </select>
                {errors.gravedad && (
                  <span className="fst-italic text-danger">
                    {errors.gravedad.message}
                  </span>
                )}
              </div>
              <div className="mb-3 flex-fill">
                <label className="form-label" htmlFor="averia">
                  Tipo de Avería:{" "}
                </label>
                <select
                  className="form-select"
                  {...register("averia", {
                    required: {
                      value: true,
                      message: "El tipo de avería es obligatorio",
                    },
                  })}
                >
                  <option value="software">Software (Programas)</option>
                  <option value="hardware">Hardware (Piezas Físicas)</option>
                </select>
                {errors.averia && (
                  <span className="fst-italic text-danger">
                    {errors.averia.message}
                  </span>
                )}
              </div>
            </div>

            {watch("averia") === "hardware" && (
              <div className="mb-3">
                <label className="form-label">Número de serie del equipo</label>
                <input
                  type="text"
                  className="form-control"
                  {...register("numSerie", {
                    required: {
                      value: true,
                      message: "El Número de Serie es obligatorio",
                    },
                  })}
                ></input>
                {errors.numSerie && (
                  <span className="fst-italic text-danger">
                    {errors.numSerie.message}
                  </span>
                )}
              </div>
            )}

            <button type="submit" className="btn btn-primary">
              Enviar Incidencia
            </button>

            {/*<pre>{JSON.stringify(reportes, null, 2)}</pre>*/}
          </form>

          <div
            style={{ gridTemplateColumns: "1fr 1fr" }}
            className="d-grid gap-3 mt-5 pt-3 border-top"
          >
            {reportes.map((reporte, index) => (
              <TarjetaTicket
                key={index}
                empleado={reporte.empleado}
                gravedad={reporte.gravedad}
                averia={reporte.averia}
                numSerie={reporte.numSerie}
                onBorrar={resolverTicket}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
