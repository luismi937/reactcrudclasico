import React, { useEffect, useState } from 'react';
import API from '../services/API';
import { Link } from 'react-router-dom';

export default function PaginaApuestas(){
  const [apuestas, setApuestas] = useState(null);
  const [error, setError] = useState(null);

  function load(){
    API.getApuestas().then(r=>setApuestas(r.data)).catch(()=>setError('No se pudieron cargar apuestas'));
  }

  useEffect(()=>{ load(); },[]);

  function handleDelete(id){
    if(!window.confirm('¿Borrar apuesta?')) return;
    API.deleteApuesta(id).then(()=>load()).catch(()=>alert('Error al borrar'));
  }

  if(error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h2>Apuestas</h2>
      <Link className="btn btn-success mb-3" to="/apuestas/nueva">Nueva Apuesta</Link>
      <table className="table table-striped">
        <thead>
          <tr><th>Id</th><th>Usuario</th><th>Resultado</th><th>Fecha</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {apuestas.map(a=> (
            <tr key={a.IdApuesta || a.id}>
              <td>{a.IdApuesta || a.id}</td>
              <td>{a.Usuario || a.usuario}</td>
              <td>{a.Resultado || a.resultado}</td>
              <td>{a.Fecha || a.fecha}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(a.IdApuesta || a.id)}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}