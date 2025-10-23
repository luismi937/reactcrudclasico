import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/API';
import LOADING from '../components/Loading';


export default function DetallesJugador(){
const { id } = useParams();
const [jugador, setJugador] = useState(null);


useEffect(()=>{
API.getEquipos().then(r=>{
const equipos = r.data || [];
const all = equipos.flatMap(e=> (e.jugadores || e.Jugadores || []).map(j=>({ ...j, equipo: e })));
const match = all.find(x => String(x.id)===String(id) || String(x.IdJugador)===String(id) || String(x.Id)===String(id));
setJugador(match || undefined);
}).catch(()=>setJugador(undefined));
},[id]);


if(jugador===null) return <LOADING/>;
if(!jugador) return <div className="alert alert-warning">Jugador no encontrado</div>;


return (
<div className="container mt-4">
<div className="card">
<div className="card-body">
<h3 className="card-title">{jugador.nombre || jugador.Nombre}</h3>
{jugador.foto && <img src={jugador.foto} alt={jugador.nombre} className="img-fluid mb-3" />}
<p><strong>Posición:</strong> {jugador.posicion || jugador.Posicion || 'N/D'}</p>
<p><strong>Número:</strong> {jugador.numero || jugador.Numero || 'N/D'}</p>
{ (jugador.bio || jugador.Biografia) && <p>{jugador.bio || jugador.Biografia}</p> }
{ jugador.equipo && (
<p>Equipo: <Link to={`/equipos/${jugador.equipo.id || jugador.equipo.IdEquipo || jugador.equipo.Id}/jugadores`}>{jugador.equipo.nombre || jugador.equipo.Nombre || jugador.equipo.Descripcion}</Link></p>
)}
<Link to="/equipos" className="btn btn-secondary">Volver a Equipos</Link>
</div>
</div>
</div>
);
}