import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Stepper from './components/Stepper';
import Page1Personales from './components/Page1Personales';
import Page2Familiares from './components/Page2Familiares';
import Page3Condiciones from './components/Page3Condiciones';
import Page4Internamientos from './components/Page4Internamientos';
import ListaRegistros from './components/ListaRegistros';

const LOCAL_STORAGE_KEY = 'medcorp_registros_v2';

const emptyRegistro = {
  id: '',
  datosPersonales: {
    nombre: '', cedula: '', fechaNacimiento: '', sexo: '', telefono: '', correo: '', direccion: ''
  },
  familiares: [],
  condiciones: [],
  internamientos: []
};

export default function App() {
  const [vista, setVista] = useState('lista');       // 'lista' | 'formulario' | 'exito'
  const [modoEdicion, setModoEdicion] = useState(false);
  const [registroActual, setRegistroActual] = useState(JSON.parse(JSON.stringify(emptyRegistro)));
  const [paginaActual, setPaginaActual] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);
  const [registros, setRegistros] = useState([]);

  // ─── Persistencia ───────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try { setRegistros(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(registros));
  }, [registros]);

  // ─── Handlers lista ─────────────────────────────────────────
  const handleCreateNew = () => {
    setRegistroActual(JSON.parse(JSON.stringify(emptyRegistro)));
    setModoEdicion(false);
    setPaginaActual(1);
    setMaxVisitedStep(1);
    setVista('formulario');
  };

  const handleEdit = registro => {
    setRegistroActual(JSON.parse(JSON.stringify(registro)));
    setModoEdicion(true);
    setPaginaActual(1);
    setMaxVisitedStep(4);
    setVista('formulario');
  };

  const handleDelete = id => {
    if (window.confirm('¿Está seguro de que desea eliminar este registro médico? Esta acción no se puede deshacer.')) {
      setRegistros(prev => prev.filter(r => r.id !== id));
    }
  };

  // ─── Validación por paso ────────────────────────────────────
  const validateCurrentPage = () => {
    if (paginaActual === 1) {
      const { nombre, cedula } = registroActual.datosPersonales;
      return nombre?.trim() && cedula?.trim();
    }
    if (paginaActual === 3) {
      return registroActual.condiciones && registroActual.condiciones.length > 0;
    }
    return true;
  };

  // ─── Navegación ─────────────────────────────────────────────
  const nextStep = () => {
    if (validateCurrentPage() && paginaActual < 4) {
      setPaginaActual(prev => prev + 1);
      setMaxVisitedStep(prev => Math.max(prev, paginaActual + 1));
    } else if (paginaActual === 1) {
      alert('Complete el Nombre Completo y Cédula para continuar.');
    } else if (paginaActual === 3) {
      alert('Debe registrar al menos una condición médica para continuar.');
    }
  };

  const prevStep = () => {
    if (paginaActual > 1) setPaginaActual(prev => prev - 1);
  };

  const goToStep = step => {
    if (step > paginaActual && !validateCurrentPage()) {
      if (paginaActual === 1) alert('Complete el Nombre y Cédula para avanzar.');
      else if (paginaActual === 3) alert('Registre al menos una condición para avanzar.');
      return;
    }
    setPaginaActual(step);
  };

  // ─── Guardar ────────────────────────────────────────────────
  const handleSaveFullRegistro = () => {
    if (!validateCurrentPage()) return;

    let finalRegistro = { ...registroActual };

    if (!modoEdicion) {
      finalRegistro.id = uuidv4();
      setRegistros(prev => [...prev, finalRegistro]);
    } else {
      setRegistros(prev => prev.map(r => r.id === finalRegistro.id ? finalRegistro : r));
    }

    setRegistroActual(finalRegistro);
    setVista('exito');
  };

  // ─── RENDER ─────────────────────────────────────────────────
  return (
    <div className="mc-app">
      {/* ─── Header ─── */}
      <header className="mc-header">
        <div className="mc-logo" onClick={() => setVista('lista')} style={{ cursor: 'pointer' }}>
          <div className="mc-logo-icon">🏥</div>
          <span className="mc-logo-text">Med<span>Corp</span></span>
        </div>

        <div className="mc-header-right">
          <span className="mc-header-badge">Sistema Médico v2.0</span>
          {vista !== 'lista' && (
            <button
              className="mc-btn mc-btn-back"
              onClick={() => setVista('lista')}
            >
              ← Volver al listado
            </button>
          )}
        </div>
      </header>

      {/* ─── Main Content ─── */}
      <main className="mc-main">

        {/* ── VISTA: LISTA ── */}
        {vista === 'lista' && (
          <ListaRegistros
            registros={registros}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onCreateNew={handleCreateNew}
          />
        )}

        {/* ── VISTA: FORMULARIO ── */}
        {vista === 'formulario' && (
          <div className="mc-card animate-fade-up" style={{ maxWidth: 860, margin: '0 auto' }}>
            <div className="mc-card-header">
              <div>
                <div className="mc-card-title">
                  {modoEdicion ? '✏️ Editar Registro Médico' : '📋 Nuevo Registro Médico'}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>
                  Paso {paginaActual} de 4 — Complete todos los campos requeridos
                </div>
              </div>
            </div>

            <div className="mc-card-body">
              {/* Stepper */}
              <Stepper
                currentStep={paginaActual}
                maxVisitedStep={maxVisitedStep}
                onStepClick={goToStep}
              />

              {/* Contenido del paso */}
              <div style={{ minHeight: 360 }}>
                {paginaActual === 1 && (
                  <Page1Personales
                    data={registroActual.datosPersonales}
                    updateData={data => setRegistroActual({ ...registroActual, datosPersonales: data })}
                  />
                )}
                {paginaActual === 2 && (
                  <Page2Familiares
                    data={registroActual.familiares}
                    updateData={data => setRegistroActual({ ...registroActual, familiares: data })}
                  />
                )}
                {paginaActual === 3 && (
                  <Page3Condiciones
                    data={registroActual.condiciones}
                    updateData={data => setRegistroActual({ ...registroActual, condiciones: data })}
                  />
                )}
                {paginaActual === 4 && (
                  <Page4Internamientos
                    data={registroActual.internamientos}
                    updateData={data => setRegistroActual({ ...registroActual, internamientos: data })}
                    onSaveFullRegistro={handleSaveFullRegistro}
                  />
                )}
              </div>

              {/* Navegación inferior */}
              <div className="mc-form-nav">
                <button
                  id="btn-anterior"
                  className="mc-btn mc-btn-secondary"
                  disabled={paginaActual === 1}
                  onClick={prevStep}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12,19 5,12 12,5" />
                  </svg>
                  Anterior
                </button>

                {paginaActual < 4 && (
                  <button
                    id="btn-siguiente"
                    className="mc-btn mc-btn-primary"
                    onClick={nextStep}
                  >
                    Siguiente
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── VISTA: ÉXITO ── */}
        {vista === 'exito' && (
          <div style={{ padding: '2rem 0' }}>
            <div className="mc-card animate-fade-up" style={{ maxWidth: 520, margin: '0 auto', padding: '3rem 2rem' }}>
              <div className="mc-success-wrap">
                <div className="mc-success-icon">✅</div>
                <h1 className="mc-success-title">¡Registro Guardado!</h1>
                <p className="mc-success-desc">
                  Los datos del paciente{' '}
                  <span className="mc-success-name">
                    {registroActual.datosPersonales.nombre}
                  </span>{' '}
                  han sido almacenados correctamente en el sistema MedCorp.
                </p>

                {/* Resumen rápido */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: '0.75rem',
                  width: '100%',
                  marginTop: '0.5rem'
                }}>
                  {[
                    { label: 'Familiares', value: registroActual.familiares?.length || 0, icon: '👨‍👩‍👧' },
                    { label: 'Condiciones', value: registroActual.condiciones?.length || 0, icon: '🩺' },
                    { label: 'Internamientos', value: registroActual.internamientos?.length || 0, icon: '🏥' },
                  ].map(item => (
                    <div key={item.label} style={{
                      background: 'var(--surface-low)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '12px 8px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '1.25rem' }}>{item.icon}</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em' }}>
                        {item.value}
                      </div>
                      <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--on-surface-variant)', fontWeight: 600 }}>
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mc-success-actions">
                  <button
                    id="btn-volver-lista"
                    className="mc-btn mc-btn-secondary"
                    onClick={() => setVista('lista')}
                    style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                  >
                    📋 Ver todos los registros
                  </button>
                  <button
                    id="btn-crear-otro"
                    className="mc-btn mc-btn-primary pulse-cta"
                    onClick={handleCreateNew}
                    style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Crear Nuevo Registro
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ─── Footer ─── */}
      <footer style={{
        textAlign: 'center',
        padding: '1.25rem',
        fontSize: '0.72rem',
        color: 'var(--on-surface-variant)',
        borderTop: '1px solid var(--surface-container)',
        background: 'var(--surface-white)',
        marginTop: 'auto'
      }}>
        MedCorp Sistema de Registros Médicos &copy; {new Date().getFullYear()} — Carlos
      </footer>
    </div>
  );
}
