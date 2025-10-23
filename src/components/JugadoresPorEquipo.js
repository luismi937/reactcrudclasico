import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/API';

export default function JugadoresPorEquipo(){
  const { id } = useParams();
  const [jugadores, setJugadores] = useState(null);

  useEffect(()=>{
    API.getEquipos().then(r=>{
      const equipo = r.data.find(x => String(x.id)===String(id) || String(x.IdEquipo)===String(id) || String(x.Id)===String(id));
      setJugadores(equipo ? (equipo.jugadores || equipo.Jugadores || []) : []);
    }).catch(()=>setJugadores([]));
  },[id]);
  return (
    <div>
      <h3>Jugadores del equipo</h3>
      <ul className="list-group">
        {jugadores.map(j=> (
          <li key={j.id || j.IdJugador} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{j.nombre || j.Nombre}</strong>
              <div><small>{j.posicion || j.Posicion}</small></div>
            </div>
            <Link to={`/jugador/${j.id || j.IdJugador}`} className="btn btn-sm btn-outline-primary">Detalle</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}