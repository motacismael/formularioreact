import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import SubformularioFila from './SubformularioFila';

export default function Page2Familiares({ data, updateData }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', parentesco: '', edad: '' });
  const [errors, setErrors] = useState({});

  const validate = form => {
    const newErrors = {};
    if (!form.nombre?.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!form.parentesco?.trim()) newErrors.parentesco = 'El parentesco es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenAdd = () => {
    setFormData({ nombre: '', parentesco: '', edad: '' });
    setErrors({});
    setIsAdding(true);
    setEditingId(null);
  };

  const handleOpenEdit = familiar => {
    setFormData({ ...familiar });
    setErrors({});
    setIsAdding(true);
    setEditingId(familiar.id);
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
      newData = data.map(f => f.id === editingId ? { ...formData, id: editingId } : f);
    } else {
      newData = [...(data || []), { ...formData, id: uuidv4() }];
    }

    updateData(newData);
    setIsAdding(false);
  };

  const handleDelete = id => {
    if (window.confirm('¿Eliminar este familiar del registro?')) {
      updateData(data.filter(f => f.id !== id));
    }
  };

  const isValid = formData.nombre?.trim() && formData.parentesco?.trim();

  return (
    <div className="animate-fade-up">
      <div className="mc-section-header">
        <div className="mc-form-section-title" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
          <div className="section-icon">👨‍👩‍👧</div>
          Grupo Familiar
        </div>
        {!isAdding && (
          <button
            id="btn-agregar-familiar"
            className="mc-btn mc-btn-secondary"
            onClick={handleOpenAdd}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Agregar Familiar
          </button>
        )}
      </div>

      {(!data || data.length === 0) && !isAdding ? (
        <div className="mc-empty-state" style={{ padding: '2rem' }}>
          <div className="mc-empty-icon" style={{ width: '56px', height: '56px', fontSize: '1.75rem' }}>👨‍👩‍👧</div>
          <div className="mc-empty-title" style={{ fontSize: '0.95rem' }}>Sin familiares registrados</div>
          <p className="mc-empty-desc" style={{ fontSize: '0.8rem' }}>
            Este paso es opcional. Puedes registrar familiares del paciente si lo deseas.
          </p>
        </div>
      ) : data && data.length > 0 ? (
        <div className="mc-mini-table-wrap">
          <table className="mc-mini-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Parentesco</th>
                <th>Edad</th>
                <th style={{ textAlign: 'center' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data.map(familiar => (
                <tr key={familiar.id}>
                  <td style={{ fontWeight: 600 }}>{familiar.nombre}</td>
                  <td>
                    <span className="mc-badge mc-badge-navy">{familiar.parentesco}</span>
                  </td>
                  <td style={{ color: 'var(--on-surface-variant)' }}>
                    {familiar.edad ? `${familiar.edad} años` : '—'}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
                      <button className="mc-btn mc-btn-edit-ghost" onClick={() => handleOpenEdit(familiar)}>✏️</button>
                      <button className="mc-btn mc-btn-danger-ghost" onClick={() => handleDelete(familiar.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {isAdding && (
        <SubformularioFila onSave={handleSave} onCancel={() => setIsAdding(false)} isValid={isValid}>
          <div className="mc-field">
            <label className="mc-label">Nombre <span className="required">*</span></label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className={`mc-input ${errors.nombre ? 'error' : ''}`}
              placeholder="Nombre del familiar"
              autoFocus
            />
            {errors.nombre && <span className="mc-error-text">⚠ {errors.nombre}</span>}
          </div>

          <div className="mc-field">
            <label className="mc-label">Parentesco <span className="required">*</span></label>
            <select
              name="parentesco"
              value={formData.parentesco}
              onChange={handleChange}
              className={`mc-select ${errors.parentesco ? 'error' : ''}`}
            >
              <option value="">Seleccione...</option>
              <option value="Padre">Padre</option>
              <option value="Madre">Madre</option>
              <option value="Hijo/a">Hijo/a</option>
              <option value="Hermano/a">Hermano/a</option>
              <option value="Cónyuge">Cónyuge</option>
              <option value="Abuelo/a">Abuelo/a</option>
              <option value="Otro">Otro</option>
            </select>
            {errors.parentesco && <span className="mc-error-text">⚠ {errors.parentesco}</span>}
          </div>

          <div className="mc-field">
            <label className="mc-label">Edad (años)</label>
            <input
              type="number"
              name="edad"
              value={formData.edad}
              onChange={handleChange}
              className="mc-input"
              placeholder="Ej. 45"
              min="0"
              max="120"
            />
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
          Agregar otro familiar
        </button>
      )}
    </div>
  );
}
