const lessons = [
  {
    "id": "verb-to-be",
    "title": "Verb To Be",
    "subtitle": "Ser o estar: am, is, are.",
    "color": "blue",
    "ppt": "materials/ppt/grammar/verb-to-be-negative-form.pptx",
    "intro": {
      "title": "Introduction and uses",
      "paragraphs": [
        "El verbo to be significa ser o estar. En presente tiene tres formas principales: am, is y are.",
        "Se usa para nombres, profesiones, nacionalidad, edad, emociones, ubicación y características."
      ],
      "uses": [
        "Names: I am Ricardo.",
        "Professions: She is a teacher.",
        "Age: I am 20 years old.",
        "Emotions: He is happy.",
        "Location: They are in class."
      ],
      "note": "Con el verbo to be no usamos do ni does para negar o preguntar. Correct: Are you a student? / Incorrect: Do you are a student?"
    },
    "sections": {
      "affirmative": {
        "label": "Affirmative",
        "formula": "Subject + am/is/are + complement",
        "explanation": "Usamos am con I, is con he/she/it y are con you/we/they.",
        "note": "I → am | He/She/It → is | You/We/They → are.",
        "examples": [
          [
            "I am a student.",
            "Yo soy estudiante."
          ],
          [
            "You are my friend.",
            "Tú eres mi amigo."
          ],
          [
            "He is a teacher.",
            "Él es profesor."
          ],
          [
            "She is very intelligent.",
            "Ella es muy inteligente."
          ],
          [
            "It is cold today.",
            "Está frío hoy."
          ],
          [
            "We are in class.",
            "Nosotros estamos en clase."
          ],
          [
            "They are from Bolivia.",
            "Ellos son de Bolivia."
          ],
          [
            "My brother is tired.",
            "Mi hermano está cansado."
          ],
          [
            "The lesson is easy.",
            "La lección es fácil."
          ],
          [
            "Ana and Luis are students.",
            "Ana y Luis son estudiantes."
          ]
        ]
      },
      "negative": {
        "label": "Negative",
        "formula": "Subject + am/is/are + not + complement",
        "explanation": "Para negar, agregamos not después de am, is o are.",
        "note": "No usamos don’t ni doesn’t con el verbo to be. Correct: She isn’t happy. Incorrect: She doesn’t is happy.",
        "examples": [
          [
            "I am not a teacher.",
            "Yo no soy profesor."
          ],
          [
            "You are not late.",
            "Tú no estás tarde."
          ],
          [
            "He is not my brother.",
            "Él no es mi hermano."
          ],
          [
            "She is not angry.",
            "Ella no está enojada."
          ],
          [
            "It is not hot today.",
            "No está caluroso hoy."
          ],
          [
            "We are not at home.",
            "Nosotros no estamos en casa."
          ],
          [
            "They are not doctors.",
            "Ellos no son doctores."
          ],
          [
            "My father is not tired.",
            "Mi padre no está cansado."
          ],
          [
            "The class is not difficult.",
            "La clase no es difícil."
          ],
          [
            "Ana and Luis are not here.",
            "Ana y Luis no están aquí."
          ]
        ]
      },
      "yesno": {
        "label": "Yes / No Questions",
        "formula": "Am/Is/Are + subject + complement?",
        "explanation": "Para preguntar, ponemos am, is o are antes del sujeto.",
        "note": "La respuesta corta también usa am, is o are.",
        "examples": [
          [
            "Are you a student?",
            "Yes, I am.",
            "No, I’m not.",
            "¿Eres estudiante?"
          ],
          [
            "Are you from Bolivia?",
            "Yes, I am.",
            "No, I’m not.",
            "¿Eres de Bolivia?"
          ],
          [
            "Is he a teacher?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿Él es profesor?"
          ],
          [
            "Is she happy?",
            "Yes, she is.",
            "No, she isn’t.",
            "¿Ella está feliz?"
          ],
          [
            "Is it cold today?",
            "Yes, it is.",
            "No, it isn’t.",
            "¿Está frío hoy?"
          ],
          [
            "Are we in class?",
            "Yes, we are.",
            "No, we aren’t.",
            "¿Estamos en clase?"
          ],
          [
            "Are they your friends?",
            "Yes, they are.",
            "No, they aren’t.",
            "¿Ellos son tus amigos?"
          ],
          [
            "Is your brother tired?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿Tu hermano está cansado?"
          ],
          [
            "Is the lesson easy?",
            "Yes, it is.",
            "No, it isn’t.",
            "¿La lección es fácil?"
          ],
          [
            "Are Ana and Luis here?",
            "Yes, they are.",
            "No, they aren’t.",
            "¿Ana y Luis están aquí?"
          ]
        ]
      },
      "wh": {
        "label": "WH Questions",
        "formula": "WH word + am/is/are + subject + complement?",
        "explanation": "Usamos what, where, who, how, how old, why, etc. antes de am/is/are.",
        "note": "How old are you? se traduce como ¿Cuántos años tienes?, pero en inglés usamos to be.",
        "examples": [
          [
            "What is your name?",
            "My name is Ricardo.",
            "¿Cuál es tu nombre? / Mi nombre es Ricardo."
          ],
          [
            "Where are you from?",
            "I am from Bolivia.",
            "¿De dónde eres? / Soy de Bolivia."
          ],
          [
            "How old are you?",
            "I am 20 years old.",
            "¿Cuántos años tienes? / Tengo 20 años."
          ],
          [
            "Who is he?",
            "He is my brother.",
            "¿Quién es él? / Él es mi hermano."
          ],
          [
            "Who is she?",
            "She is my teacher.",
            "¿Quién es ella? / Ella es mi profesora."
          ],
          [
            "Where is Ana?",
            "She is at home.",
            "¿Dónde está Ana? / Ella está en casa."
          ],
          [
            "What is your job?",
            "I am a teacher.",
            "¿Cuál es tu trabajo? / Soy profesor."
          ],
          [
            "How are you?",
            "I am fine.",
            "¿Cómo estás? / Estoy bien."
          ],
          [
            "Why are you happy?",
            "I am happy because I passed the exam.",
            "¿Por qué estás feliz? / Estoy feliz porque aprobé el examen."
          ],
          [
            "What time is the class?",
            "The class is at 8:30.",
            "¿A qué hora es la clase? / La clase es a las 8:30."
          ]
        ]
      }
    },
    "practice": [
      {
        "type": "Complete with am, is, or are",
        "items": [
          "I ___ a student.",
          "She ___ happy.",
          "They ___ in class.",
          "He ___ my friend.",
          "We ___ ready."
        ],
        "answers": [
          "I am a student.",
          "She is happy.",
          "They are in class.",
          "He is my friend.",
          "We are ready."
        ]
      },
      {
        "type": "Change to negative",
        "items": [
          "She is a teacher.",
          "They are students.",
          "I am tired."
        ],
        "answers": [
          "She isn’t a teacher.",
          "They aren’t students.",
          "I’m not tired."
        ]
      },
      {
        "type": "Change to question",
        "items": [
          "You are from Bolivia.",
          "She is happy.",
          "They are in class."
        ],
        "answers": [
          "Are you from Bolivia?",
          "Is she happy?",
          "Are they in class?"
        ]
      }
    ]
  },
  {
    "id": "present-simple",
    "title": "Present Simple",
    "subtitle": "Rutinas, hábitos, gustos y verdades generales.",
    "color": "red",
    "ppt": "materials/ppt/grammar/present-simple.pptx",
    "intro": {
      "title": "Introduction and uses",
      "paragraphs": [
        "El present simple se usa para hablar de acciones habituales, rutinas, verdades generales, gustos, horarios y situaciones permanentes."
      ],
      "uses": [
        "Routines: I wake up early.",
        "General truths: Water boils at 100°C.",
        "Likes: I like English.",
        "Schedules: The class starts at 8:30.",
        "Permanent situations: I live in Bolivia."
      ],
      "note": "En afirmativo con he, she, it agregamos S, ES o IES al verbo. En negativo y preguntas usamos do/does."
    },
    "sections": {
      "affirmative": {
        "label": "Affirmative",
        "formula": "Subject + verb + complement",
        "explanation": "Con I, you, we, they usamos el verbo base. Con he, she, it agregamos s, es o ies.",
        "note": "He/She/It: work → works, study → studies, go → goes, watch → watches. Si termina en vocal + y, solo agregamos s: play → plays, say → says.",
        "examples": [
          [
            "I study English every day.",
            "Yo estudio inglés todos los días."
          ],
          [
            "You work in the morning.",
            "Tú trabajas en la mañana."
          ],
          [
            "We live in Bolivia.",
            "Nosotros vivimos en Bolivia."
          ],
          [
            "They play soccer on Sundays.",
            "Ellos juegan fútbol los domingos."
          ],
          [
            "He watches TV at night.",
            "Él mira televisión en la noche."
          ],
          [
            "She studies medicine.",
            "Ella estudia medicina."
          ],
          [
            "It rains a lot in this city.",
            "Llueve mucho en esta ciudad."
          ],
          [
            "My brother goes to school.",
            "Mi hermano va a la escuela."
          ],
          [
            "The teacher explains the lesson.",
            "El profesor explica la lección."
          ],
          [
            "Maria likes English.",
            "A María le gusta el inglés."
          ]
        ]
      },
      "negative": {
        "label": "Negative",
        "formula": "Subject + don’t/doesn’t + verb base + complement",
        "explanation": "Usamos don’t con I/you/we/they y doesn’t con he/she/it.",
        "note": "Después de doesn’t, el verbo siempre vuelve a forma base. Correct: She doesn’t study. Incorrect: She doesn’t studies.",
        "examples": [
          [
            "I don’t work on Sundays.",
            "Yo no trabajo los domingos."
          ],
          [
            "You don’t study French.",
            "Tú no estudias francés."
          ],
          [
            "We don’t live in Santa Cruz.",
            "Nosotros no vivimos en Santa Cruz."
          ],
          [
            "They don’t play basketball.",
            "Ellos no juegan básquet."
          ],
          [
            "He doesn’t watch TV in the morning.",
            "Él no mira televisión en la mañana."
          ],
          [
            "She doesn’t study at night.",
            "Ella no estudia en la noche."
          ],
          [
            "It doesn’t rain every day.",
            "No llueve todos los días."
          ],
          [
            "My father doesn’t work here.",
            "Mi padre no trabaja aquí."
          ],
          [
            "The teacher doesn’t speak Portuguese.",
            "El profesor no habla portugués."
          ],
          [
            "Ana doesn’t like coffee.",
            "A Ana no le gusta el café."
          ]
        ]
      },
      "yesno": {
        "label": "Yes / No Questions",
        "formula": "Do/Does + subject + verb base + complement?",
        "explanation": "Usamos do con I/you/we/they y does con he/she/it.",
        "note": "Después de does, el verbo principal se queda en forma base. Correct: Does she study? Incorrect: Does she studies?",
        "examples": [
          [
            "Do you study English?",
            "Yes, I do.",
            "No, I don’t.",
            "¿Tú estudias inglés?"
          ],
          [
            "Do they live in Bolivia?",
            "Yes, they do.",
            "No, they don’t.",
            "¿Ellos viven en Bolivia?"
          ],
          [
            "Do we have class today?",
            "Yes, we do.",
            "No, we don’t.",
            "¿Tenemos clase hoy?"
          ],
          [
            "Do you work in the morning?",
            "Yes, I do.",
            "No, I don’t.",
            "¿Trabajas en la mañana?"
          ],
          [
            "Does he play soccer?",
            "Yes, he does.",
            "No, he doesn’t.",
            "¿Él juega fútbol?"
          ],
          [
            "Does she like coffee?",
            "Yes, she does.",
            "No, she doesn’t.",
            "¿A ella le gusta el café?"
          ],
          [
            "Does it rain in La Paz?",
            "Yes, it does.",
            "No, it doesn’t.",
            "¿Llueve en La Paz?"
          ],
          [
            "Does your brother study English?",
            "Yes, he does.",
            "No, he doesn’t.",
            "¿Tu hermano estudia inglés?"
          ],
          [
            "Does the teacher explain clearly?",
            "Yes, he does.",
            "No, he doesn’t.",
            "¿El profesor explica claramente?"
          ],
          [
            "Do your friends play video games?",
            "Yes, they do.",
            "No, they don’t.",
            "¿Tus amigos juegan videojuegos?"
          ]
        ]
      },
      "wh": {
        "label": "WH Questions",
        "formula": "WH word + do/does + subject + verb base + complement?",
        "explanation": "Usamos what, where, when, why, how, etc. antes de do/does.",
        "note": "Con does, el verbo también va en base: Where does she live? No: Where does she lives?",
        "examples": [
          [
            "Where do you live?",
            "I live in Bolivia.",
            "¿Dónde vives? / Vivo en Bolivia."
          ],
          [
            "What do you study?",
            "I study English.",
            "¿Qué estudias? / Estudio inglés."
          ],
          [
            "When do they play soccer?",
            "They play soccer on Sundays.",
            "¿Cuándo juegan fútbol? / Juegan los domingos."
          ],
          [
            "Why do you learn English?",
            "I learn English because I need it.",
            "¿Por qué aprendes inglés? / Aprendo inglés porque lo necesito."
          ],
          [
            "What time do we start class?",
            "We start class at 8:30.",
            "¿A qué hora empezamos clase? / Empezamos a las 8:30."
          ],
          [
            "Where does he work?",
            "He works in La Paz.",
            "¿Dónde trabaja él? / Él trabaja en La Paz."
          ],
          [
            "What does she do?",
            "She is a teacher.",
            "¿A qué se dedica ella? / Ella es profesora."
          ],
          [
            "How does your brother go to school?",
            "He goes to school by bus.",
            "¿Cómo va tu hermano a la escuela? / Él va en bus."
          ],
          [
            "How often does Ana study English?",
            "She studies English every day.",
            "¿Con qué frecuencia Ana estudia inglés? / Ella estudia todos los días."
          ],
          [
            "Why does it happen?",
            "It happens because the system has an error.",
            "¿Por qué ocurre eso? / Ocurre porque el sistema tiene un error."
          ]
        ]
      }
    },
    "practice": [
      {
        "type": "Change to negative",
        "items": [
          "She studies English.",
          "They play soccer.",
          "He works at night."
        ],
        "answers": [
          "She doesn’t study English.",
          "They don’t play soccer.",
          "He doesn’t work at night."
        ]
      },
      {
        "type": "Change to Yes / No Question",
        "items": [
          "You live in Bolivia.",
          "She likes coffee.",
          "He studies medicine."
        ],
        "answers": [
          "Do you live in Bolivia?",
          "Does she like coffee?",
          "Does he study medicine?"
        ]
      },
      {
        "type": "Choose the correct answer",
        "items": [
          "She ___ English every day. a) study b) studies c) studying",
          "He doesn’t ___ soccer. a) plays b) play c) playing",
          "___ she work here? a) Do b) Does c) Is"
        ],
        "answers": [
          "b) studies",
          "b) play",
          "b) Does"
        ]
      }
    ]
  },
  {
    "id": "present-continuous",
    "title": "Present Continuous",
    "subtitle": "Acciones que pasan ahora o temporalmente.",
    "color": "blue",
    "ppt": "materials/ppt/grammar/present-continuous.pptx",
    "intro": {
      "title": "Introduction and uses",
      "paragraphs": [
        "El present continuous se usa para acciones que están ocurriendo ahora, situaciones temporales o acciones alrededor del presente."
      ],
      "uses": [
        "Now: I am studying now.",
        "Temporary situations: I am living in La Paz this month.",
        "Around the present: I am learning English.",
        "Future arrangements: I am meeting my friends tomorrow."
      ],
      "note": "Siempre necesitamos am/is/are + verb-ing. No usamos do/does en present continuous."
    },
    "sections": {
      "affirmative": {
        "label": "Affirmative",
        "formula": "Subject + am/is/are + verb-ing + complement",
        "explanation": "Usamos am/is/are como auxiliar y el verbo principal con -ing.",
        "note": "Correct: She is studying. Incorrect: She is studies. En present continuous no agregamos S al verbo principal.",
        "examples": [
          [
            "I am studying English now.",
            "Estoy estudiando inglés ahora."
          ],
          [
            "You are listening to the teacher.",
            "Tú estás escuchando al profesor."
          ],
          [
            "We are learning grammar.",
            "Nosotros estamos aprendiendo gramática."
          ],
          [
            "They are playing soccer.",
            "Ellos están jugando fútbol."
          ],
          [
            "He is watching TV.",
            "Él está mirando televisión."
          ],
          [
            "She is reading a book.",
            "Ella está leyendo un libro."
          ],
          [
            "It is raining right now.",
            "Está lloviendo ahora mismo."
          ],
          [
            "My brother is doing homework.",
            "Mi hermano está haciendo tarea."
          ],
          [
            "The teacher is explaining the lesson.",
            "El profesor está explicando la lección."
          ],
          [
            "Ana is speaking English.",
            "Ana está hablando inglés."
          ]
        ]
      },
      "negative": {
        "label": "Negative",
        "formula": "Subject + am/is/are + not + verb-ing + complement",
        "explanation": "Para negar, agregamos not después de am/is/are.",
        "note": "Correct: They aren’t playing. Incorrect: They don’t playing.",
        "examples": [
          [
            "I am not working today.",
            "No estoy trabajando hoy."
          ],
          [
            "You are not listening to me.",
            "Tú no me estás escuchando."
          ],
          [
            "We are not studying math now.",
            "Nosotros no estamos estudiando matemáticas ahora."
          ],
          [
            "They are not playing basketball.",
            "Ellos no están jugando básquet."
          ],
          [
            "He is not watching TV.",
            "Él no está mirando televisión."
          ],
          [
            "She is not reading a book.",
            "Ella no está leyendo un libro."
          ],
          [
            "It is not raining now.",
            "No está lloviendo ahora."
          ],
          [
            "My father is not working at home.",
            "Mi padre no está trabajando en casa."
          ],
          [
            "The teacher is not explaining grammar.",
            "El profesor no está explicando gramática."
          ],
          [
            "Ana is not speaking Spanish.",
            "Ana no está hablando español."
          ]
        ]
      },
      "yesno": {
        "label": "Yes / No Questions",
        "formula": "Am/Is/Are + subject + verb-ing + complement?",
        "explanation": "Para preguntar, colocamos am/is/are antes del sujeto.",
        "note": "No usamos do/does: Correct: Are you studying? Incorrect: Do you studying?",
        "examples": [
          [
            "Are you studying English now?",
            "Yes, I am.",
            "No, I’m not.",
            "¿Estás estudiando inglés ahora?"
          ],
          [
            "Are they playing soccer?",
            "Yes, they are.",
            "No, they aren’t.",
            "¿Ellos están jugando fútbol?"
          ],
          [
            "Are we learning grammar?",
            "Yes, we are.",
            "No, we aren’t.",
            "¿Estamos aprendiendo gramática?"
          ],
          [
            "Are you listening to the teacher?",
            "Yes, I am.",
            "No, I’m not.",
            "¿Estás escuchando al profesor?"
          ],
          [
            "Is he watching TV?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿Él está mirando televisión?"
          ],
          [
            "Is she reading a book?",
            "Yes, she is.",
            "No, she isn’t.",
            "¿Ella está leyendo un libro?"
          ],
          [
            "Is it raining right now?",
            "Yes, it is.",
            "No, it isn’t.",
            "¿Está lloviendo ahora mismo?"
          ],
          [
            "Is your brother doing homework?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿Tu hermano está haciendo tarea?"
          ],
          [
            "Is the teacher explaining the lesson?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿El profesor está explicando la lección?"
          ],
          [
            "Are your friends playing video games?",
            "Yes, they are.",
            "No, they aren’t.",
            "¿Tus amigos están jugando videojuegos?"
          ]
        ]
      },
      "wh": {
        "label": "WH Questions",
        "formula": "WH word + am/is/are + subject + verb-ing + complement?",
        "explanation": "Usamos una WH word antes de am/is/are.",
        "note": "What are you doing? es una pregunta muy común para acciones que pasan ahora.",
        "examples": [
          [
            "What are you doing?",
            "I am studying English.",
            "¿Qué estás haciendo? / Estoy estudiando inglés."
          ],
          [
            "Where are you going?",
            "I am going to class.",
            "¿A dónde estás yendo? / Estoy yendo a clase."
          ],
          [
            "What are they playing?",
            "They are playing soccer.",
            "¿Qué están jugando ellos? / Están jugando fútbol."
          ],
          [
            "Why are you learning English?",
            "I am learning English because I need it.",
            "¿Por qué estás aprendiendo inglés? / Estoy aprendiendo inglés porque lo necesito."
          ],
          [
            "What time are we starting class?",
            "We are starting class at 8:30.",
            "¿A qué hora estamos empezando clase? / Estamos empezando a las 8:30."
          ],
          [
            "Where is he working?",
            "He is working in La Paz.",
            "¿Dónde está trabajando él? / Él está trabajando en La Paz."
          ],
          [
            "What is she reading?",
            "She is reading a book.",
            "¿Qué está leyendo ella? / Ella está leyendo un libro."
          ],
          [
            "How is your brother going to school?",
            "He is going to school by bus.",
            "¿Cómo está yendo tu hermano a la escuela? / Él está yendo en bus."
          ],
          [
            "Why is Ana crying?",
            "She is crying because she is sad.",
            "¿Por qué está llorando Ana? / Está llorando porque está triste."
          ],
          [
            "What are the students writing?",
            "They are writing sentences.",
            "¿Qué están escribiendo los estudiantes? / Están escribiendo oraciones."
          ]
        ]
      }
    },
    "practice": [
      {
        "type": "Change to negative",
        "items": [
          "She is studying English.",
          "They are playing soccer.",
          "He is working at night."
        ],
        "answers": [
          "She isn’t studying English.",
          "They aren’t playing soccer.",
          "He isn’t working at night."
        ]
      },
      {
        "type": "Change to Yes / No Question",
        "items": [
          "You are learning English.",
          "She is reading a book.",
          "They are watching TV."
        ],
        "answers": [
          "Are you learning English?",
          "Is she reading a book?",
          "Are they watching TV?"
        ]
      },
      {
        "type": "Complete with am, is, are",
        "items": [
          "I ___ studying now.",
          "She ___ working today.",
          "They ___ playing soccer."
        ],
        "answers": [
          "I am studying now.",
          "She is working today.",
          "They are playing soccer."
        ]
      }
    ]
  },
  {
    "id": "future-will",
    "title": "Future with Will",
    "subtitle": "Predicciones, promesas, ofrecimientos y decisiones rápidas.",
    "color": "darkred",
    "ppt": "materials/ppt/grammar/future-with-will.pptx",
    "intro": {
      "title": "Introduction and uses",
      "paragraphs": [
        "Will se usa para hablar del futuro. Es muy útil para decisiones rápidas, predicciones, promesas y ofrecimientos."
      ],
      "uses": [
        "Quick decisions: I will rest.",
        "Predictions: It will rain tomorrow.",
        "Promises: I will help you.",
        "Offers: I will carry your bag.",
        "Warnings: You will fail if you don’t study."
      ],
      "note": "Will se usa igual con todos los sujetos. Después de will, el verbo siempre va en forma base."
    },
    "sections": {
      "affirmative": {
        "label": "Affirmative",
        "formula": "Subject + will + verb base + complement",
        "explanation": "Usamos will después del sujeto. El verbo principal va en forma base.",
        "note": "Correct: She will study. Incorrect: She will studies.",
        "examples": [
          [
            "I will study English tomorrow.",
            "Yo estudiaré inglés mañana."
          ],
          [
            "You will learn fast.",
            "Tú aprenderás rápido."
          ],
          [
            "We will have class tonight.",
            "Nosotros tendremos clase esta noche."
          ],
          [
            "They will play soccer on Sunday.",
            "Ellos jugarán fútbol el domingo."
          ],
          [
            "He will work tomorrow.",
            "Él trabajará mañana."
          ],
          [
            "She will travel next week.",
            "Ella viajará la próxima semana."
          ],
          [
            "It will rain tonight.",
            "Lloverá esta noche."
          ],
          [
            "My brother will do his homework.",
            "Mi hermano hará su tarea."
          ],
          [
            "The teacher will explain the lesson.",
            "El profesor explicará la lección."
          ],
          [
            "Ana will speak English in class.",
            "Ana hablará inglés en clase."
          ]
        ]
      },
      "negative": {
        "label": "Negative",
        "formula": "Subject + will not / won’t + verb base + complement",
        "explanation": "La forma corta de will not es won’t.",
        "note": "Después de won’t, el verbo también va en forma base. Correct: He won’t play. Incorrect: He won’t plays.",
        "examples": [
          [
            "I won’t work tomorrow.",
            "Yo no trabajaré mañana."
          ],
          [
            "You won’t fail the exam.",
            "Tú no reprobarás el examen."
          ],
          [
            "We won’t have class on Sunday.",
            "Nosotros no tendremos clase el domingo."
          ],
          [
            "They won’t play basketball.",
            "Ellos no jugarán básquet."
          ],
          [
            "He won’t watch TV tonight.",
            "Él no mirará televisión esta noche."
          ],
          [
            "She won’t study French.",
            "Ella no estudiará francés."
          ],
          [
            "It won’t rain tomorrow.",
            "No lloverá mañana."
          ],
          [
            "My father won’t work at home.",
            "Mi padre no trabajará en casa."
          ],
          [
            "The teacher won’t give homework today.",
            "El profesor no dará tarea hoy."
          ],
          [
            "Ana won’t speak Spanish in class.",
            "Ana no hablará español en clase."
          ]
        ]
      },
      "yesno": {
        "label": "Yes / No Questions",
        "formula": "Will + subject + verb base + complement?",
        "explanation": "Para preguntar, ponemos will antes del sujeto.",
        "note": "No usamos do/does con will. Correct: Will you study? Incorrect: Do you will study?",
        "examples": [
          [
            "Will you study English tomorrow?",
            "Yes, I will.",
            "No, I won’t.",
            "¿Estudiarás inglés mañana?"
          ],
          [
            "Will they play soccer on Sunday?",
            "Yes, they will.",
            "No, they won’t.",
            "¿Ellos jugarán fútbol el domingo?"
          ],
          [
            "Will we have class tonight?",
            "Yes, we will.",
            "No, we won’t.",
            "¿Tendremos clase esta noche?"
          ],
          [
            "Will you work tomorrow?",
            "Yes, I will.",
            "No, I won’t.",
            "¿Trabajarás mañana?"
          ],
          [
            "Will he watch TV tonight?",
            "Yes, he will.",
            "No, he won’t.",
            "¿Él mirará televisión esta noche?"
          ],
          [
            "Will she travel next week?",
            "Yes, she will.",
            "No, she won’t.",
            "¿Ella viajará la próxima semana?"
          ],
          [
            "Will it rain tomorrow?",
            "Yes, it will.",
            "No, it won’t.",
            "¿Lloverá mañana?"
          ],
          [
            "Will your brother do his homework?",
            "Yes, he will.",
            "No, he won’t.",
            "¿Tu hermano hará su tarea?"
          ],
          [
            "Will the teacher explain the lesson?",
            "Yes, he will.",
            "No, he won’t.",
            "¿El profesor explicará la lección?"
          ],
          [
            "Will your friends come to class?",
            "Yes, they will.",
            "No, they won’t.",
            "¿Tus amigos vendrán a clase?"
          ]
        ]
      },
      "wh": {
        "label": "WH Questions",
        "formula": "WH word + will + subject + verb base + complement?",
        "explanation": "Ponemos la WH word antes de will.",
        "note": "El verbo sigue en base después de will: What will she study? No: What will she studies?",
        "examples": [
          [
            "What will you do tomorrow?",
            "I will study English.",
            "¿Qué harás mañana? / Estudiaré inglés."
          ],
          [
            "Where will you go next week?",
            "I will go to La Paz.",
            "¿Dónde irás la próxima semana? / Iré a La Paz."
          ],
          [
            "When will they play soccer?",
            "They will play soccer on Sunday.",
            "¿Cuándo jugarán fútbol? / Jugarán el domingo."
          ],
          [
            "Why will you learn English?",
            "I will learn English because I need it.",
            "¿Por qué aprenderás inglés? / Aprenderé inglés porque lo necesito."
          ],
          [
            "What time will we start class?",
            "We will start class at 8:30.",
            "¿A qué hora empezaremos clase? / Empezaremos a las 8:30."
          ],
          [
            "Where will he work?",
            "He will work in La Paz.",
            "¿Dónde trabajará él? / Él trabajará en La Paz."
          ],
          [
            "What will she study?",
            "She will study medicine.",
            "¿Qué estudiará ella? / Ella estudiará medicina."
          ],
          [
            "How will your brother go to school?",
            "He will go to school by bus.",
            "¿Cómo irá tu hermano a la escuela? / Él irá en bus."
          ],
          [
            "Why will Ana travel?",
            "She will travel because she has a meeting.",
            "¿Por qué viajará Ana? / Viajará porque tiene una reunión."
          ],
          [
            "What will the students write?",
            "They will write sentences.",
            "¿Qué escribirán los estudiantes? / Escribirán oraciones."
          ]
        ]
      }
    },
    "practice": [
      {
        "type": "Change to negative",
        "items": [
          "She will study English.",
          "They will play soccer.",
          "He will work tomorrow."
        ],
        "answers": [
          "She won’t study English.",
          "They won’t play soccer.",
          "He won’t work tomorrow."
        ]
      },
      {
        "type": "Change to Yes / No Question",
        "items": [
          "You will learn English.",
          "She will read a book.",
          "They will watch TV."
        ],
        "answers": [
          "Will you learn English?",
          "Will she read a book?",
          "Will they watch TV?"
        ]
      },
      {
        "type": "Choose the correct answer",
        "items": [
          "She will ___ English. a) studies b) study c) studying",
          "He ___ work tomorrow. a) won’t b) doesn’t will c) don’t will",
          "___ you help me? a) Do b) Are c) Will"
        ],
        "answers": [
          "b) study",
          "a) won’t",
          "c) Will"
        ]
      }
    ]
  },
  {
    "id": "future-going-to",
    "title": "Future with Going To",
    "subtitle": "Planes, intenciones y predicciones con evidencia.",
    "color": "blue",
    "ppt": "materials/ppt/grammar/future-with-going-to.pptx",
    "intro": {
      "title": "Introduction and uses",
      "paragraphs": [
        "Going to se usa para hablar del futuro, especialmente planes, intenciones o predicciones con evidencia."
      ],
      "uses": [
        "Plans: I am going to study tonight.",
        "Intentions: She is going to learn English.",
        "Evidence: Look at the clouds. It is going to rain."
      ],
      "note": "Going to necesita am, is o are antes de going to. Después de going to, el verbo va en forma base."
    },
    "sections": {
      "affirmative": {
        "label": "Affirmative",
        "formula": "Subject + am/is/are + going to + verb base + complement",
        "explanation": "Usamos am/is/are según el sujeto, luego going to y el verbo base.",
        "note": "Correct: She is going to study. Incorrect: She is going to studies.",
        "examples": [
          [
            "I am going to study English tonight.",
            "Yo voy a estudiar inglés esta noche."
          ],
          [
            "You are going to learn fast.",
            "Tú vas a aprender rápido."
          ],
          [
            "We are going to have class tomorrow.",
            "Nosotros vamos a tener clase mañana."
          ],
          [
            "They are going to play soccer on Sunday.",
            "Ellos van a jugar fútbol el domingo."
          ],
          [
            "He is going to work tomorrow.",
            "Él va a trabajar mañana."
          ],
          [
            "She is going to travel next week.",
            "Ella va a viajar la próxima semana."
          ],
          [
            "It is going to rain tonight.",
            "Va a llover esta noche."
          ],
          [
            "My brother is going to do his homework.",
            "Mi hermano va a hacer su tarea."
          ],
          [
            "The teacher is going to explain the lesson.",
            "El profesor va a explicar la lección."
          ],
          [
            "Ana is going to speak English in class.",
            "Ana va a hablar inglés en clase."
          ]
        ]
      },
      "negative": {
        "label": "Negative",
        "formula": "Subject + am/is/are + not + going to + verb base + complement",
        "explanation": "Para negar, agregamos not después de am/is/are.",
        "note": "Correct: They aren’t going to come. Incorrect: They don’t going to come.",
        "examples": [
          [
            "I am not going to work tomorrow.",
            "Yo no voy a trabajar mañana."
          ],
          [
            "You are not going to fail the exam.",
            "Tú no vas a reprobar el examen."
          ],
          [
            "We are not going to have class on Sunday.",
            "Nosotros no vamos a tener clase el domingo."
          ],
          [
            "They are not going to play basketball.",
            "Ellos no van a jugar básquet."
          ],
          [
            "He is not going to watch TV tonight.",
            "Él no va a mirar televisión esta noche."
          ],
          [
            "She is not going to study French.",
            "Ella no va a estudiar francés."
          ],
          [
            "It is not going to rain tomorrow.",
            "No va a llover mañana."
          ],
          [
            "My father is not going to work at home.",
            "Mi padre no va a trabajar en casa."
          ],
          [
            "The teacher is not going to give homework today.",
            "El profesor no va a dar tarea hoy."
          ],
          [
            "Ana is not going to speak Spanish in class.",
            "Ana no va a hablar español en clase."
          ]
        ]
      },
      "yesno": {
        "label": "Yes / No Questions",
        "formula": "Am/Is/Are + subject + going to + verb base + complement?",
        "explanation": "Para preguntar, ponemos am/is/are antes del sujeto.",
        "note": "No usamos do/does. Correct: Are you going to study? Incorrect: Do you going to study?",
        "examples": [
          [
            "Are you going to study English tonight?",
            "Yes, I am.",
            "No, I’m not.",
            "¿Vas a estudiar inglés esta noche?"
          ],
          [
            "Are they going to play soccer on Sunday?",
            "Yes, they are.",
            "No, they aren’t.",
            "¿Ellos van a jugar fútbol el domingo?"
          ],
          [
            "Are we going to have class tomorrow?",
            "Yes, we are.",
            "No, we aren’t.",
            "¿Vamos a tener clase mañana?"
          ],
          [
            "Are you going to work tomorrow?",
            "Yes, I am.",
            "No, I’m not.",
            "¿Vas a trabajar mañana?"
          ],
          [
            "Is he going to watch TV tonight?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿Él va a mirar televisión esta noche?"
          ],
          [
            "Is she going to travel next week?",
            "Yes, she is.",
            "No, she isn’t.",
            "¿Ella va a viajar la próxima semana?"
          ],
          [
            "Is it going to rain tomorrow?",
            "Yes, it is.",
            "No, it isn’t.",
            "¿Va a llover mañana?"
          ],
          [
            "Is your brother going to do his homework?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿Tu hermano va a hacer su tarea?"
          ],
          [
            "Is the teacher going to explain the lesson?",
            "Yes, he is.",
            "No, he isn’t.",
            "¿El profesor va a explicar la lección?"
          ],
          [
            "Are your friends going to come to class?",
            "Yes, they are.",
            "No, they aren’t.",
            "¿Tus amigos van a venir a clase?"
          ]
        ]
      },
      "wh": {
        "label": "WH Questions",
        "formula": "WH word + am/is/are + subject + going to + verb base + complement?",
        "explanation": "La WH word va antes de am/is/are.",
        "note": "Después de going to, usamos verbo base: What is she going to study? No: What is she going to studies?",
        "examples": [
          [
            "What are you going to do tomorrow?",
            "I am going to study English.",
            "¿Qué vas a hacer mañana? / Voy a estudiar inglés."
          ],
          [
            "Where are you going to go next week?",
            "I am going to go to La Paz.",
            "¿A dónde vas a ir la próxima semana? / Voy a ir a La Paz."
          ],
          [
            "When are they going to play soccer?",
            "They are going to play soccer on Sunday.",
            "¿Cuándo van a jugar fútbol? / Van a jugar el domingo."
          ],
          [
            "Why are you going to learn English?",
            "I am going to learn English because I need it.",
            "¿Por qué vas a aprender inglés? / Voy a aprender inglés porque lo necesito."
          ],
          [
            "What time are we going to start class?",
            "We are going to start class at 8:30.",
            "¿A qué hora vamos a empezar clase? / Vamos a empezar a las 8:30."
          ],
          [
            "Where is he going to work?",
            "He is going to work in La Paz.",
            "¿Dónde va a trabajar él? / Él va a trabajar en La Paz."
          ],
          [
            "What is she going to study?",
            "She is going to study medicine.",
            "¿Qué va a estudiar ella? / Ella va a estudiar medicina."
          ],
          [
            "How is your brother going to go to school?",
            "He is going to go to school by bus.",
            "¿Cómo va a ir tu hermano a la escuela? / Él va a ir en bus."
          ],
          [
            "Why is Ana going to travel?",
            "She is going to travel because she has a meeting.",
            "¿Por qué Ana va a viajar? / Va a viajar porque tiene una reunión."
          ],
          [
            "What are the students going to write?",
            "They are going to write sentences.",
            "¿Qué van a escribir los estudiantes? / Van a escribir oraciones."
          ]
        ]
      }
    },
    "practice": [
      {
        "type": "Change to negative",
        "items": [
          "She is going to study English.",
          "They are going to play soccer.",
          "He is going to work tomorrow."
        ],
        "answers": [
          "She isn’t going to study English.",
          "They aren’t going to play soccer.",
          "He isn’t going to work tomorrow."
        ]
      },
      {
        "type": "Change to Yes / No Question",
        "items": [
          "You are going to learn English.",
          "She is going to read a book.",
          "They are going to watch TV."
        ],
        "answers": [
          "Are you going to learn English?",
          "Is she going to read a book?",
          "Are they going to watch TV?"
        ]
      },
      {
        "type": "Choose the correct answer",
        "items": [
          "She ___ going to study. a) is b) are c) do",
          "They are going to ___. a) playing b) play c) plays",
          "I ___ going to travel. a) is b) am c) are"
        ],
        "answers": [
          "a) is",
          "b) play",
          "b) am"
        ]
      }
    ]
  }
];

