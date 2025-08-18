import { capitalize, reverseString, Calculator, caesarCipher, analyzeArray } from "./index.js";

test("Capitalize first letter of word", () =>{
    expect(capitalize("cucumber")).toBe("Cucumber"); 
    expect(capitalize("burBerry")).toBe("BurBerry");
    expect(capitalize("Mango")).toBe("Mango");
});

test("Capitalize first letter of sentence", () =>{
    expect(capitalize("jason Bourne")).toBe("Jason Bourne");
    expect(capitalize("Theodore Roosevelt")).toBe("Theodore Roosevelt");
});

test("Reverse string of word", () => {
    expect(reverseString("watermelon")).toBe("nolemretaw");
    expect(reverseString("rotator")).toBe("rotator");
    expect(reverseString("BoomBoomPow")).toBe("woPmooBmooB");
})

test("Reverse string of sentence", () => {
    expect(reverseString("Exit the store")).toBe("erots eht tixE");
    expect(reverseString("Anna did TNT")).toBe("TNT did annA");
})

test("Calculate addition", () => {
    const calculate = new Calculator;
    expect(calculate.add(5, 6)).toBe(11);
    expect(calculate.add(99, -5)).toBe(94);
    expect(calculate.add(67, 33)).toBe(100);
    expect(calculate.add(67, -69)).toBe(-2);    
})

test("Calculate subtraction", () => {
    const calculate = new Calculator;
    expect(calculate.subtract(5, 6)).toBe(-1);
    expect(calculate.subtract(99, -5)).toBe(104);
    expect(calculate.subtract(67, 33)).toBe(34);
})

test("Calculate subtraction", () => {
    const calculate = new Calculator;
    expect(calculate.divide(9, 3)).toBe(3);
    expect(calculate.divide(99, 9)).toBe(11);
    expect(calculate.divide(5, 10)).toBe(0.5);
    expect(calculate.divide(-5, -5)).toBe(1);
    expect(calculate.divide(-80, 40)).toBe(-2);
})

test("Calculate multiplication", () => {
    const calculate = new Calculator;
    expect(calculate.multiply(9, 3)).toBe(27);
    expect(calculate.multiply(90, 0.3)).toBe(27);
    expect(calculate.multiply(8, -8)).toBe(-64);
    expect(calculate.multiply(-100, -10)).toBe(1000);
})

test("Ceasar Cipher plain text", () => {
    expect(caesarCipher("string", 3)).toBe("vwulqj");
})

test("Ceasar Cipher reindex out of bounds shift", () => {
    expect(caesarCipher("xyz", 4)).toBe("bcd"); 
})

test("Ceasar Cipher keep case preservation", () => {
    expect(caesarCipher('HeLLo', 6)).toBe("NkRRu");
})

test("Ceasar Cipher keep punctuation", () => {
    expect(caesarCipher('Welcome, Come on in!', 2)).toBe("Ygneqog, Eqog qp kp!");
})

test("Ceasar Cipher over shift", () => {
    expect(caesarCipher('Welcome, Come on in!', 108)).toBe("Aipgsqi, Gsqi sr mr!");
})

test("analyze array", () => {
    const arrayAnalyzed = analyzeArray([11, 3, 5, -1, 83, 25])
    expect(arrayAnalyzed).toEqual({average: 21, min: -1, max: 83, length: 6});
})

test("analyze array 2", () => {
    const arrayAnalyzed = analyzeArray([1987, 13])
    expect(arrayAnalyzed).toEqual({average: 1000, min: 13, max: 1987, length: 2});
})

test("analyze array one num", () => {
    const arrayAnalyzed = analyzeArray([1])
    expect(arrayAnalyzed).toEqual({average: 1, min: 1, max: 1, length: 1});
})
