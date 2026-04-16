import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import SubformularioFila from './SubformularioFila';

export default function Page4Internamientos({ data, updateData, onSaveFullRegistro }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ fecha: '', centroMedico: '', diagnostico: '' });
  const [errors, setErrors] = useState({});

  const validate = form => {
    const newErrors = {};
    if (!form.fecha) newErrors.fecha = 'La fecha es requerida';
    if (!form.centroMedico?.trim()) newErrors.centroMedico = 'El centro médico es requerido';
    if (!form.diagnostico?.trim()) newErrors.diagnostico = 'El diagnóstico es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenAdd = () => {
    setFormData({ fecha: '', centroMedico: '', diagnostico: '' });
    setErrors({});
    setIsAdding(true);
    setEditingId(null);
  };

  const handleOpenEdit = internamiento => {
    setFormData({ ...internamiento });
    setErrors({});
    setIsAdding(true);
    setEditingId(internamiento.id);
  };

  const handleChange = e => {
    const { name, value } = e.target;
    const newForm = { ...formData, [name]: value };
    setFormData(newForm);
    if (isAdding) validate(newForm);
  };

  const handleSaveFila = () => {
    if (!validate(formData)) return;

    let newData;
    if (editingId) {
      newData = data.map(i => i.id === editingId ? { ...formData, id: editingId } : i);
    } else {
      newData = [...(data || []), { ...formData, id: uuidv4() }];
    }

    updateData(newData);
    setIsAdding(false);
  };

  const handleDelete = id => {
    if (window.confirm('¿Eliminar este internamiento del registro?')) {
      updateData(data.filter(i => i.id !== id));
    }
  };

  const isValid = formData.fecha && formData.centroMedico?.trim() && formData.diagnostico?.trim();

  return (
    <div className="animate-fade-up">
      <div className="mc-section-header">
        <div className="mc-form-section-title" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
          <div className="section-icon">🏥</div>
          Historial de Internamientos
        </div>
        {!isAdding && (
          <button
            id="btn-agregar-internamiento"
            className="mc-btn mc-btn-secondary"
            onClick={handleOpenAdd}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Agregar Internamiento
          </button>
        )}
      </div>

      <div className="mc-alert mc-alert-warning" style={{ marginBottom: '0.75rem' }}>
        ℹ️ <span>Este paso es opcional. Puedes guardar el registro sin internamientos.</span>
      </div>

      {data && data.length > 0 ? (
        <div className="mc-mini-table-wrap">
          <table className="mc-mini-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Centro Médico</th>
                <th>Diagnóstico</th>
                <th style={{ textAlign: 'center' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data.map(internamiento => (
                <tr key={internamiento.id}>
                  <td>
                    <span className="mc-badge mc-badge-navy">
                      📅 {new Date(internamiento.fecha + 'T12:00:00').toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{internamiento.centroMedico}</td>
                  <td
                    style={{ maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.82rem', color: 'var(--on-surface-variant)' }}
                    title={internamiento.diagnostico}
                  >
                    {internamiento.diagnostico}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
                      <button className="mc-btn mc-btn-edit-ghost" onClick={() => handleOpenEdit(internamiento)}>✏️</button>
                      <button className="mc-btn mc-btn-danger-ghost" onClick={() => handleDelete(internamiento.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : !isAdding ? (
        <div className="mc-empty-state" style={{ padding: '1.5rem' }}>
          <div className="mc-empty-icon" style={{ width: '52px', height: '52px', fontSize: '1.6rem' }}>🏥</div>
          <div className="mc-empty-title" style={{ fontSize: '0.9rem' }}>Sin internamientos registrados</div>
          <p className="mc-empty-desc" style={{ fontSize: '0.78rem' }}>
            Si el paciente tuvo internamientos previos, agrégalos aquí.
          </p>
        </div>
      ) : null}

      {isAdding && (
        <SubformularioFila onSave={handleSaveFila} onCancel={() => setIsAdding(false)} isValid={isValid}>
          <div className="mc-field">
            <label className="mc-label">Fecha de Internamiento <span className="required">*</span></label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              className={`mc-input ${errors.fecha ? 'error' : ''}`}
            />
            {errors.fecha && <span className="mc-error-text">⚠ {errors.fecha}</span>}
          </div>

          <div className="mc-field">
            <label className="mc-label">Centro Médico <span className="required">*</span></label>
            <input
              type="text"
              name="centroMedico"
              value={formData.centroMedico}
              onChange={handleChange}
              className={`mc-input ${errors.centroMedico ? 'error' : ''}`}
              placeholder="Ej. Hospital Central de Santiago"
              autoFocus
            />
            {errors.centroMedico && <span className="mc-error-text">⚠ {errors.centroMedico}</span>}
          </div>

          <div className="mc-field" style={{ gridColumn: '1 / -1' }}>
            <label className="mc-label">Diagnóstico Clínico <span className="required">*</span></label>
            <textarea
              name="diagnostico"
              value={formData.diagnostico}
              onChange={handleChange}
              rows={3}
              className={`mc-textarea ${errors.diagnostico ? 'error' : ''}`}
              placeholder="Describa el diagnóstico y procedimientos realizados..."
            />
            {errors.diagnostico && <span className="mc-error-text">⚠ {errors.diagnostico}</span>}
          </div>
        </SubformularioFila>
      )}

      {!isAdding && data && data.length > 0 && (
        <button
          className="mc-btn mc-btn-secondary"
          onClick={handleOpenAdd}
          style={{ marginTop: '0.75rem' }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Agregar otro internamiento
        </button>
      )}

      {!isAdding && (
        <div style={{
          marginTop: '1.5rem',
          padding: '1.25rem',
          background: 'linear-gradient(135deg, rgba(10,36,99,0.04) 0%, rgba(0,128,128,0.04) 100%)',
          borderRadius: 'var(--radius-sm)',
          border: '1px dashed rgba(10,36,99,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)' }}>
              ✅ ¡Registro listo para guardar!
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)', marginTop: '4px' }}>
              Todos los datos del paciente han sido capturados correctamente.
            </div>
          </div>
          <button
            id="btn-guardar-registro"
            className="mc-btn mc-btn-success"
            onClick={onSaveFullRegistro}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17,21 17,13 7,13 7,21" />
              <polyline points="7,3 7,8 15,8" />
            </svg>
            Guardar Registro Completo
          </button>
        </div>
      )}
    </div>
  );
}