const vocabulary = [
  [
    "Alphabet",
    "materials/ppt/vocabulary/alphabet.pptx",
    "Letters and spelling practice."
  ],
  [
    "Days and Months",
    "materials/ppt/vocabulary/days-months.pptx",
    "Days of the week and months of the year."
  ],
  [
    "Numbers",
    "materials/ppt/vocabulary/numbers.pptx",
    "Basic numbers in English."
  ],
  [
    "Colors",
    "materials/ppt/vocabulary/colors.pptx",
    "Colors with examples."
  ],
  [
    "Animals",
    "materials/ppt/vocabulary/animals.pptx",
    "Common animals in English."
  ],
  [
    "Clothes",
    "materials/ppt/vocabulary/clothes.pptx",
    "Clothing vocabulary."
  ],
  [
    "Family",
    "materials/ppt/vocabulary/family.pptx",
    "Family members."
  ],
  [
    "Professions",
    "materials/ppt/vocabulary/professions.pptx",
    "Jobs and occupations."
  ],
  [
    "Places",
    "materials/ppt/vocabulary/places.pptx",
    "Places in the city and daily life."
  ],
  [
    "Classroom Objects",
    "materials/ppt/vocabulary/classroom-objects.pptx",
    "Objects used in class."
  ],
  [
    "Emotions",
    "materials/ppt/vocabulary/emotions.pptx",
    "Feelings and emotions."
  ],
  [
    "Nationalities",
    "materials/ppt/vocabulary/nationalities.pptx",
    "Countries and nationalities."
  ],
  [
    "Personal Information",
    "materials/ppt/vocabulary/personal-information.pptx",
    "Personal questions and basic information."
  ],
  [
    "The Hours",
    "materials/ppt/vocabulary/the-hours.pptx",
    "Time and hours in English."
  ],
  [
    "100 Verbs",
    "materials/ppt/vocabulary/100-verbs.pptx",
    "Most useful verbs for beginners."
  ],
  [
    "Verbs",
    "materials/ppt/vocabulary/verbs.pptx",
    "General verb vocabulary."
  ],
  [
    "Adjectives",
    "materials/ppt/vocabulary/adjectives.pptx",
    "Common adjectives."
  ]
];
const grammarExtra = [
  [
    "Articles",
    "materials/ppt/grammar/articles.pptx",
    "A, an and the."
  ],
  [
    "Demonstratives",
    "materials/ppt/grammar/demonstratives.pptx",
    "This, that, these and those."
  ],
  [
    "Possessives",
    "materials/ppt/grammar/possessives.pptx",
    "My, your, his, her, our and their."
  ],
  [
    "Prepositions",
    "materials/ppt/grammar/prepositions.pptx",
    "Basic prepositions of place and time."
  ],
  [
    "WH Questions",
    "materials/ppt/grammar/wh-questions.pptx",
    "What, where, when, why, who and how."
  ],
  [
    "Yes / No Questions",
    "materials/ppt/grammar/yes-no-questions.pptx",
    "Question structures and short answers."
  ],
  [
    "Useful Phrases",
    "materials/ppt/extra/useful-phrases.pptx",
    "Classroom and daily English phrases."
  ]
];


