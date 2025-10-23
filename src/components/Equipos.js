import React, { useEffect, useState } from 'react';
import API from '../services/API';
import { Link } from 'react-router-dom';

export default function Equipos(){
  const [equipos, setEquipos] = useState(null);
  useEffect(()=>{
    API.getEquipos().then(r=>setEquipos(r.data)).catch(()=>setEquipos([]));
  },[]);

  return (
    <div>
      <h2>Equipos</h2>
      <div className="row">
        {equipos.map(eq => (
          <div className="col-md-4 mb-3" key={eq.id || eq.IdEquipo || eq.Id}>
            <div className="card">
              { (eq.foto || eq.Imagen) && <img src={eq.foto || eq.Imagen} className="card-img-top" alt=""/> }
              <div className="card-body">
                <h5 className="card-title">{eq.nombre || eq.Nombre || eq.Descripcion}</h5>
                <p className="card-text">{eq.descripcion || eq.Descripcion || ''}</p>
                <Link className="btn btn-primary me-2" to={`/equipos/${eq.id || eq.IdEquipo || eq.Id}`}>Ver detalle</Link>
                <Link className="btn btn-secondary" to={`/equipos/${eq.id || eq.IdEquipo || eq.Id}/jugadores`}>Jugadores</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}