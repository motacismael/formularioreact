import React, { useState } from 'react';

export default function ListaRegistros({ registros, onEdit, onDelete, onCreateNew }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRegistros = registros.filter(r =>
    r.datosPersonales.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.datosPersonales.cedula.includes(searchTerm)
  );

  const totalCondiciones = registros.reduce((sum, r) => sum + (r.condiciones?.length || 0), 0);
  const totalInternamientos = registros.reduce((sum, r) => sum + (r.internamientos?.length || 0), 0);

  return (
    <div className="animate-fade-up">
      {/* Stats Bar */}
      <div className="mc-stats-bar">
        <div className="mc-stat-card">
          <div className="mc-stat-icon navy">🏥</div>
          <div className="mc-stat-info">
            <div className="mc-stat-value">{registros.length}</div>
            <div className="mc-stat-label">Total Pacientes</div>
          </div>
        </div>
        <div className="mc-stat-card" style={{ animationDelay: '0.05s' }}>
          <div className="mc-stat-icon teal">🩺</div>
          <div className="mc-stat-info">
            <div className="mc-stat-value">{totalCondiciones}</div>
            <div className="mc-stat-label">Condiciones Médicas</div>
          </div>
        </div>
        <div className="mc-stat-card" style={{ animationDelay: '0.1s' }}>
          <div className="mc-stat-icon green">📋</div>
          <div className="mc-stat-info">
            <div className="mc-stat-value">{totalInternamientos}</div>
            <div className="mc-stat-label">Internamientos</div>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="mc-table-wrap">
        <div className="mc-table-toolbar">
          <div>
            <div className="mc-table-toolbar-title">Registros Médicos</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: '2px' }}>
              {filteredRegistros.length} de {registros.length} registros
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div className="mc-search-wrap">
              <svg className="mc-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                className="mc-search-input"
                placeholder="Buscar por nombre o cédula..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              id="btn-nuevo-registro"
              className="mc-btn mc-btn-primary pulse-cta"
              onClick={onCreateNew}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Nuevo Registro
            </button>
          </div>
        </div>

        {registros.length === 0 ? (
          <div className="mc-empty-state">
            <div className="mc-empty-icon">🩺</div>
            <div className="mc-empty-title">No hay registros médicos</div>
            <p className="mc-empty-desc">
              Comienza agregando el primer registro médico al sistema. La información se almacena de forma segura en este dispositivo.
            </p>
            <button
              id="btn-crear-primer-registro"
              className="mc-btn mc-btn-primary pulse-cta"
              onClick={onCreateNew}
              style={{ marginTop: '0.5rem' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Crear Primer Registro
            </button>
          </div>
        ) : filteredRegistros.length === 0 ? (
          <div className="mc-empty-state">
            <div className="mc-empty-icon">🔍</div>
            <div className="mc-empty-title">Sin resultados</div>
            <p className="mc-empty-desc">No se encontraron registros que coincidan con tu búsqueda.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="mc-table">
              <thead>
                <tr>
                  <th>Nombre del Paciente</th>
                  <th>Cédula / ID</th>
                  <th>Condiciones</th>
                  <th>Familiares</th>
                  <th style={{ textAlign: 'center' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistros.map(registro => (
                  <tr key={registro.id}>
                    <td>
                      <div className="mc-patient-name">{registro.datosPersonales.nombre}</div>
                      {registro.datosPersonales.correo && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--on-surface-variant)', marginTop: '2px' }}>
                          {registro.datosPersonales.correo}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="mc-cedula">{registro.datosPersonales.cedula}</span>
                    </td>
                    <td>
                      <span className="mc-badge mc-badge-teal">
                        🩺 {registro.condiciones?.length || 0}
                      </span>
                    </td>
                    <td>
                      <span className="mc-badge mc-badge-navy">
                        👨‍👩‍👧 {registro.familiares?.length || 0}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button
                          className="mc-btn mc-btn-edit-ghost"
                          onClick={() => onEdit(registro)}
                          title="Editar registro"
                        >
                          ✏️ Editar
                        </button>
                        <button
                          className="mc-btn mc-btn-danger-ghost"
                          onClick={() => onDelete(registro.id)}
                          title="Eliminar registro"
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