let currentLessonId = lessons[0].id;
let currentTab = "intro";

function speakEnglish(text) {
  if (!('speechSynthesis' in window)) {
    alert('Your browser does not support audio speech synthesis.');
    return;
  }
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 0.85;
  speech.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang && v.lang.startsWith("en"));
  if (preferredVoice) speech.voice = preferredVoice;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

function initAudio() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.audio-btn[data-speech]');
    if (!button) return;
    const text = button.dataset.speech;
    if (text) speakEnglish(text);
  });
}
function escapeHtml(str) {
  return String(str).replace(/[&<>"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]));
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderLessonCards() {
  const container = document.getElementById('lessonCards');
  container.innerHTML = lessons.map(lesson => `
    <button class="lesson-card ${lesson.color} ${lesson.id === currentLessonId ? 'active' : ''}" onclick="selectLesson('${lesson.id}')">
      <span>
        <h3>${escapeHtml(lesson.title)}</h3>
        <p>${escapeHtml(lesson.subtitle)}</p>
      </span>
      <small>Open lesson →</small>
    </button>
  `).join('');
}

function selectLesson(id) {
  currentLessonId = id;
  currentTab = 'intro';
  renderLessonCards();
  renderLessonViewer();
  document.getElementById('lessonViewer').scrollIntoView({behavior:'smooth', block:'start'});
}

function selectTab(tab) {
  currentTab = tab;
  renderLessonViewer();
}

function renderLessonViewer() {
  const lesson = lessons.find(l => l.id === currentLessonId) || lessons[0];
  const tabs = [
    ['intro','Introduction and uses'],
    ['affirmative','Affirmative'],
    ['negative','Negative'],
    ['yesno','Yes / No Questions'],
    ['wh','WH Questions'],
    ['practice','Practice'],
    ['download','Download PPT']
  ];
  document.getElementById('lessonViewer').innerHTML = `
    <div class="lesson-hero ${lesson.color === 'darkred' ? 'darkred' : ''}">
      <p class="eyebrow">Lesson</p>
      <h2>${escapeHtml(lesson.title)}</h2>
      <p>${escapeHtml(lesson.subtitle)}</p>
    </div>
    <div class="lesson-tabs">
      ${tabs.map(([id,label]) => `<button class="lesson-tab ${currentTab===id?'active':''}" onclick="selectTab('${id}')">${label}</button>`).join('')}
    </div>
    <div class="lesson-panel">${renderLessonPanel(lesson)}</div>
  `;
}

function renderLessonPanel(lesson) {
  if (currentTab === 'intro') return renderIntro(lesson);
  if (currentTab === 'practice') return renderPractice(lesson);
  if (currentTab === 'download') return renderDownload(lesson);
  return renderSection(lesson.sections[currentTab]);
}

function renderIntro(lesson) {
  return `
    <div class="panel-grid">
      <h3>${escapeHtml(lesson.intro.title)}</h3>
      ${lesson.intro.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
      <div class="formula-box">
        <strong>Uses:</strong>
        <ul>${lesson.intro.uses.map(u => `<li>${escapeHtml(u)} <button class="audio-btn" data-speech="${escapeAttr(u.split(': ').pop())}">🔊 Listen</button></li>`).join('')}</ul>
      </div>
      <div class="note-box"><strong>Important note:</strong> ${escapeHtml(lesson.intro.note)}</div>
    </div>
  `;
}

function renderSection(section) {
  if (!section) return '';
  let examplesHtml = '';
  if (section.label === 'Yes / No Questions') {
    examplesHtml = section.examples.map((ex, i) => renderYesNoExample(ex, i)).join('');
  } else if (section.label === 'WH Questions') {
    examplesHtml = section.examples.map((ex, i) => renderWhExample(ex, i)).join('');
  } else {
    examplesHtml = section.examples.map((ex, i) => renderSentenceExample(ex, i)).join('');
  }

  return `
    <div class="panel-grid">
      <h3>${escapeHtml(section.label)} Form</h3>
      <p>${escapeHtml(section.explanation)}</p>
      <div class="formula-box"><strong>Formula:</strong><br>${escapeHtml(section.formula)}</div>
      <div class="note-box"><strong>Important note:</strong> ${escapeHtml(section.note)}</div>
      <h4>10 examples with audio</h4>
      <div class="examples-list">${examplesHtml}</div>
    </div>
  `;
}

function renderSentenceExample(ex, i) {
  const [en, es] = ex;
  return `
    <div class="example-card">
      <div>
        <p class="english">${i+1}. ${escapeHtml(en)}</p>
        <p class="spanish">${escapeHtml(es)}</p>
      </div>
      <button class="audio-btn" data-speech="${escapeAttr(en)}">🔊 Listen</button>
    </div>`;
}

function renderYesNoExample(ex, i) {
  const [q, yes, no, es] = ex;
  return `
    <div class="example-card">
      <div>
        <p class="english">${i+1}. ${escapeHtml(q)}</p>
        <p class="spanish">${escapeHtml(es)}</p>
        <div class="qa-grid">
          <div class="qa-row"><span class="qa-label">Question</span><button class="audio-btn" data-speech="${escapeAttr(q)}">🔊 Listen</button></div>
          <div class="qa-row"><span class="qa-label">Yes</span><span>${escapeHtml(yes)}</span><button class="audio-btn" data-speech="${escapeAttr(yes)}">🔊 Listen</button></div>
          <div class="qa-row"><span class="qa-label">No</span><span>${escapeHtml(no)}</span><button class="audio-btn" data-speech="${escapeAttr(no)}">🔊 Listen</button></div>
        </div>
      </div>
    </div>`;
}

function renderWhExample(ex, i) {
  const [q, answer, es] = ex;
  return `
    <div class="example-card">
      <div>
        <p class="english">${i+1}. ${escapeHtml(q)}</p>
        <p class="spanish">${escapeHtml(es)}</p>
        <div class="qa-grid">
          <div class="qa-row"><span class="qa-label">Question</span><button class="audio-btn" data-speech="${escapeAttr(q)}">🔊 Listen</button></div>
          <div class="qa-row"><span class="qa-label">Answer</span><span>${escapeHtml(answer)}</span><button class="audio-btn" data-speech="${escapeAttr(answer)}">🔊 Listen</button></div>
        </div>
      </div>
    </div>`;
}

function renderPractice(lesson) {
  return `
    <h3>Practice</h3>
    <p>Ejercicios cortos para practicar la estructura. El estudiante puede resolver primero y luego revisar las respuestas.</p>
    ${lesson.practice.map((block, idx) => `
      <div class="practice-box">
        <h4>${escapeHtml(block.type)}</h4>
        <ol>${block.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ol>
        <button class="btn btn-soft answer-toggle" onclick="toggleAnswers('answers-${lesson.id}-${idx}')">Show answers</button>
        <div class="answers" id="answers-${lesson.id}-${idx}">
          <strong>Answers:</strong>
          <ol>${block.answers.map(ans => `<li>${escapeHtml(ans)} <button class="audio-btn" data-speech="${escapeAttr(ans)}">🔊 Listen</button></li>`).join('')}</ol>
        </div>
      </div>`).join('')}
  `;
}

function toggleAnswers(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('show');
}

function renderDownload(lesson) {
  return `
    <h3>Download PowerPoint</h3>
    <p>Por ahora el material disponible está en formato PPTX. No se incluyen botones de PDF porque los documentos de clase se están manejando como PowerPoint descargable.</p>
    <div class="note-box"><strong>Important:</strong> GitHub Pages es público. No subas materiales sensibles o privados si no deseas que otras personas accedan a ellos.</div>
    <div class="action-row">
      <a class="btn btn-primary" href="${escapeAttr(lesson.ppt)}" download>⬇ Descargar PowerPoint</a>
    </div>
  `;
}

function renderResourceGrid(targetId, resources) {
  const target = document.getElementById(targetId);
  target.innerHTML = resources.map(([title, href, desc]) => `
    <article class="resource-card">
      <div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(desc)}</p>
      </div>
      <a class="btn" href="${escapeAttr(href)}" download>⬇ Descargar PPT</a>
    </article>`).join('');
}

function initMenu() {
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

renderLessonCards();
renderLessonViewer();
renderResourceGrid('vocabularyGrid', vocabulary);
renderResourceGrid('grammarGrid', grammarExtra);
initAudio();
initMenu();
