// Form reducer for complex state management
export const initialState = {
  currentStep: 0,
  isSubmitting: false,
  isSubmitted: false,
  formData: {
    // Borrower Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ssn: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Credit Score
    creditScore: 700,
    bankruptcyHistory: 'no',
    latePayments: 'no',
    existingDebts: '',
    
    // Loan Details
    loanAmount: 250000,
    loanPurpose: '',
    loanTerm: '30',
    propertyValue: '',
    downPayment: 50000,
    propertyType: '',
    
    // Employment Info
    employmentStatus: '',
    employerName: '',
    jobTitle: '',
    yearsEmployed: '',
    annualIncome: '',
    monthlyIncome: '',
    additionalIncome: '',
    
    // Assets & Liabilities
    assets: [],
    liabilities: [],
  },
  errors: {},
};

export const ACTION_TYPES = {
  UPDATE_FIELD: 'UPDATE_FIELD',
  NEXT_STEP: 'NEXT_STEP',
  PREV_STEP: 'PREV_STEP',
  SET_ERRORS: 'SET_ERRORS',
  SUBMIT_FORM: 'SUBMIT_FORM',
  SUBMIT_SUCCESS: 'SUBMIT_SUCCESS',
  ADD_ASSET: 'ADD_ASSET',
  REMOVE_ASSET: 'REMOVE_ASSET',
  UPDATE_ASSET: 'UPDATE_ASSET',
  ADD_LIABILITY: 'ADD_LIABILITY',
  REMOVE_LIABILITY: 'REMOVE_LIABILITY',
  UPDATE_LIABILITY: 'UPDATE_LIABILITY',
};

export function formReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.UPDATE_FIELD:
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
        errors: {
          ...state.errors,
          [action.field]: undefined,
        },
      };
      
    case ACTION_TYPES.NEXT_STEP:
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, 5),
      };
      
    case ACTION_TYPES.PREV_STEP:
      return {
        ...state,
        currentStep: Math.max(state.currentStep - 1, 0),
      };
      
    case ACTION_TYPES.SET_ERRORS:
      return {
        ...state,
        errors: action.errors,
      };
      
    case ACTION_TYPES.SUBMIT_FORM:
      return {
        ...state,
        isSubmitting: true,
      };
      
    case ACTION_TYPES.SUBMIT_SUCCESS:
      return {
        ...state,
        isSubmitting: false,
        isSubmitted: true,
      };
      
    case ACTION_TYPES.ADD_ASSET:
      return {
        ...state,
        formData: {
          ...state.formData,
          assets: [
            ...state.formData.assets,
            { id: Date.now(), type: '', description: '', value: '' },
          ],
        },
      };
      
    case ACTION_TYPES.REMOVE_ASSET:
      return {
        ...state,
        formData: {
          ...state.formData,
          assets: state.formData.assets.filter(asset => asset.id !== action.id),
        },
      };
      
    case ACTION_TYPES.UPDATE_ASSET:
      return {
        ...state,
        formData: {
          ...state.formData,
          assets: state.formData.assets.map(asset =>
            asset.id === action.id
              ? { ...asset, [action.field]: action.value }
              : asset
          ),
        },
      };
      
    case ACTION_TYPES.ADD_LIABILITY:
      return {
        ...state,
        formData: {
          ...state.formData,
          liabilities: [
            ...state.formData.liabilities,
            { id: Date.now(), type: '', description: '', amount: '', monthlyPayment: '' },
          ],
        },
      };
      
    case ACTION_TYPES.REMOVE_LIABILITY:
      return {
        ...state,
        formData: {
          ...state.formData,
          liabilities: state.formData.liabilities.filter(liability => liability.id !== action.id),
        },
      };
      
    case ACTION_TYPES.UPDATE_LIABILITY:
      return {
        ...state,
        formData: {
          ...state.formData,
          liabilities: state.formData.liabilities.map(liability =>
            liability.id === action.id
              ? { ...liability, [action.field]: action.value }
              : liability
          ),
        },
      };
      
    default:
      return state;
  }
}
