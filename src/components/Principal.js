import React, { useEffect, useState } from 'react';
import API from '../services/API';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function principal(){
  const [equipos, setEquipos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(()=>{
    API.getEquipos()
      .then(r => setEquipos(r.data))
      .catch(e => setError('No se pudieron cargar los equipos'));
  },[]);

  if(error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Página principal - Equipos</h1>
      <div className="row">
        {equipos.map(eq => (
          <div key={eq.id || eq.IdEquipo || eq.Id} className="col-md-4 mb-4">
            <div className="card shadow-sm">
              {(eq.Imagen || eq.foto) && (
                <img src={eq.Imagen || eq.foto} className="card-img-top" alt={eq.Nombre || eq.nombre} />
              )}
              <div className="card-body">
                <h5 className="card-title text-center">{eq.nombre || eq.Nombre || eq.Descripcion || eq.descripcion}</h5>
                <div className="d-grid gap-2 mt-3">
                  <Link to={`/equipos/${eq.id || eq.IdEquipo || eq.Id}`} className="btn btn-primary">Ver Detalle</Link>
                  <Link to={`/equipos/${eq.id || eq.IdEquipo || eq.Id}/jugadores`} className="btn btn-outline-secondary">Ver Jugadores</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}