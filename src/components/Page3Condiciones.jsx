import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import SubformularioFila from './SubformularioFila';

export default function Page3Condiciones({ data, updateData }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ enfermedad: '', tiempoConEnfermedad: '', observaciones: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Abre automáticamente el form si no hay condiciones todavía
    if (!data || data.length === 0) {
      if (!isAdding) setIsAdding(true);
    }
  }, [data, isAdding]);

  const validate = form => {
    const newErrors = {};
    if (!form.enfermedad?.trim()) newErrors.enfermedad = 'La enfermedad es requerida';
    if (!form.tiempoConEnfermedad?.trim()) newErrors.tiempoConEnfermedad = 'El tiempo es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenAdd = () => {
    setFormData({ enfermedad: '', tiempoConEnfermedad: '', observaciones: '' });
    setErrors({});
    setIsAdding(true);
    setEditingId(null);
  };

  const handleOpenEdit = condicion => {
    setFormData({ ...condicion });
    setErrors({});
    setIsAdding(true);
    setEditingId(condicion.id);
  };

  const handleChange = e => {
    const { name, value } = e.target;
    const newForm = { ...formData, [name]: value };
    setFormData(newForm);
    if (isAdding) validate(newForm);
  };

  const handleSave = () => {
    if (!validate(formData)) return;

    let newData;
    if (editingId) {
      newData = data.map(c => c.id === editingId ? { ...formData, id: editingId } : c);
    } else {
      newData = [...(data || []), { ...formData, id: uuidv4() }];
    }

    updateData(newData);
    setIsAdding(false);
  };

  const handleDelete = id => {
    if (window.confirm('¿Eliminar esta condición médica?')) {
      updateData(data.filter(c => c.id !== id));
    }
  };

  const isValid = formData.enfermedad?.trim() && formData.tiempoConEnfermedad?.trim();
  const hasCondiciones = data && data.length > 0;

  return (
    <div className="animate-fade-up">
      <div className="mc-section-header">
        <div className="mc-form-section-title" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
          <div className="section-icon">🩺</div>
          Condiciones Pre-existentes
          <span className="required" style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--error)', marginLeft: '4px' }}>
            * Requerido
          </span>
        </div>
        {!isAdding && (
          <button
            id="btn-agregar-condicion"
            className="mc-btn mc-btn-secondary"
            onClick={handleOpenAdd}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Agregar Condición
          </button>
        )}
      </div>

      {!hasCondiciones && !isAdding && (
        <div className="mc-alert mc-alert-error" style={{ marginBottom: '0.75rem' }}>
          ⚠️ <span>Debe registrar al menos una condición médica pre-existente para continuar al siguiente paso.</span>
        </div>
      )}

      {hasCondiciones && (
        <div className="mc-mini-table-wrap">
          <table className="mc-mini-table">
            <thead>
              <tr>
                <th>Condición / Enfermedad</th>
                <th>Tiempo con la Enfermedad</th>
                <th>Observaciones</th>
                <th style={{ textAlign: 'center' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data.map(condicion => (
                <tr key={condicion.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{condicion.enfermedad}</div>
                  </td>
                  <td>
                    <span className="mc-badge mc-badge-teal">⏱ {condicion.tiempoConEnfermedad}</span>
                  </td>
                  <td style={{ color: 'var(--on-surface-variant)', fontSize: '0.8rem' }}>
                    {condicion.observaciones || <span style={{ opacity: 0.5 }}>—</span>}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
                      <button className="mc-btn mc-btn-edit-ghost" onClick={() => handleOpenEdit(condicion)}>✏️</button>
                      <button className="mc-btn mc-btn-danger-ghost" onClick={() => handleDelete(condicion.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isAdding && (
        <SubformularioFila onSave={handleSave} onCancel={() => setIsAdding(false)} isValid={isValid}>
          <div className="mc-field">
            <label className="mc-label">Enfermedad / Condición <span className="required">*</span></label>
            <input
              type="text"
              name="enfermedad"
              value={formData.enfermedad}
              onChange={handleChange}
              className={`mc-input ${errors.enfermedad ? 'error' : ''}`}
              placeholder="Ej. Hipertensión, Diabetes Tipo 2..."
              autoFocus
            />
            {errors.enfermedad && <span className="mc-error-text">⚠ {errors.enfermedad}</span>}
          </div>

          <div className="mc-field">
            <label className="mc-label">Tiempo con la Enfermedad <span className="required">*</span></label>
            <input
              type="text"
              name="tiempoConEnfermedad"
              value={formData.tiempoConEnfermedad}
              onChange={handleChange}
              className={`mc-input ${errors.tiempoConEnfermedad ? 'error' : ''}`}
              placeholder="Ej. 5 años, 6 meses..."
            />
            {errors.tiempoConEnfermedad && <span className="mc-error-text">⚠ {errors.tiempoConEnfermedad}</span>}
          </div>

          <div className="mc-field" style={{ gridColumn: '1 / -1' }}>
            <label className="mc-label">Observaciones Adicionales</label>
            <textarea
              name="observaciones"
              value={formData.observaciones}
              onChange={handleChange}
              rows={2}
              className="mc-textarea"
              placeholder="Detalles clínicos adicionales, medicamentos actuales, etc."
            />
          </div>
        </SubformularioFila>
      )}

      {!isAdding && hasCondiciones && (
        <button
          className="mc-btn mc-btn-secondary"
          onClick={handleOpenAdd}
          style={{ marginTop: '0.75rem' }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Agregar otra condición
        </button>
      )}
    </div>
  );
}
