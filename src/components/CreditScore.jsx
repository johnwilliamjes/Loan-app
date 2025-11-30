import React from 'react';

export default function CreditScore({ formData, updateField, errors }) {
    const handleChange = (e) => {
        updateField(e.target.name, e.target.value);
    };

    const getCreditScoreColor = (score) => {
        if (score >= 740) return '#10b981'; // Excellent - Green
        if (score >= 670) return '#06b6d4'; // Good - Cyan
        if (score >= 580) return '#f59e0b'; // Fair - Orange
        return '#ef4444'; // Poor - Red
    };

    const getCreditScoreRating = (score) => {
        if (score >= 740) return 'Excellent';
        if (score >= 670) return 'Good';
        if (score >= 580) return 'Fair';
        return 'Poor';
    };

    return (
        <div className="form-step">
            <h2>Credit Information</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                Help us understand your credit history to provide the best loan options.
            </p>

            <div className="credit-score-display">
                <div
                    className="credit-score-value"
                    style={{
                        background: `linear-gradient(135deg, ${getCreditScoreColor(formData.creditScore)}, var(--color-secondary))`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    {formData.creditScore}
                </div>
                <div className="credit-score-label">
                    {getCreditScoreRating(formData.creditScore)} Credit Score
                </div>
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="creditScore">
                    Credit Score Range (300 - 850)
                </label>
                <input
                    type="range"
                    id="creditScore"
                    name="creditScore"
                    className="range-slider"
                    min="300"
                    max="850"
                    step="10"
                    value={formData.creditScore}
                    onChange={handleChange}
                    data-score={formData.creditScore}
                />
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 'var(--spacing-sm)',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.875rem'
                }}>
                    <span>300 (Poor)</span>
                    <span>850 (Excellent)</span>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Have you filed for bankruptcy in the past 7 years? *</label>
                <div className="radio-group">
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="bankruptcyNo"
                            name="bankruptcyHistory"
                            value="no"
                            checked={formData.bankruptcyHistory === 'no'}
                            onChange={handleChange}
                            data-validation="required"
                        />
                        <label className="radio-label" htmlFor="bankruptcyNo">No</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="bankruptcyYes"
                            name="bankruptcyHistory"
                            value="yes"
                            checked={formData.bankruptcyHistory === 'yes'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="bankruptcyYes">Yes</label>
                    </div>
                </div>
                {errors.bankruptcyHistory && <div className="form-error">⚠ {errors.bankruptcyHistory}</div>}
            </div>

            <div className="form-group">
                <label className="form-label">Do you have any late payments in the past 12 months? *</label>
                <div className="radio-group">
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="latePaymentsNo"
                            name="latePayments"
                            value="no"
                            checked={formData.latePayments === 'no'}
                            onChange={handleChange}
                            data-validation="required"
                        />
                        <label className="radio-label" htmlFor="latePaymentsNo">No</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="latePayments1-2"
                            name="latePayments"
                            value="1-2"
                            checked={formData.latePayments === '1-2'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="latePayments1-2">1-2 Times</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="latePayments3+"
                            name="latePayments"
                            value="3+"
                            checked={formData.latePayments === '3+'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="latePayments3+">3+ Times</label>
                    </div>
                </div>
                {errors.latePayments && <div className="form-error">⚠ {errors.latePayments}</div>}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="existingDebts">
                    Number of Existing Credit Accounts
                </label>
                <input
                    type="number"
                    id="existingDebts"
                    name="existingDebts"
                    className="form-input"
                    value={formData.existingDebts}
                    onChange={handleChange}
                    placeholder="e.g., 3"
                    min="0"
                    data-type="number"
                />
            </div>
        </div>
    );
}
