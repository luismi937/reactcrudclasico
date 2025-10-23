import React, { useState } from 'react';
import API from '../services/API';
import { useNavigate } from 'react-router-dom';

export default function InsertarAPuesta(){
  const [usuario, setUsuario] = useState('');
  const [resultado, setResultado] = useState('');
  const [fecha, setFecha] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault();
    const apuesta = {
      IdApuesta: 0, // valor no importante pero requerido
      Usuario: usuario,
      Resultado: resultado,
      Fecha: fecha
    };
    setLoading(true);
    API.postApuesta(apuesta)
      .then(()=>{
        setLoading(false);
        navigate('/apuestas');
      })
      .catch(()=>{ setLoading(false); alert('Error al insertar apuesta'); });
  }

  return (
    <div>
      <h2>Nueva apuesta</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input className="form-control" value={usuario} onChange={e=>setUsuario(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Resultado (texto)</label>
          <input className="form-control" value={resultado} onChange={e=>setResultado(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Fecha</label>
          <input type="date" className="form-control" value={fecha} onChange={e=>setFecha(e.target.value)} required />
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Enviar apuesta'}</button>
      </form>
    </div>
  );
}