import React from 'react';

export default function EmploymentInfo({ formData, updateField, errors }) {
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

    const calculateMonthlyIncome = () => {
        if (formData.annualIncome) {
            return formatCurrency(formData.annualIncome / 12);
        }
        return '$0';
    };

    return (
        <div className="form-step">
            <h2>Employment Information</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                Please provide details about your employment and income.
            </p>

            <div className="form-group">
                <label className="form-label">Employment Status *</label>
                <div className="radio-group">
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="employed"
                            name="employmentStatus"
                            value="employed"
                            checked={formData.employmentStatus === 'employed'}
                            onChange={handleChange}
                            data-validation="required"
                        />
                        <label className="radio-label" htmlFor="employed">Employed</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="self-employed"
                            name="employmentStatus"
                            value="self-employed"
                            checked={formData.employmentStatus === 'self-employed'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="self-employed">Self-Employed</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="retired"
                            name="employmentStatus"
                            value="retired"
                            checked={formData.employmentStatus === 'retired'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="retired">Retired</label>
                    </div>
                    <div className="radio-option">
                        <input
                            type="radio"
                            id="unemployed"
                            name="employmentStatus"
                            value="unemployed"
                            checked={formData.employmentStatus === 'unemployed'}
                            onChange={handleChange}
                        />
                        <label className="radio-label" htmlFor="unemployed">Unemployed</label>
                    </div>
                </div>
                {errors.employmentStatus && <div className="form-error">⚠ {errors.employmentStatus}</div>}
            </div>

            {(formData.employmentStatus === 'employed' || formData.employmentStatus === 'self-employed') && (
                <>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="employerName">
                                {formData.employmentStatus === 'self-employed' ? 'Business Name *' : 'Employer Name *'}
                            </label>
                            <input
                                type="text"
                                id="employerName"
                                name="employerName"
                                className="form-input"
                                value={formData.employerName}
                                onChange={handleChange}
                                placeholder={formData.employmentStatus === 'self-employed' ? 'ABC Consulting LLC' : 'Acme Corporation'}
                                data-validation="required"
                            />
                            {errors.employerName && <div className="form-error">⚠ {errors.employerName}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="jobTitle">
                                {formData.employmentStatus === 'self-employed' ? 'Occupation *' : 'Job Title *'}
                            </label>
                            <input
                                type="text"
                                id="jobTitle"
                                name="jobTitle"
                                className="form-input"
                                value={formData.jobTitle}
                                onChange={handleChange}
                                placeholder="Software Engineer"
                                data-validation="required"
                            />
                            {errors.jobTitle && <div className="form-error">⚠ {errors.jobTitle}</div>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="yearsEmployed">
                            Years at Current Employment
                        </label>
                        <input
                            type="number"
                            id="yearsEmployed"
                            name="yearsEmployed"
                            className="form-input"
                            value={formData.yearsEmployed}
                            onChange={handleChange}
                            placeholder="5"
                            min="0"
                            step="0.5"
                            data-type="number"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="annualIncome">Annual Income *</label>
                            <input
                                type="number"
                                id="annualIncome"
                                name="annualIncome"
                                className="form-input"
                                value={formData.annualIncome}
                                onChange={handleChange}
                                placeholder="75000"
                                min="0"
                                data-validation="required"
                                data-type="currency"
                            />
                            {errors.annualIncome && <div className="form-error">⚠ {errors.annualIncome}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="monthlyIncome">Monthly Income (Calculated)</label>
                            <input
                                type="text"
                                id="monthlyIncome"
                                name="monthlyIncome"
                                className="form-input"
                                value={calculateMonthlyIncome()}
                                readOnly
                                style={{ backgroundColor: 'var(--color-bg-tertiary)', cursor: 'not-allowed' }}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="additionalIncome">
                            Additional Monthly Income (Optional)
                        </label>
                        <input
                            type="number"
                            id="additionalIncome"
                            name="additionalIncome"
                            className="form-input"
                            value={formData.additionalIncome}
                            onChange={handleChange}
                            placeholder="e.g., rental income, investments"
                            min="0"
                            data-type="currency"
                        />
                        <p style={{
                            color: 'var(--color-text-muted)',
                            fontSize: '0.875rem',
                            marginTop: 'var(--spacing-xs)'
                        }}>
                            Include any additional sources of income such as rental properties, investments, or side businesses
                        </p>
                    </div>
                </>
            )}

            {formData.employmentStatus === 'retired' && (
                <div className="form-group">
                    <label className="form-label" htmlFor="annualIncome">Annual Retirement Income *</label>
                    <input
                        type="number"
                        id="annualIncome"
                        name="annualIncome"
                        className="form-input"
                        value={formData.annualIncome}
                        onChange={handleChange}
                        placeholder="50000"
                        min="0"
                        data-validation="required"
                        data-type="currency"
                    />
                    <p style={{
                        color: 'var(--color-text-muted)',
                        fontSize: '0.875rem',
                        marginTop: 'var(--spacing-xs)'
                    }}>
                        Include pension, Social Security, and investment income
                    </p>
                    {errors.annualIncome && <div className="form-error">⚠ {errors.annualIncome}</div>}
                </div>
            )}

            {formData.annualIncome && (
                <div className="glass-card" style={{ marginTop: 'var(--spacing-xl)' }}>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--spacing-sm)' }}>
                        Income Summary
                    </h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                        <span style={{ color: 'var(--color-text-secondary)' }}>Annual Income:</span>
                        <span style={{ fontWeight: '600' }}>{formatCurrency(formData.annualIncome)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                        <span style={{ color: 'var(--color-text-secondary)' }}>Monthly Income:</span>
                        <span style={{ fontWeight: '600' }}>{calculateMonthlyIncome()}</span>
                    </div>
                    {formData.additionalIncome && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 'var(--spacing-sm)', borderTop: '1px solid var(--color-divider)' }}>
                            <span style={{ color: 'var(--color-text-secondary)' }}>Additional Monthly:</span>
                            <span style={{ fontWeight: '600', color: 'var(--color-success)' }}>
                                +{formatCurrency(formData.additionalIncome)}
                            </span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
