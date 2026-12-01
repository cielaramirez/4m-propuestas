import { useState } from 'react'
import { CONFIG } from '../../config/demo.config'
import { SEGMENTOS } from '../../config/directorio-bdm.data'
import { Avatar, Semaforo } from '../mis-grupos/comun'
import {
  EnlaceDemoVacia,
  etiquetaDe,
  HojaFiltros,
  INTENT_CUADRANTE,
  SIN_FILTROS,
  SinDirectoras,
  SinResultados,
  useDirectorio,
} from './directorio-comun'
import { PerfilD, tonoCuadrante } from './DirectorioBdmD'

/**
 * Opción 5 · Fusión de la Opción 1 y la Opción 4.
 * · Segmentador de la Opción 1: buscador por nombre o código, "Filtrar" y chips de segmento combinables (intersección).
 * · Cards de la Opción 4, pero cada directora en su propia card: cabecera compacta (semáforo, avatar,
 *   nombre, Nueva/Formadora, cuadrante) que se despliega con Cuadrante, Enganche PAR, Líder Poderosa,
 *   Segmentos, sus metas de la campaña (avance vs proyección) y el botón para entrar a su vista (impostación). Sin contacto.
 * · Una sola card abierta a la vez para que la lista no se alargue.
 */
export function DirectorioBdmE() {
  const dir = useDirectorio()
  const [abierta, setAbierta] = useState<string | null>(null)
  const [filtrando, setFiltrando] = useState(false)
  const { todas, visibles, aplicados } = dir

  return (
    <div className="directorio op5">
      <header className="directorio__cabecera">
        <div>
          <p className="directorio__corte">
            {CONFIG.campana.corte} | {CONFIG.campana.actualizado} <span className="vercomo__demo">OPCIÓN 5</span>
          </p>
          <h1 className="t-titulo">Mis Grupos</h1>
          <p className="directorio__bajada">Todas las directoras de tu coordinación. Toca una para ver su detalle.</p>
        </div>

        {todas.length > 0 && (
          <>
            <div className="emprendedoras__buscar">
              <fry-searchbar
                placeholder="Buscar por nombre o código"
                name="busqueda-directorio-e"
                value={dir.busqueda}
                onfryInput={(e: CustomEvent<{ value: string }>) => dir.setBusqueda(e.detail.value)}
                onfryClear={() => dir.setBusqueda('')}
              />
              <fry-button
                hierarchy="secondary"
                size="large"
                text={aplicados.length ? `Filtrar (${aplicados.length})` : 'Filtrar'}
                onfryClick={() => setFiltrando(true)}
              />
            </div>

            <div className="directorio__segmentos" role="group" aria-label="Segmentos de la metodología">
              {SEGMENTOS.map((s) => (
                <fry-chip
                  key={s.id}
                  type="filter"
                  size="small"
                  name="segmento-bdm-e"
                  value={s.id}
                  label={`${s.etiqueta} (${dir.cuantasCon(s.id)})`}
                  checked={dir.segmentos.includes(s.id)}
                  onfryChange={() => dir.alternarSegmento(s.id)}
                />
              ))}
            </div>

            {aplicados.length > 0 && (
              <div className="directorio__aplicados">
                <button className="enlace" onClick={() => dir.setFiltros(SIN_FILTROS)}>
                  Limpiar
                </button>
                {aplicados.map((a) => (
                  <fry-chip
                    key={`${a.grupo}-${a.valor}`}
                    type="input"
                    size="small"
                    label={etiquetaDe(a.grupo, a.valor)}
                    checked
                    onfryChipDismiss={() => dir.alternarFiltro(a.grupo, a.valor)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </header>

      {todas.length === 0 ? (
        <SinDirectoras />
      ) : (
        <>
          <div className="directorio__contador" aria-live="polite">
            <p>
              <b>{visibles.length === 1 ? '1 directora' : `${visibles.length} directoras`}</b>
              {dir.hayCriterios && <span> de {todas.length}</span>}
            </p>
            {dir.hayCriterios && (
              <button className="enlace" onClick={dir.limpiarTodo}>
                Limpiar todo
              </button>
            )}
          </div>

          {visibles.length === 0 ? (
            <SinResultados dir={dir} />
          ) : (
            <ul className="directorio__lista">
              {visibles.map((d) => {
                const abiertaEsta = abierta === d.codigo
                return (
                  <li key={d.codigo} className={`directora op5__card ${abiertaEsta ? 'directora--abierta' : ''}`}>
                    <button
                      className="directora__cabecera"
                      aria-expanded={abiertaEsta}
                      onClick={() => setAbierta(abiertaEsta ? null : d.codigo)}
                    >
                      <Semaforo tono={tonoCuadrante(d.cuadrante)} />
                      <Avatar nombre={d.nombre} nivel={d.estatus} />
                      <span className="fila-persona__info">
                        <b>
                          {d.nombre}
                          {d.nueva && <span className="generacion">Nueva</span>}
                          {d.potencialFormadora && <span className="generacion generacion--formadora">Formadora</span>}
                        </b>
                        <span>
                          {d.estatus} · Cód. {d.codigo}
                        </span>
                      </span>
                      <span className={`cuadrante tag-fry--${INTENT_CUADRANTE[d.cuadrante]}`} aria-label={`Cuadrante ${d.cuadrante}`}>
                        {d.cuadrante}
                      </span>
                      <fry-icon name={abiertaEsta ? 'chevron-up-outline' : 'chevron-down-outline'} size="20" />
                    </button>

                    {abiertaEsta && <PerfilD d={d} conMetas />}
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}

      <EnlaceDemoVacia dir={dir} />

      {filtrando && <HojaFiltros dir={dir} onCerrar={() => setFiltrando(false)} />}
    </div>
  )
}
