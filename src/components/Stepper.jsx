import React from 'react';

const steps = [
  { id: 1, label: 'Datos Personales', icon: '👤' },
  { id: 2, label: 'Familiares', icon: '👨‍👩‍👧' },
  { id: 3, label: 'Condiciones', icon: '🩺' },
  { id: 4, label: 'Internamientos', icon: '🏥' },
];

export default function Stepper({ currentStep, maxVisitedStep, onStepClick }) {
  return (
    <div className="mc-stepper">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.id;
        const isActive = currentStep === step.id;
        const isClickable = maxVisitedStep >= step.id;

        return (
          <React.Fragment key={step.id}>
            <div
              className="mc-step-item"
              onClick={() => isClickable && onStepClick(step.id)}
              style={{ cursor: isClickable ? 'pointer' : 'not-allowed' }}
              title={step.label}
            >
              <div className={`mc-step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                {isCompleted ? '✓' : step.id}
              </div>
              <span className={`mc-step-label ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                {step.label}
              </span>
            </div>

            {index < steps.length - 1 && (
              <div className={`mc-step-connector ${currentStep > index + 1 ? 'completed' : ''}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
