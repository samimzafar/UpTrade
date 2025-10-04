
import { NetInfo } from 'react-native';

export function isValidEmail(email) {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (reg.test(email) === true) {
        return true;
    }
    else {
        return false;
    }
}
export function isValidCnic(email) {
    let reg = /^[0-9]+$/;
    if (reg.test(email) === true) {
        return true;
    }
    else {
        return false;
    }
}
export function isValidIncome(income) {
    let reg = /^\d+(\.\d{1,2})?$/;
    if (reg.test(income) === true) {
        return true;
    }
    else {
        return false;
    }
}
export function isValidWeight(weight) {
    let reg = /^\d+(\.\d{1,2})?$/;
    if (reg.test(weight) === true) {
        return true;
    }
    else {
        return false;
    }
}
export function isValidUsername(income) {
    let reg = /^( )*[A-Za-z0-9\u0600-\u06FF]+(?: [A-Za-z0-9\u0600-\u06FF]+)*( )*$/;
    if (reg.test(income) === true) {
        return true;
    }
    else {
        return false;
    }
}
export function isStringContainsSpecialChar(str) {
    let strongRegex = /^[a-zA-Z0-9- ]*$/;
    if (strongRegex.test(str) === false) {
        return true;
    }
    else {
        return false;
    }
}
export function isPasswordStrong(password) {
    // let strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;
    // let strongRegex = /^((?=.*[a-z])|(?=.*[A-Z])|(?=.*[0-9])|(?=.*[!@#\$%\^&\*]))(?=.{8,})/;
    let strongRegex = /^(?=.*[a-z])((?=.*[A-Z])|(?=.*[0-9])|(?=.*[!@#\$%\^&\*]))((?=.*[A-Z])|(?=.*[0-9])|(?=.*[!@#\$%\^&\*]))(?=.{8,})/;
    if (strongRegex.test(password) === true) {
        return true;
    }
    else {
        return false;
    }
}
export function isEmpty(value) {
    if (value == '' || value == undefined) {
        return true;
    }
    else {
        return false;
    }
}

export function isEmailValid(email) {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return reg.test(email);
}

export function isPasswordValid(password) {
    return !!password.match(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[$@$!%* #+=\(\)\^?&])[A-Za-z\d$@$!%* #+=\(\)\^?&]{3,}$/);
}