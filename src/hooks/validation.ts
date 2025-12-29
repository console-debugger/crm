export const useValidation = () => {

    const validateEmail = (value: string = '', fieldname: string = '') => {
        const emailRegex = /^[A-Z0-9_-]+([\.][A-Z0-9_]+)*@[A-Z0-9-]+(\.[a-zA-Z]{2,3})+$/i;
        value = value?.toString()?.trim();
        if (value == "" || value == undefined || value == null) {
            return { status: false, error: fieldname ? `Please enter ${fieldname}` : 'Please enter an email address' };
        }
        else if (!emailRegex.test(value)) {
            return { status: false, error: fieldname ? `Please enter valid ${fieldname}` : 'Please enter valid email address.' };
        }
        else {
            return { status: true, error: '' };
        }
    }

    const requireField = (value: string | number = '', fieldname: string = '') => {
        value = value?.toString()?.trim();
        if (!value || value == "" || value == undefined || value == null) {
            return { status: false, error: fieldname ? `Please enter ${fieldname}` : `Please enter required value.` };
        }
        else {
            return { status: true, error: '' };
        }
    }

    const validateMatchPassword = (password: string = '', confPassword: string = '', fieldName: string = '') => {
        if (!password || password == "" || password == undefined || password == null) {
            return { status: false, error: fieldName ? `Please enter ${fieldName}` : 'Please enter confirm password' }
        } else if (password != confPassword) {
            return { status: false, error: fieldName ? `${fieldName} and Password should be same` : 'Password and Confirm password should be same.' }
        } else {
            return { status: true, error: '' };
        }
    }

    const validateMobileNo = (mobile: string = '', fieldName: string = '') => {
        let pattern
        mobile = mobile?.toString()?.trim();
        pattern = /^[6-9]\d{9}$/
        if (!mobile || mobile == "" || mobile == undefined || mobile == null) {
            return { status: false, error: fieldName ? `Please enter ${fieldName}` : 'Please enter mobile number' };
        }
        else if (!pattern.test(mobile)) {
            return { status: false, error: fieldName ? `Please enter valid ${fieldName}` : "Please enter valid mobile number" };
        }
        else {
            return { status: true, error: '' };
        }
    }


    return {
        validateEmail,
        requireField,
        validateMatchPassword,
        validateMobileNo
    }

}