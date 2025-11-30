import React from 'react';
import { ACTION_TYPES } from '../reducers/formReducer';

export default function AssetsLiabilities({ formData, dispatch, errors }) {
    const handleAddAsset = () => {
        dispatch({ type: ACTION_TYPES.ADD_ASSET });
    };

    const handleRemoveAsset = (id) => {
        dispatch({ type: ACTION_TYPES.REMOVE_ASSET, id });
    };

    const handleAssetChange = (id, field, value) => {
        dispatch({ type: ACTION_TYPES.UPDATE_ASSET, id, field, value });
    };

    const handleAddLiability = () => {
        dispatch({ type: ACTION_TYPES.ADD_LIABILITY });
    };

    const handleRemoveLiability = (id) => {
        dispatch({ type: ACTION_TYPES.REMOVE_LIABILITY, id });
    };

    const handleLiabilityChange = (id, field, value) => {
        dispatch({ type: ACTION_TYPES.UPDATE_LIABILITY, id, field, value });
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value || 0);
    };

    const calculateTotalAssets = () => {
        return formData.assets.reduce((total, asset) => {
            return total + (parseFloat(asset.value) || 0);
        }, 0);
    };

    const calculateTotalLiabilities = () => {
        return formData.liabilities.reduce((total, liability) => {
            return total + (parseFloat(liability.amount) || 0);
        }, 0);
    };

    const calculateNetWorth = () => {
        return calculateTotalAssets() - calculateTotalLiabilities();
    };

    return (
        <div className="form-step">
            <h2>Assets & Liabilities</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                Provide information about your assets and liabilities to help us evaluate your financial position.
            </p>

            {/* Assets Section */}
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)' }}>Assets</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: 'var(--spacing-md)' }}>
                    List your assets such as savings accounts, investments, real estate, vehicles, etc.
                </p>

                <div className="list-items">
                    {formData.assets.map((asset, index) => (
                        <div key={asset.id} className="list-item">
                            {formData.assets.length > 0 && (
                                <button
                                    type="button"
                                    className="list-item-remove"
                                    onClick={() => handleRemoveAsset(asset.id)}
                                    aria-label="Remove asset"
                                >
                                    ×
                                </button>
                            )}

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label" htmlFor={`asset-type-${asset.id}`}>
                                        Asset Type
                                    </label>
                                    <select
                                        id={`asset-type-${asset.id}`}
                                        className="form-select"
                                        value={asset.type}
                                        onChange={(e) => handleAssetChange(asset.id, 'type', e.target.value)}
                                    >
                                        <option value="">Select Type</option>
                                        <option value="savings">Savings Account</option>
                                        <option value="checking">Checking Account</option>
                                        <option value="investment">Investment Account</option>
                                        <option value="retirement">Retirement Account (401k, IRA)</option>
                                        <option value="real-estate">Real Estate</option>
                                        <option value="vehicle">Vehicle</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor={`asset-value-${asset.id}`}>
                                        Value ($)
                                    </label>
                                    <input
                                        type="number"
                                        id={`asset-value-${asset.id}`}
                                        className="form-input"
                                        value={asset.value}
                                        onChange={(e) => handleAssetChange(asset.id, 'value', e.target.value)}
                                        placeholder="50000"
                                        min="0"
                                        data-type="currency"
                                    />
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" htmlFor={`asset-description-${asset.id}`}>
                                    Description
                                </label>
                                <input
                                    type="text"
                                    id={`asset-description-${asset.id}`}
                                    className="form-input"
                                    value={asset.description}
                                    onChange={(e) => handleAssetChange(asset.id, 'description', e.target.value)}
                                    placeholder="e.g., Chase Savings Account"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    className="btn btn-add"
                    onClick={handleAddAsset}
                >
                    + Add Asset
                </button>
            </div>

            {/* Liabilities Section */}
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)' }}>Liabilities</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: 'var(--spacing-md)' }}>
                    List your liabilities such as credit card debt, student loans, auto loans, mortgages, etc.
                </p>

                <div className="list-items">
                    {formData.liabilities.map((liability, index) => (
                        <div key={liability.id} className="list-item">
                            {formData.liabilities.length > 0 && (
                                <button
                                    type="button"
                                    className="list-item-remove"
                                    onClick={() => handleRemoveLiability(liability.id)}
                                    aria-label="Remove liability"
                                >
                                    ×
                                </button>
                            )}

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label" htmlFor={`liability-type-${liability.id}`}>
                                        Liability Type
                                    </label>
                                    <select
                                        id={`liability-type-${liability.id}`}
                                        className="form-select"
                                        value={liability.type}
                                        onChange={(e) => handleLiabilityChange(liability.id, 'type', e.target.value)}
                                    >
                                        <option value="">Select Type</option>
                                        <option value="credit-card">Credit Card</option>
                                        <option value="student-loan">Student Loan</option>
                                        <option value="auto-loan">Auto Loan</option>
                                        <option value="mortgage">Mortgage</option>
                                        <option value="personal-loan">Personal Loan</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor={`liability-amount-${liability.id}`}>
                                        Total Amount ($)
                                    </label>
                                    <input
                                        type="number"
                                        id={`liability-amount-${liability.id}`}
                                        className="form-input"
                                        value={liability.amount}
                                        onChange={(e) => handleLiabilityChange(liability.id, 'amount', e.target.value)}
                                        placeholder="15000"
                                        min="0"
                                        data-type="currency"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor={`liability-payment-${liability.id}`}>
                                        Monthly Payment ($)
                                    </label>
                                    <input
                                        type="number"
                                        id={`liability-payment-${liability.id}`}
                                        className="form-input"
                                        value={liability.monthlyPayment}
                                        onChange={(e) => handleLiabilityChange(liability.id, 'monthlyPayment', e.target.value)}
                                        placeholder="300"
                                        min="0"
                                        data-type="currency"
                                    />
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" htmlFor={`liability-description-${liability.id}`}>
                                    Description
                                </label>
                                <input
                                    type="text"
                                    id={`liability-description-${liability.id}`}
                                    className="form-input"
                                    value={liability.description}
                                    onChange={(e) => handleLiabilityChange(liability.id, 'description', e.target.value)}
                                    placeholder="e.g., Chase Freedom Credit Card"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    className="btn btn-add"
                    onClick={handleAddLiability}
                >
                    + Add Liability
                </button>
            </div>

            {/* Financial Summary */}
            {(formData.assets.length > 0 || formData.liabilities.length > 0) && (
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)' }}>
                        Financial Summary
                    </h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                        <span style={{ color: 'var(--color-text-secondary)' }}>Total Assets:</span>
                        <span style={{ fontWeight: '600', color: 'var(--color-success)' }}>
                            {formatCurrency(calculateTotalAssets())}
                        </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                        <span style={{ color: 'var(--color-text-secondary)' }}>Total Liabilities:</span>
                        <span style={{ fontWeight: '600', color: 'var(--color-error)' }}>
                            {formatCurrency(calculateTotalLiabilities())}
                        </span>
                    </div>

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        paddingTop: 'var(--spacing-md)',
                        borderTop: '2px solid var(--color-border)',
                        marginTop: 'var(--spacing-md)'
                    }}>
                        <span style={{ fontSize: '1.125rem', fontWeight: '600' }}>Net Worth:</span>
                        <span style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            background: `linear-gradient(135deg, ${calculateNetWorth() >= 0 ? 'var(--color-success)' : 'var(--color-error)'}, var(--color-secondary))`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            {formatCurrency(calculateNetWorth())}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
