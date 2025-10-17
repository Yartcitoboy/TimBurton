// EDITABLE: Aquí puedes modificar todas las preguntas, respuestas e imágenes del quiz

export const quizData = {
  facil: {
    questions: [
      {
        question: '¿En qué año se estrenó "El Extraño Mundo de Jack"?',
        answers: ["1990", "1993", "1995", "1988"],
        correctAnswer: 1,
        image: "/JACK.webp",
      },
      {
        question: '¿Cómo se llama el personaje principal de "Eduardo Manostijeras"?',
        answers: ["Edward", "Edgar", "Edmund", "Edwin"],
        correctAnswer: 0,
        image: "/MANODETIJERA.jpg",
      },
      {
        question: "¿Qué actor protagoniza muchas películas de Tim Burton?",
        answers: ["Brad Pitt", "Johnny Depp", "Tom Cruise", "Leonardo DiCaprio"],
        correctAnswer: 1,
        image: "/ACTOR.jpg",
      },
      {
        question: '¿De qué color es el pelo de Sally en "El Extraño Mundo de Jack"?',
        answers: ["Negro", "Rojo", "Azul", "Verde"],
        correctAnswer: 1,
        image: "/SALI.webp",
      },
      {
        question: '¿Cómo se llama el pueblo en "El Extraño Mundo de Jack"?',
        answers: ["Halloween Town", "Spooky Town", "Dark Town", "Ghost Town"],
        correctAnswer: 0,
        image: "/PUEBLO.webp",
      },
    ],
    completionMessage: "¡Muy bien, mi princesa! Conoces lo básico del mundo de Burton. ¡Eres fascinante! ♥",
  },
  medio: {
    questions: [
      {
        question: '¿Quién compuso la música de "El Extraño Mundo de Jack"?',
        answers: ["Hans Zimmer", "Danny Elfman", "John Williams", "Howard Shore"],
        correctAnswer: 1,
        image: "/COMPO.jpg",
      },
      {
        question: "¿En qué película aparece el personaje de la Reina Roja?",
        answers: [
          "Alicia en el País de las Maravillas",
          "Charlie y la Fábrica de Chocolate",
          "Sweeney Todd",
          "Big Fish",
        ],
        correctAnswer: 0,
        image: "/REINAROJA.jpg",
      },
      {
        question: '¿Cómo se llama la novia en "El Cadáver de la Novia"?',
        answers: ["Victoria", "Emily", "Elizabeth", "Charlotte"],
        correctAnswer: 1,
        image: "/NOVIA.jpg",
      },
      {
        question: '¿Qué técnica de animación usó Burton para "El Extraño Mundo de Jack"?',
        answers: ["CGI", "Stop Motion", "Rotoscopia", "2D tradicional"],
        correctAnswer: 1,
        image: "/RODAJE.jpg",
      },
      {
        question: '¿En qué año se estrenó "Beetlejuice"?',
        answers: ["1985", "1988", "1990", "1992"],
        correctAnswer: 1,
        image: "/BEETLE.webp",
      },
    ],
    completionMessage: "¡Excelente, mi niña! Tu conocimiento de Burton es impresionante. ¡Te quiero! ♥",
  },
  dificil: {
    questions: [
      {
        question: "¿Cuál fue el primer largometraje dirigido por Tim Burton?",
        answers: ["Beetlejuice", "Pee-wee's Big Adventure", "Batman", "Eduardo Manostijeras"],
        correctAnswer: 1,
        image: "/TIM.jpg",
      },
      {
        question: "¿Qué cortometraje de Burton fue expandido a largometraje en 2012?",
        answers: ["Vincent", "Frankenweenie", "Stalk of the Celery Monster", "Hansel and Gretel"],
        correctAnswer: 1,
        image: "/CORTOMETRAJE.jpg",
      },
      {
        question: "¿Quién fue la inspiración para el personaje de Sally?",
        answers: ["Su madre", "Su esposa", "Una muñeca antigua", "Un personaje de libro"],
        correctAnswer: 2,
        image: "/INSPIRACION.jpg",
      },
      {
        question: '¿En qué película de Burton aparece el poema "Vincent"?',
        answers: ["Es un cortometraje independiente", "Eduardo Manostijeras", "Beetlejuice", "Batman"],
        correctAnswer: 0,
        image: "/VINCET.jpg",
      },
      {
        question: '¿Qué actriz interpreta a la Reina de Corazones en "Alicia"?',
        answers: ["Helena Bonham Carter", "Anne Hathaway", "Mia Wasikowska", "Crispin Glover"],
        correctAnswer: 0,
        image: "/ACTRIZ.jpg",
      },
    ],
    completionMessage: "¡Wow, mi princesa! Eres toda una experta en Burton. ¡Me dejas sin palabras! ♥♥♥",
  },
  fanatico: {
    questions: [
      {
        question: "¿Qué edad tenía Burton cuando hizo su primer cortometraje?",
        answers: ["16", "18", "13", "22"],
        correctAnswer: 2,
        image: "/EDADjpg.jpg",
      },
      {
        question: '¿Cuántos cuadros por segundo se filmaron para "El Cadáver de la Novia"?',
        answers: ["120.344", "109.440", "111.233", "98.000"],
        correctAnswer: 1,
        image: "/CUADROPORSEG.webp",
      },
      {
        question: "¿Qué película de Burton fue nominada al Oscar a Mejor Película Animada 2005?",
        answers: ["El Extraño Mundo de Jack", "El Cadáver de la Novia", "Frankenweenie", "Todas las anteriores"],
        correctAnswer: 1,
        image: "/OSCAR.jpeg",
      },
      {
        question: "¿En qué estudio de animación trabajó Burton antes de ser director?",
        answers: ["Pixar", "DreamWorks", "Disney", "Warner Bros"],
        correctAnswer: 2,
        image: "/ESTUDIO.jpg",
      },
      {
        question: '¿Cuánto tiempo tomó filmar "El Extraño Mundo de Jack"?',
        answers: ["1 año", "2 años", "3 años", "4 años"],
        correctAnswer: 2,
        image: "/MANOJACK.jpg",
      },
    ],
    completionMessage: "¡INCREÍBLE, Mi niña! Eres la fanática definitiva de Burton. ¡Eres increible! ♥♥♥♥♥",
  },
}
