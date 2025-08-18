import { capitalize } from "./index.js";

test("Capitalize first letter of word", () =>{
    expect(capitalize("cucumber")).toBe("Cucumber"); 
    expect(capitalize("burBerry")).toBe("BurBerry");
    expect(capitalize("Mango")).toBe("Mango");
});

test("Capitalize first letter of sentence", () =>{
    expect(capitalize("jason Bourne")).toBe("Jason Bourne");
    expect(capitalize("Theodore Roosevelt")).toBe("Theodore Roosevelt");
});