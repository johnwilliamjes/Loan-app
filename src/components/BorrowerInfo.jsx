import React from 'react';

export default function BorrowerInfo({ formData, updateField, errors }) {
    const handleChange = (e) => {
        updateField(e.target.name, e.target.value);
    };

    const formatSSN = (value) => {
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 3) return numbers;
        if (numbers.length <= 5) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
        return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5, 9)}`;
    };

    const formatPhone = (value) => {
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 3) return numbers;
        if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
        return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
    };

    const handleSSNChange = (e) => {
        const formatted = formatSSN(e.target.value);
        updateField('ssn', formatted);
    };

    const handlePhoneChange = (e) => {
        const formatted = formatPhone(e.target.value);
        updateField('phone', formatted);
    };

    return (
        <div className="form-step">
            <h2>Borrower Information</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                Please provide your personal information to begin the loan application process.
            </p>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="firstName">First Name *</label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="form-input"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        data-validation="required"
                    />
                    {errors.firstName && <div className="form-error">⚠ {errors.firstName}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="lastName">Last Name *</label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="form-input"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        data-validation="required"
                    />
                    {errors.lastName && <div className="form-error">⚠ {errors.lastName}</div>}
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john.doe@example.com"
                        data-pattern="email"
                    />
                    {errors.email && <div className="form-error">⚠ {errors.email}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number *</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="555-123-4567"
                        data-pattern="phone"
                        maxLength="12"
                    />
                    {errors.phone && <div className="form-error">⚠ {errors.phone}</div>}
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="ssn">Social Security Number *</label>
                    <input
                        type="text"
                        id="ssn"
                        name="ssn"
                        className="form-input"
                        value={formData.ssn}
                        onChange={handleSSNChange}
                        placeholder="XXX-XX-XXXX"
                        data-pattern="ssn"
                        maxLength="11"
                    />
                    {errors.ssn && <div className="form-error">⚠ {errors.ssn}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="dateOfBirth">Date of Birth *</label>
                    <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        className="form-input"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        data-validation="required"
                    />
                    {errors.dateOfBirth && <div className="form-error">⚠ {errors.dateOfBirth}</div>}
                </div>
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="address">Street Address *</label>
                <input
                    type="text"
                    id="address"
                    name="address"
                    className="form-input"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Main Street"
                    data-validation="required"
                />
                {errors.address && <div className="form-error">⚠ {errors.address}</div>}
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="city">City *</label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        className="form-input"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="New York"
                        data-validation="required"
                    />
                    {errors.city && <div className="form-error">⚠ {errors.city}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="state">State *</label>
                    <select
                        id="state"
                        name="state"
                        className="form-select"
                        value={formData.state}
                        onChange={handleChange}
                        data-validation="required"
                    >
                        <option value="">Select State</option>
                        <option value="AL">Alabama</option>
                        <option value="AK">Alaska</option>
                        <option value="AZ">Arizona</option>
                        <option value="CA">California</option>
                        <option value="FL">Florida</option>
                        <option value="NY">New York</option>
                        <option value="TX">Texas</option>
                        {/* Add more states as needed */}
                    </select>
                    {errors.state && <div className="form-error">⚠ {errors.state}</div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="zipCode">Zip Code *</label>
                    <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        className="form-input"
                        value={formData.zipCode}
                        onChange={handleChange}
                        placeholder="10001"
                        data-pattern="zipcode"
                        maxLength="10"
                    />
                    {errors.zipCode && <div className="form-error">⚠ {errors.zipCode}</div>}
                </div>
            </div>
        </div>
    );
}
