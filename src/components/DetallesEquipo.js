import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/API';

export default function DetallesEquipo(){
  const { id } = useParams();
  const [equipo, setEquipo] = useState(null);

  useEffect(()=>{
    API.getEquipos().then(r=>{
      const list = r.data;
      const match = list.find(x => String(x.id)===String(id) || String(x.IdEquipo)===String(id) || String(x.Id)===String(id));
      setEquipo(match || null);
    }).catch(()=>setEquipo(null));
  },[id]);
  if(!equipo) return <div className="alert alert-warning">Equipo no encontrado</div>;

  return (
    <div>
      <h2>{equipo.nombre || equipo.Nombre || equipo.Descripcion}</h2>
      <p>{equipo.descripcion || equipo.Descripcion || ''}</p>
      {equipo.jugadores && (
        <div>
          <h4>Jugadores</h4>
          <ul className="list-group">
            {equipo.jugadores.map(j => (
              <li key={j.id || j.IdJugador} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{j.nombre || j.Nombre}</strong><br/>
                  <small>{j.posicion || j.Posicion}</small>
                </div>
                <Link to={`/jugador/${j.id || j.IdJugador}`} className="btn btn-sm btn-outline-primary">Ver</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link to="/equipos" className="btn btn-link mt-3">Volver a equipos</Link>
    </div>
  );
}