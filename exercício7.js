console.log(0 || "Hello");
console.log("" && "World");
console.log(null ?? "Default Value");
console.log(undefined ?? 42);

// || → retorna o primeiro valor verdadeiro (truthy)

// && → retorna o primeiro valor falso (falsy)

// ?? → retorna o valor da direita só se o da esquerda for null ou undefined