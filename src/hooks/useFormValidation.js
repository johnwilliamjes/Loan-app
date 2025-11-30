// Custom validation hook with pattern matching
export function useFormValidation() {
    const patterns = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
        ssn: /^(?!000|666)[0-8][0-9]{2}-(?!00)[0-9]{2}-(?!0000)[0-9]{4}$/,
        zipCode: /^\d{5}(-\d{4})?$/,
    };

    const validateEmail = (email) => {
        if (!email) return 'Email is required';
        if (!patterns.email.test(email)) return 'Invalid email format';
        return null;
    };

    const validatePhone = (phone) => {
        if (!phone) return 'Phone number is required';
        if (!patterns.phone.test(phone)) return 'Invalid phone format (XXX-XXX-XXXX)';
        return null;
    };

    const validateSSN = (ssn) => {
        if (!ssn) return 'SSN is required';
        if (!patterns.ssn.test(ssn)) return 'Invalid SSN format (XXX-XX-XXXX)';
        return null;
    };

    const validateRequired = (value, fieldName) => {
        if (!value || value.toString().trim() === '') {
            return `${fieldName} is required`;
        }
        return null;
    };

    const validateZipCode = (zipCode) => {
        if (!zipCode) return 'Zip code is required';
        if (!patterns.zipCode.test(zipCode)) return 'Invalid zip code';
        return null;
    };

    const validateCreditScoreValue = (score) => {
        const numScore = parseInt(score);
        if (numScore < 300 || numScore > 850) {
            return 'Credit score must be between 300 and 850';
        }
        return null;
    };

    const validateBorrowerInfo = (formData) => {
        const errors = {};

        errors.firstName = validateRequired(formData.firstName, 'First name');
        errors.lastName = validateRequired(formData.lastName, 'Last name');
        errors.email = validateEmail(formData.email);
        errors.phone = validatePhone(formData.phone);
        errors.ssn = validateSSN(formData.ssn);
        errors.dateOfBirth = validateRequired(formData.dateOfBirth, 'Date of birth');
        errors.address = validateRequired(formData.address, 'Address');
        errors.city = validateRequired(formData.city, 'City');
        errors.state = validateRequired(formData.state, 'State');
        errors.zipCode = validateZipCode(formData.zipCode);

        // Remove null errors
        Object.keys(errors).forEach(key => {
            if (errors[key] === null) delete errors[key];
        });

        return errors;
    };

    const validateCreditScore = (formData) => {
        const errors = {};

        errors.creditScore = validateCreditScoreValue(formData.creditScore);
        errors.bankruptcyHistory = validateRequired(formData.bankruptcyHistory, 'Bankruptcy history');
        errors.latePayments = validateRequired(formData.latePayments, 'Late payments');

        Object.keys(errors).forEach(key => {
            if (errors[key] === null) delete errors[key];
        });

        return errors;
    };

    const validateLoanDetails = (formData) => {
        const errors = {};

        if (!formData.loanAmount || formData.loanAmount < 1000) {
            errors.loanAmount = 'Loan amount must be at least $1,000';
        }

        errors.loanPurpose = validateRequired(formData.loanPurpose, 'Loan purpose');
        errors.loanTerm = validateRequired(formData.loanTerm, 'Loan term');

        Object.keys(errors).forEach(key => {
            if (errors[key] === null) delete errors[key];
        });

        return errors;
    };

    const validateEmploymentInfo = (formData) => {
        const errors = {};

        errors.employmentStatus = validateRequired(formData.employmentStatus, 'Employment status');

        if (formData.employmentStatus === 'employed') {
            errors.employerName = validateRequired(formData.employerName, 'Employer name');
            errors.jobTitle = validateRequired(formData.jobTitle, 'Job title');
            errors.annualIncome = validateRequired(formData.annualIncome, 'Annual income');
        }

        Object.keys(errors).forEach(key => {
            if (errors[key] === null) delete errors[key];
        });

        return errors;
    };

    return {
        validateBorrowerInfo,
        validateCreditScore,
        validateLoanDetails,
        validateEmploymentInfo,
        validateEmail,
        validatePhone,
        validateSSN,
        validateRequired,
    };
}
