export { capitalize, reverseString, Calculator, caesarCipher, analyzeArray };

function capitalize(string){
    let stringArray = string.split("");
    stringArray[0] = stringArray[0].toUpperCase();
    return stringArray.join("");
}

function reverseString(string){
    let stringArray = string.split("");
    stringArray.reverse();
    return stringArray.join("");
}

class Calculator{
    add(a, b){
        return a + b;
    }
    subtract(a, b){
        return a - b;
    }
    divide(a, b){
        return a / b;
    }
    multiply(a, b){
        return a * b;
    }
}

function caesarCipher(string, num){
    let stringArray = string.split("");
    if(num > 25){
        let reduceOver = 26 * (Math.floor(num/26));
        num = num - reduceOver;
    }
    for(let i = 0; i < stringArray.length; i++){
        let charCode = stringArray[i].charCodeAt(0)
        let char = stringArray[i];
        if(charCode > 96 && charCode < 123){
            stringArray[i] = shiftChars(char, num);
        }
        else if(charCode > 64 && charCode < 91){
            char = char.toLowerCase();
            stringArray[i] = shiftChars(char, num).toUpperCase();
        }
    }
    return stringArray.join("");
}

function shiftChars(char, num){
    let alphabetString = "abcdefghijklmnopqrstuvwxyz";
    let charIndex = alphabetString.indexOf(char);
    let newCharIndex = null;
    if(charIndex + num > 25){
        newCharIndex = (charIndex + num) - 26;
    }
    else{
        newCharIndex = charIndex + num;
    }
    return alphabetString.charAt(newCharIndex);
}

function analyzeArray(array){
    let sum = 0;
    let minNum = array[0];
    let maxNum = array[0];
    for(let i = 0; i < array.length; i++){
        sum += array[i];
        if(minNum > array[i]){
            minNum = array[i];
        }
        if(maxNum < array[i]){
            maxNum = array[i];
        }
    }
    return {
        average:  sum / array.length,
        min: minNum,
        max: maxNum,
        length: array.length
    }
}
