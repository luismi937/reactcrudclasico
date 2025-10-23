import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Equipos from './components/equipos';
import DetallesEquipo from './components/DetallesEquipo';
import JugadoresPorEquipo from './components/JugadoresPorEquipo';
import DetallesJugador from './components/DetallesJugador';
import PaginaApuestas from './components/PaginaApuestas';
import InsertarAPuesta from './components/InsertarApuesta';
import Principal from './components/Principal';


export default function Router(){
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Principal/>} />
<Route path="/Equipos" element={<Equipos/>} />
<Route path="/equipos/:id" element={<DetallesEquipo/>} />
<Route path="/equipos/:id/jugadores" element={<JugadoresPorEquipo/>} />
<Route path="/jugador/:id" element={<DetallesJugador/>} />
<Route path="/apuestas" element={<PaginaApuestas/>} />
<Route path="/apuestas/nueva" element={<InsertarAPuesta/>} />
</Routes>
</BrowserRouter>
);
}