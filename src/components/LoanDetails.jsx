import React from 'react';

export default function LoanDetails({ formData, updateField, errors }) {
    const handleChange = (e) => {
        updateField(e.target.name, e.target.value);
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    const calculateMonthlyPayment = () => {
        const principal = formData.loanAmount;
        const years = parseInt(formData.loanTerm);
        const rate = 0.065; // 6.5% annual rate (example)
        const monthlyRate = rate / 12;
        const numPayments = years * 12;

        if (principal && years) {
            const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
                (Math.pow(1 + monthlyRate, numPayments) - 1);
            return formatCurrency(payment);
        }
        return '$0';
    };

    return (
        <div className="form-step">
            <h2>Loan Details</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                Tell us about the loan you're seeking.
            </p>

            <div className="form-group">
                <label className="form-label" htmlFor="loanAmount">
                    Loan Amount: {formatCurrency(formData.loanAmount)}
                </label>
                <input
                    type="range"
                    id="loanAmount"
                    name="loanAmount"
                    className="range-slider"
                    min="10000"
                    max="1000000"
                    step="5000"
                    value={formData.loanAmount}
                    onChange={handleChange}
                    data-amount={formData.loanAmount}
                />
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 'var(--spacing-sm)',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.875rem'
                }}>
                    <span>$10,000</span>
                    <span>$1,000,000</span>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="loanPurpose">Loan Purpose *</label>
                <select
                    id="loanPurpose"
                    name="loanPurpose"
                    className="form-select"
                    value={formData.loanPurpose}
                    onChange={handleChange}
                    data-validation="required"
                >
                    <option value="">Select Purpose</option>
                    <option value="home-purchase">Home Purchase</option>
                    <option value="refinance">Refinance</option>
                    <option value="home-improvement">Home Improvement</option>
                    <option value="debt-consolidation">Debt Consolidation</option>
                    <option value="business">Business</option>
                    <option value="other">Other</option>
                </select>
                {errors.loanPurpose && <div className="form-error">⚠ {errors.loanPurpose}</div>}
            </div>

            <div className="form-group">
                <label className="form-label">Loan Term *</label>
                <div className="radio-group">
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="term15"
                            name="loanTerm"
                            value="15"
                            checked={formData.loanTerm === '15'}
                            onChange={handleChange}
                            data-validation="required"
                        />
                        <label className="radio-label" htmlFor="term15">15 Years</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="term20"
                            name="loanTerm"
                            value="20"
                            checked={formData.loanTerm === '20'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="term20">20 Years</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="term30"
                            name="loanTerm"
                            value="30"
                            checked={formData.loanTerm === '30'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="term30">30 Years</label>
                    </div>
                </div>
                {errors.loanTerm && <div className="form-error">⚠ {errors.loanTerm}</div>}
            </div>

            {(formData.loanPurpose === 'home-purchase' || formData.loanPurpose === 'refinance') && (
                <>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="propertyType">Property Type</label>
                            <select
                                id="propertyType"
                                name="propertyType"
                                className="form-select"
                                value={formData.propertyType}
                                onChange={handleChange}
                            >
                                <option value="">Select Type</option>
                                <option value="single-family">Single Family Home</option>
                                <option value="condo">Condominium</option>
                                <option value="townhouse">Townhouse</option>
                                <option value="multi-family">Multi-Family</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="propertyValue">Estimated Property Value</label>
                            <input
                                type="number"
                                id="propertyValue"
                                name="propertyValue"
                                className="form-input"
                                value={formData.propertyValue}
                                onChange={handleChange}
                                placeholder="$300,000"
                                data-type="currency"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="downPayment">
                            Down Payment: {formatCurrency(formData.downPayment)}
                        </label>
                        <input
                            type="range"
                            id="downPayment"
                            name="downPayment"
                            className="range-slider"
                            min="0"
                            max="500000"
                            step="5000"
                            value={formData.downPayment}
                            onChange={handleChange}
                            data-amount={formData.downPayment}
                        />
                    </div>
                </>
            )}

            <div className="glass-card" style={{ marginTop: 'var(--spacing-xl)' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-sm)' }}>
                    Estimated Monthly Payment
                </h3>
                <div style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}>
                    {calculateMonthlyPayment()}
                </div>
                <p style={{
                    color: 'var(--color-text-muted)',
                    fontSize: '0.875rem',
                    marginTop: 'var(--spacing-xs)'
                }}>
                    Based on 6.5% APR (example rate)
                </p>
            </div>
        </div>
    );
}
