import React, { useState, useEffect } from 'react';

export default function Page1Personales({ data, updateData }) {
  const [errors, setErrors] = useState({});

  useEffect(() => {
    validate();
  }, [data]);

  const validate = () => {
    const newErrors = {};
    if (!data.nombre?.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!data.cedula?.trim()) newErrors.cedula = 'La cédula es requerida';
    setErrors(newErrors);
  };

  const handleChange = e => {
    const { name, value } = e.target;
    updateData({ ...data, [name]: value });
  };

  return (
    <div className="animate-fade-up">
      <div className="mc-form-section-title">
        <div className="section-icon">👤</div>
        Datos Personales
      </div>

      <div className="mc-form-grid">
        {/* Nombre */}
        <div className="mc-field">
          <label className="mc-label">
            Nombre Completo <span className="required">*</span>
          </label>
          <input
            id="input-nombre"
            type="text"
            name="nombre"
            value={data.nombre || ''}
            onChange={handleChange}
            className={`mc-input ${errors.nombre ? 'error' : ''}`}
            placeholder="Ej. Juan Pérez García"
          />
          {errors.nombre && (
            <span className="mc-error-text">⚠ {errors.nombre}</span>
          )}
        </div>

        {/* Cédula */}
        <div className="mc-field">
          <label className="mc-label">
            Cédula / ID <span className="required">*</span>
          </label>
          <input
            id="input-cedula"
            type="text"
            name="cedula"
            value={data.cedula || ''}
            onChange={handleChange}
            className={`mc-input ${errors.cedula ? 'error' : ''}`}
            placeholder="Ej. 123-4567890-1"
          />
          {errors.cedula && (
            <span className="mc-error-text">⚠ {errors.cedula}</span>
          )}
        </div>

        {/* Fecha de Nacimiento */}
        <div className="mc-field">
          <label className="mc-label">Fecha de Nacimiento</label>
          <input
            id="input-fechaNacimiento"
            type="date"
            name="fechaNacimiento"
            value={data.fechaNacimiento || ''}
            onChange={handleChange}
            className="mc-input"
          />
        </div>

        {/* Sexo */}
        <div className="mc-field">
          <label className="mc-label">Sexo Biológico</label>
          <select
            id="select-sexo"
            name="sexo"
            value={data.sexo || ''}
            onChange={handleChange}
            className="mc-select"
          >
            <option value="">Seleccione una opción...</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro / Prefiero no decirlo</option>
          </select>
        </div>

        {/* Teléfono */}
        <div className="mc-field">
          <label className="mc-label">Teléfono</label>
          <input
            id="input-telefono"
            type="tel"
            name="telefono"
            value={data.telefono || ''}
            onChange={handleChange}
            className="mc-input"
            placeholder="Ej. 809-555-5555"
          />
        </div>

        {/* Correo */}
        <div className="mc-field">
          <label className="mc-label">Correo Electrónico</label>
          <input
            id="input-correo"
            type="email"
            name="correo"
            value={data.correo || ''}
            onChange={handleChange}
            className="mc-input"
            placeholder="ejemplo@correo.com"
          />
        </div>

        {/* Dirección */}
        <div className="mc-field full-width">
          <label className="mc-label">Dirección de Residencia</label>
          <textarea
            id="textarea-direccion"
            name="direccion"
            value={data.direccion || ''}
            onChange={handleChange}
            rows={2}
            className="mc-textarea"
            placeholder="Calle, número, sector, ciudad..."
          />
        </div>
      </div>
    </div>
  );
}
