// Perguntas e respostas do quiz
const questions = [
    // Perguntas de Português
    {
        question: "Qual é o plural de 'pão'?",
        options: {
            a: "Pães",
            b: "Pãos",
            c: "Pãoes",
            d: "Paes"
        },
        correctAnswer: "a"
    },
    {
        question: "Qual é a forma correta da frase?",
        options: {
            a: "O menino viu a amiga dele ontem.",
            b: "O menino viu a amiga dele onten.",
            c: "O menino viu a amiga deles onten.",
            d: "O menino viu a amiga deles ontem."
        },
        correctAnswer: "a"
    },
    {
        question: "Qual é a conjugação correta do verbo 'correr' na primeira pessoa do plural no presente?",
        options: {
            a: "Corremos",
            b: "Corre",
            c: "Corri",
            d: "Correndo"
        },
        correctAnswer: "a"
    },
    {
        question: "O que é um advérbio?",
        options: {
            a: "Palavra que descreve o nome de algo.",
            b: "Palavra que modifica o verbo, o adjetivo ou outro advérbio.",
            c: "Palavra que indica uma ação.",
            d: "Palavra que conecta frases."
        },
        correctAnswer: "b"
    },
    {
        question: "Qual destas palavras é um adjetivo?",
        options: {
            a: "Comer",
            b: "Bonito",
            c: "Sempre",
            d: "Falar"
        },
        correctAnswer: "b"
    },
    {
        question: "Escolha a frase correta:",
        options: {
            a: "Eu irei para a escola amanha.",
            b: "Eu irei para a escola amanhã.",
            c: "Eu irei para a escola amanhâ.",
            d: "Eu irei para escola amanhã."
        },
        correctAnswer: "b"
    },
    {
        question: "Qual é a forma verbal correta de 'fazer' no futuro do presente, na primeira pessoa do singular?",
        options: {
            a: "Fez",
            b: "Farei",
            c: "Faço",
            d: "Fazendo"
        },
        correctAnswer: "b"
    },
    {
        question: "O que é uma oração subordinada?",
        options: {
            a: "Oração que tem sentido completo.",
            b: "Oração que depende de outra para ter sentido completo.",
            c: "Oração que começa com um pronome.",
            d: "Oração que se conecta com a palavra 'e'."
        },
        correctAnswer: "b"
    },
    {
        question: "Qual destas palavras é um substantivo coletivo?",
        options: {
            a: "Cardume",
            b: "Correr",
            c: "Alegre",
            d: "Estudo"
        },
        correctAnswer: "a"
    },
    {
        question: "Escolha a alternativa que apresenta a palavra corretamente escrita:",
        options: {
            a: "Esferográfica",
            b: "Esferografica",
            c: "Esferografica",
            d: "Esferográfica"
        },
        correctAnswer: "a"
    },

    // Perguntas de Matemática
    {
        question: "Qual é o valor de 5 + 7?",
        options: {
            a: "10",
            b: "12",
            c: "14",
            d: "15"
        },
        correctAnswer: "b"
    },
    {
        question: "Quanto é 30 ÷ 5?",
        options: {
            a: "5",
            b: "6",
            c: "8",
            d: "7"
        },
        correctAnswer: "b"
    },
    {
        question: "Se uma pizza é cortada em 8 pedaços iguais e você come 3, quantos pedaços restam?",
        options: {
            a: "5",
            b: "4",
            c: "6",
            d: "7"
        },
        correctAnswer: "a"
    },
    {
        question: "Qual é o valor de 2 x 3 x 4?",
        options: {
            a: "20",
            b: "24",
            c: "18",
            d: "12"
        },
        correctAnswer: "b"
    },
    {
        question: "Qual é o resultado de 50 - 25 + 10?",
        options: {
            a: "35",
            b: "45",
            c: "40",
            d: "30"
        },
        correctAnswer: "a"
    },
    {
        question: "Se um triângulo tem os lados de 5 cm, 6 cm e 7 cm, qual é o perímetro desse triângulo?",
        options: {
            a: "18 cm",
            b: "15 cm",
            c: "12 cm",
            d: "14 cm"
        },
        correctAnswer: "a"
    },
    {
        question: "Qual é o próximo número da sequência: 2, 4, 6, 8, __?",
        options: {
            a: "10",
            b: "12",
            c: "9",
            d: "14"
        },
        correctAnswer: "a"
    },
    {
        question: "Qual é a área de um quadrado com lado de 4 cm?",
        options: {
            a: "16 cm²",
            b: "12 cm²",
            c: "8 cm²",
            d: "10 cm²"
        },
        correctAnswer: "a"
    },
    {
        question: "Quantos metros há em 3 quilômetros?",
        options: {
            a: "300",
            b: "3000",
            c: "30",
            d: "3"
        },
        correctAnswer: "b"
    },
    {
        question: "Se uma caixa contém 24 maçãs e
