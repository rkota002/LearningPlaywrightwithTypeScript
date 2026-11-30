export async function Welcome(name: string )
{
console.log("Welcome to Playwright Learning " + name)
}

export function add(a: number, b: number): number
{
    return a+b;
}

export function reverseString(str: string): string
{
    return String(str.split("").reverse().join(""));
}

export function reverseString2(str: string): void
{
    let reversed = '' ;

    for (let i=str.length -1; i>=0; i--)
    {
    reversed += str[i];
    }
    const palim= str.toLocaleLowerCase() === reversed.toLowerCase();
    console.log("The reversed string is: " + reversed);
    console.log("Is it a palindrome? " + palim);

}
