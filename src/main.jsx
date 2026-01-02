import { ContextProvider } from '.././app/globalcontext.jsx'
import { createHashRouter, RouterProvider, Navigate } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import Inicio from './routes/proceso1/inicio/inicio.jsx'
import Inscripcion_Caprinos from './routes/proceso1/inscripcion_caprinos/inscripcion_caprinos.jsx'
import Inscripcion_Ovinos from './routes/proceso1/inscripcion_ovinos/inscripcion_ovinos.jsx'
import Seleccion_Miembros from './routes/proceso1/seleccion_miembros/seleccion_miembros.jsx'
import Registro_Expositores from './routes/proceso1/seleccion_miembros/registro_expositores/registro_expositores.jsx'
import Registro_Jueces from './routes/proceso1/seleccion_miembros/registro_jueces/registro_jueces.jsx'
import Registro_Criadores from './routes/proceso1/seleccion_miembros/registro_criadores/registro_criadores.jsx'
import Prepista from './routes/proceso2/prepista.jsx'
import Prepista_Caprinos from './routes/proceso2/prepista_caprinos/prepista_caprinos.jsx'
import Prepista_Ovinos from './routes/proceso2/prepista_ovinos/prepista_ovinos.jsx'
import Catalogos from './routes/proceso3/catalogos.jsx'
import Participantes from './routes/proceso3/catalogo_participantes/participantes.jsx'
import Descalificados from './routes/proceso3/catalogo_descalificados/descalificados.jsx'
import Proceso4_Inicio from './routes/proceso4/proceso4_inicio.jsx'
import Seleccion_Categoria_Proceso4 from './routes/proceso4/seleccion_categoria/seleccion_categoria.jsx'
import Juzgamiento_Categoria_Proceso4 from './routes/proceso4/seleccion_categoria/juzgamiento_categoria/juzgamiento_categoria.jsx'
import Seleccion_Categoria_Resultados_Proceso4 from './routes/proceso4/resultados/seleccion_categoria.jsx'
import Resultados_Proceso4 from './routes/proceso4/resultados/resultados/resultados.jsx'
import Proceso5_Inicio from './routes/proceso5/proceso5_inicio.jsx'
import Seleccion_Campeonato_Proceso5 from './routes/proceso5/seleccion_campeonato/seleccion_campeonato.jsx'
import Juzgamiento_Campeonato_Proceso5 from './routes/proceso5/seleccion_campeonato/juzgamiento_campeonato/juzgamiento_campeonato.jsx'
import Seleccion_Campeonato_Resultados_Proceso5 from './routes/proceso5/resultados/seleccion_campeonato.jsx'
import Resultados_Proceso5 from './routes/proceso5/resultados/resultados/resultados.jsx'
import Proceso6_Inicio from './routes/proceso6/proceso6_inicio.jsx'
import Juzgamiento_Raza_Proceso6 from './routes/proceso6/juzgamiento_raza/juzgamiento_raza.jsx'
import Resultados_Proceso6 from './routes/proceso6/resultados/resultados.jsx'
import Proceso7_Inicio from './routes/proceso7/proceso7_inicio.jsx'
import Juzgamiento_Supremo_Proceso7 from './routes/proceso7/juzgamiento_supremo/juzgamiento_supremo.jsx'
import Resultados_Proceso7 from './routes/proceso7/resultados/resultados.jsx'
import Resultado_Final from './routes/resultado_final/resultado_final.jsx'
import './index.css'

const router = createHashRouter([
  {
    path: '/',
    element: <Inicio />,
  },
  {
    path: '/inscripcion_caprinos',
    element: <Inscripcion_Caprinos />,
  },
  {
    path: '/inscripcion_ovinos',
    element: <Inscripcion_Ovinos />,
  },
  {
    path: '/seleccion_miembros',
    element: <Seleccion_Miembros />,
  },
  {
    path: '/seleccion_miembros/registro_expositores',
    element: <Registro_Expositores />,
  },
  {
    path: '/seleccion_miembros/registro_jueces',
    element: <Registro_Jueces />,
  },
  {
    path: '/seleccion_miembros/registro_criadores',
    element: <Registro_Criadores />,
  },
  {
    path: '/prepista',
    element: <Prepista />,
  },
  {
    path: '/prepista/prepista_caprinos',
    element: <Prepista_Caprinos />,
  },
  {
    path: '/prepista/prepista_ovinos',
    element: <Prepista_Ovinos />,
  },
  {
    path: '/catalogos',
    element: <Catalogos />,
  },
  {
    path: '/catalogos/catalogo_participantes',
    element: <Participantes />,
  },
  {
    path: '/catalogos/catalogo_descalificados',
    element: <Descalificados />,
  },
  {
    path: '/proceso4_inicio',
    element: <Proceso4_Inicio/>
  },
  {
    path: '/proceso4_inicio/seleccion_categoria',
    element: <Seleccion_Categoria_Proceso4/>
  },
  {
    path: '/proceso4_inicio/seleccion_categoria/juzgamiento_categoria',
    element: <Juzgamiento_Categoria_Proceso4/>
  },
  {
    path: '/proceso4_inicio/seleccion_categoria_resultados',
    element: <Seleccion_Categoria_Resultados_Proceso4/>
  },
  {
    path: '/proceso4_inicio/seleccion_categoria_resultados/resultados',
    element: <Resultados_Proceso4/>
  },
  {
    path: '/proceso5_inicio',
    element: <Proceso5_Inicio/>
  },
  {
    path: '/proceso5_inicio/seleccion_campeonato',
    element: <Seleccion_Campeonato_Proceso5/>
  },
  {
    path: '/proceso5_inicio/seleccion_campeonato/juzgamiento_campeonato',
    element: <Juzgamiento_Campeonato_Proceso5/>
  },
  {
    path: '/proceso5_inicio/seleccion_campeonato_resultados',
    element: <Seleccion_Campeonato_Resultados_Proceso5/>
  },
  {
    path: '/proceso5_inicio/seleccion_campeonato_resultados/resultados',
    element: <Resultados_Proceso5/>
  },
  {
    path: '/proceso6_inicio',
    element: <Proceso6_Inicio/>
  },
  {
    path: '/proceso6_inicio/juzgamiento_raza',
    element: <Juzgamiento_Raza_Proceso6/>
  },
  {
    path: '/proceso6_inicio/resultados',
    element: <Resultados_Proceso6/>
  },
  {
    path: '/proceso7_inicio',
    element: <Proceso7_Inicio/>
  },
  {
    path: '/proceso7_inicio/juzgamiento_supremo',
    element: <Juzgamiento_Supremo_Proceso7/>
  },
  {
    path: '/proceso7_inicio/resultados',
    element: <Resultados_Proceso7/>
  },
  {
    path: '/resultado_final',
    element: <Resultado_Final/>
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <ContextProvider>
    <RouterProvider router={router} />
  </ContextProvider>
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})
