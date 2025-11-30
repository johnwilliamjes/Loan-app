import React, { useReducer, useState } from 'react';
import { formReducer, initialState, ACTION_TYPES } from './reducers/formReducer';
import { useFormValidation } from './hooks/useFormValidation';
import Login from './components/Login';
import BorrowerInfo from './components/BorrowerInfo';
import CreditScore from './components/CreditScore';
import LoanDetails from './components/LoanDetails';
import EmploymentInfo from './components/EmploymentInfo';
import AssetsLiabilities from './components/AssetsLiabilities';
import './index.css';

const STEPS = [
  { id: 0, title: 'Borrower Information', component: 'BorrowerInfo' },
  { id: 1, title: 'Credit Information', component: 'CreditScore' },
  { id: 2, title: 'Loan Details', component: 'LoanDetails' },
  { id: 3, title: 'Employment', component: 'EmploymentInfo' },
  { id: 4, title: 'Assets & Liabilities', component: 'AssetsLiabilities' },
];

function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [user, setUser] = useState(null);
  const validation = useFormValidation();

  const handleLogin = (userData) => {
    setUser(userData);
    console.log('User logged in:', userData);
  };

  const handleLogout = () => {
    setUser(null);
    // Reset form when logging out
    window.location.reload();
  };

  const updateField = (field, value) => {
    dispatch({ type: ACTION_TYPES.UPDATE_FIELD, field, value });
  };

  const handleNext = () => {
    // Validate current step
    let errors = {};

    switch (state.currentStep) {
      case 0:
        errors = validation.validateBorrowerInfo(state.formData);
        break;
      case 1:
        errors = validation.validateCreditScore(state.formData);
        break;
      case 2:
        errors = validation.validateLoanDetails(state.formData);
        break;
      case 3:
        errors = validation.validateEmploymentInfo(state.formData);
        break;
      case 4:
        // No validation for assets/liabilities - optional
        break;
      default:
        break;
    }

    if (Object.keys(errors).length > 0) {
      dispatch({ type: ACTION_TYPES.SET_ERRORS, errors });
      // Scroll to first error
      const firstError = document.querySelector('.form-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    dispatch({ type: ACTION_TYPES.NEXT_STEP });
  };

  const handlePrev = () => {
    dispatch({ type: ACTION_TYPES.PREV_STEP });
  };

  const handleSubmit = async () => {
    dispatch({ type: ACTION_TYPES.SUBMIT_FORM });

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', state.formData);
      dispatch({ type: ACTION_TYPES.SUBMIT_SUCCESS });
    }, 1500);
  };

  const calculateProgress = () => {
    return ((state.currentStep + 1) / STEPS.length) * 100;
  };

  const renderCurrentStep = () => {
    const commonProps = {
      formData: state.formData,
      updateField,
      errors: state.errors,
      dispatch,
    };

    switch (state.currentStep) {
      case 0:
        return <BorrowerInfo {...commonProps} />;
      case 1:
        return <CreditScore {...commonProps} />;
      case 2:
        return <LoanDetails {...commonProps} />;
      case 3:
        return <EmploymentInfo {...commonProps} />;
      case 4:
        return <AssetsLiabilities {...commonProps} />;
      default:
        return null;
    }
  };

  // Show login screen if user is not authenticated
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (state.isSubmitted) {
    return (
      <div className="app-container">
        <div className="glass-card">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h1 className="success-title">Application Submitted Successfully!</h1>
            <p className="success-text">
              Thank you for submitting your loan application. Our team will review your information and contact you within 2-3 business days.
            </p>
            <div style={{ marginTop: 'var(--spacing-2xl)' }}>
              <button
                className="btn btn-primary"
                onClick={() => window.location.reload()}
              >
                Submit Another Application
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* User Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--spacing-lg)',
        padding: 'var(--spacing-md)',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)'
      }}>
        <div>
          <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            Welcome back,
          </span>
          <h3 style={{
            margin: '0',
            fontSize: '1.125rem',
            color: 'var(--color-primary-light)'
          }}>
            {user.name}
          </h3>
        </div>
        <button
          onClick={handleLogout}
          className="btn btn-secondary"
          style={{ padding: '0.5rem 1rem' }}
        >
          Logout
        </button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
        <h1>Loan Application</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>
          Complete the form below to apply for your loan
        </p>
      </div>

      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${calculateProgress()}%` }}
            data-progress={calculateProgress()}
          />
        </div>
        <div className="progress-text">
          Step {state.currentStep + 1} of {STEPS.length}: {STEPS[state.currentStep].title}
        </div>
      </div>

      {/* Step Indicators */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 'var(--spacing-2xl)',
        gap: 'var(--spacing-sm)',
        flexWrap: 'wrap'
      }}>
        {STEPS.map((step, index) => (
          <div
            key={step.id}
            style={{
              flex: 1,
              minWidth: '120px',
              padding: 'var(--spacing-sm)',
              textAlign: 'center',
              fontSize: '0.875rem',
              borderRadius: 'var(--radius-md)',
              background: index <= state.currentStep
                ? 'var(--color-surface-elevated)'
                : 'var(--color-bg-secondary)',
              border: index === state.currentStep
                ? '2px solid var(--color-primary)'
                : '1px solid var(--color-border)',
              transition: 'all var(--transition-fast)',
              cursor: index < state.currentStep ? 'pointer' : 'default',
              opacity: index <= state.currentStep ? 1 : 0.5,
            }}
            onClick={() => {
              if (index < state.currentStep) {
                dispatch({ type: ACTION_TYPES.PREV_STEP });
              }
            }}
            data-step={index}
            data-active={index === state.currentStep}
          >
            <div style={{
              fontWeight: index === state.currentStep ? '600' : '400',
              color: index === state.currentStep ? 'var(--color-primary-light)' : 'var(--color-text-secondary)'
            }}>
              {index < state.currentStep && '✓ '}
              {step.title}
            </div>
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="glass-card">
        {renderCurrentStep()}

        {/* Navigation Buttons */}
        <div className="step-navigation">
          {state.currentStep > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handlePrev}
              disabled={state.isSubmitting}
            >
              ← Previous
            </button>
          )}

          <div style={{ flex: 1 }} />

          {state.currentStep < STEPS.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNext}
              disabled={state.isSubmitting}
            >
              Next →
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={state.isSubmitting}
            >
              {state.isSubmitting ? (
                <>
                  <span className="loading" /> Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          )}
        </div>
      </div>

      {/* Help Text */}
      <div style={{
        textAlign: 'center',
        marginTop: 'var(--spacing-2xl)',
        color: 'var(--color-text-muted)',
        fontSize: '0.875rem'
      }}>
        <p>
          Need help? Contact our support team at{' '}
          <a
            href="mailto:support@loanapp.com"
            style={{ color: 'var(--color-primary-light)', textDecoration: 'none' }}
          >
            support@loanapp.com
          </a>
        </p>
      </div>
    </div>
  );
}

export default App;
