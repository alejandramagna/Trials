import { VocabItem, SlideData, QuizQuestion } from './types';

export const nounsList: VocabItem[] = [
  { en: "Abstract", es: "Resumen" },
  { en: "Acknowledgment", es: "Agradecimiento" },
  { en: "Approach", es: "Enfoque" },
  { en: "Article", es: "Artículo" },
  { en: "Author", es: "Autor" },
  { en: "Background", es: "Antecedentes" },
  { en: "Bibliography", es: "Bibliografía" },
  { en: "Challenge", es: "Desafío" },
  { en: "Chart", es: "Gráfico" },
  { en: "Citation", es: "Cita" },
  { en: "Conclusion", es: "Conclusión" },
  { en: "Control", es: "Control" },
  { en: "Cycle", es: "Ciclo" },
  { en: "Data", es: "Datos" },
  { en: "Detail", es: "Detalle" },
  { en: "Discovery", es: "Descubrimiento" },
  { en: "Discussion", es: "Discusión" },
  { en: "Experiment", es: "Experimento" },
  { en: "Fact", es: "Hecho" },
  { en: "Field", es: "Campo / Especialidad" },
  { en: "Finding", es: "Hallazgo" },
  { en: "Funding", es: "Financiamiento" },
  { en: "Gap", es: "Vacío" },
  { en: "Graph", es: "Gráfico" },
  { en: "Guess", es: "Conjetura" },
  { en: "Hypothesis", es: "Hipótesis" },
  { en: "IMRaD", es: "IMRaD" },
  { en: "Inquiry", es: "Investigación / Consulta" },
  { en: "Introduction", es: "Introducción" },
  { en: "Journal", es: "Revista científica" },
  { en: "Knowledge", es: "Conocimiento" },
  { en: "Literature", es: "Literatura" },
  { en: "Magazine", es: "Revista" },
  { en: "Material", es: "Material" },
  { en: "Method", es: "Método" },
  { en: "Observation", es: "Observación" },
  { en: "Outcome", es: "Resultado" },
  { en: "Paper", es: "Artículo" },
  { en: "Paragraph", es: "Párrafo" },
  { en: "Peer review", es: "Revisión por pares" },
  { en: "Phenomenon", es: "Fenómeno" },
  { en: "Project", es: "Proyecto" },
  { en: "Publication", es: "Publicación" },
  { en: "Recipe", es: "Receta" },
  { en: "Reference", es: "Referencia" },
  { en: "Reliability", es: "Confiabilidad" },
  { en: "Report", es: "Reporte" },
  { en: "Researcher", es: "Investigador" },
  { en: "Result", es: "Resultado" },
  { en: "Science", es: "Ciencia" },
  { en: "Scientist", es: "Científico" },
  { en: "Sentence", es: "Oración" },
  { en: "Step", es: "Paso" },
  { en: "Subscription", es: "Suscripción" },
  { en: "Summary", es: "Resumen" },
  { en: "Table", es: "Tabla" },
  { en: "Teamwork", es: "Trabajo en equipo" },
  { en: "Thought", es: "Pensamiento" },
  { en: "Title", es: "Título" },
  { en: "Tool", es: "Herramienta" },
  { en: "Trailer", es: "Avance" },
  { en: "Validation", es: "Validación" },
  { en: "Variable", es: "Variable" }
];

export const verbsList: VocabItem[] = [
  { en: "Address", es: "Abordar" },
  { en: "Allow", es: "Permitir" },
  { en: "Analyze", es: "Analizar" },
  { en: "Avoid", es: "Evitar" },
  { en: "Check", es: "Revisar" },
  { en: "Cite", es: "Citar" },
  { en: "Collect", es: "Recolectar" },
  { en: "Compare", es: "Comparar" },
  { en: "Conduct", es: "Realizar" },
  { en: "Confirm", es: "Confirmar" },
  { en: "Convey", es: "Transmitir" },
  { en: "Credit", es: "Acreditar" },
  { en: "Describe", es: "Describir" },
  { en: "Design", es: "Diseñar" },
  { en: "Detail", es: "Detallar" },
  { en: "Employ", es: "Emplear" },
  { en: "Enable", es: "Permitir" },
  { en: "Ensure", es: "Asegurar" },
  { en: "Focus", es: "Enfocarse" },
  { en: "Follow", es: "Seguir" },
  { en: "Formulate", es: "Formular" },
  { en: "Guide", es: "Guiar" },
  { en: "Lead", es: "Conducir" },
  { en: "Mean", es: "Significar" },
  { en: "Measure", es: "Medir" },
  { en: "Mirror", es: "Reflejar" },
  { en: "Notice", es: "Notar" },
  { en: "Organize", es: "Organizar" },
  { en: "Propose", es: "Proponer" },
  { en: "Prove", es: "Demostrar" },
  { en: "Provide", es: "Proporcionar" },
  { en: "Publish", es: "Publicar" },
  { en: "Record", es: "Registrar" },
  { en: "Refute", es: "Refutar" },
  { en: "Reject", es: "Rechazar" },
  { en: "Remain", es: "Permanecer" },
  { en: "Replicate", es: "Replicar" },
  { en: "Reproduce", es: "Reproducir" },
  { en: "Revise", es: "Revisar" },
  { en: "Save", es: "Salvar" },
  { en: "Share", es: "Compartir" },
  { en: "Solve", es: "Resolver" },
  { en: "State", es: "Expresar" },
  { en: "Submit", es: "Enviar / Presentar" },
  { en: "Summarize", es: "Resumir" },
  { en: "Support", es: "Apoyar" },
  { en: "Thank", es: "Agradecer" },
  { en: "Validate", es: "Validar" }
];

export const adjectivesList: VocabItem[] = [
  { en: "Accurate", es: "Preciso / Exacto" },
  { en: "Approved", es: "Aprobado" },
  { en: "Brief", es: "Breve" },
  { en: "Careful", es: "Cuidadoso" },
  { en: "Challenging", es: "Desafiante" },
  { en: "Clear", es: "Claro" },
  { en: "Complex", es: "Complejo" },
  { en: "Concise", es: "Conciso" },
  { en: "Continuous", es: "Continuo" },
  { en: "Crucial", es: "Crucial" },
  { en: "Curious", es: "Curioso" },
  { en: "Current", es: "Actual" },
  { en: "Entire", es: "Entero / Completo" },
  { en: "Fair", es: "Justo / Equitativo" },
  { en: "Funnel-like", es: "Forma de embudo" },
  { en: "Key", es: "Clave" },
  { en: "Main", es: "Principal" },
  { en: "Precise", es: "Preciso" },
  { en: "Prior", es: "Previo" },
  { en: "Reliable", es: "Confiable" },
  { en: "Reproducible", es: "Reproducible" },
  { en: "Rigorous", es: "Riguroso" },
  { en: "Same", es: "Mismo" },
  { en: "Scientific", es: "Científico" },
  { en: "Simplified", es: "Simplificado" },
  { en: "Specialized", es: "Especializado" },
  { en: "Specific", es: "Específico" },
  { en: "Standardized", es: "Estandarizado" },
  { en: "Strict", es: "Estricto" },
  { en: "Structured", es: "Estructurado" },
  { en: "Systematic", es: "Sistemático" },
  { en: "Testable", es: "Sometible a prueba" },
  { en: "Trustworthy", es: "Confiable" },
  { en: "Unchanged", es: "Inalterado" },
  { en: "Useful", es: "Útil" },
  { en: "Valuable", es: "Valioso" },
  { en: "Verified", es: "Verificado" },
  { en: "Visual", es: "Visual" },
  { en: "Wrong", es: "Equivocado" }
];

export const slidesData: SlideData[] = [
  {
    title: "The Scientific Method",
    image: "https://raw.githubusercontent.com/alejandramagna/Pics/main/1%20sci%20meth.png",
    audio: "https://raw.githubusercontent.com/alejandramagna/Audio/main/1%20sci%20meth.wav",
    transcript: `<strong>The Scientific Method</strong><br/><br/>
The scientific method is a systematic process used to investigate the natural world, ask questions, and find reliable answers based on objective facts rather than personal opinions.<br/><br/>
It begins with careful observation, where a person notices an interesting phenomenon and formulates a specific question. To address this question, they propose a hypothesis, which is a clear, testable guess.<br/><br/>
Next, an experiment is designed to test this hypothesis. A fair experiment changes only one variable at a time, comparing a test group to an unchanged control group. Throughout this process, the researcher carefully measures and records the resulting data.<br/><br/>
Once the test is complete, the researcher analyzes the collected data to determine whether it supports or refutes the hypothesis. Even when a hypothesis is proven wrong, the outcome remains valuable because it teaches us something new and guides future inquiries.<br/><br/>
Finally, the results are shared with others. Sharing allows other scientists to reproduce the experiment, confirming the reliability of the findings. Because one answer often leads directly to new questions, the scientific method functions as a continuous, repeating cycle. This structured approach helps students, teachers, and professional researchers alike to avoid errors, think critically, and build a trustworthy body of knowledge about how the universe works.`
  },
  {
    title: "Scientific Journals",
    image: "https://raw.githubusercontent.com/alejandramagna/Pics/main/2%20journ.png",
    audio: "https://raw.githubusercontent.com/alejandramagna/Audio/main/2%20journ.wav",
    transcript: `<strong>Scientific Journals</strong><br/><br/>
Scientific journals are specialized publications used by researchers to share new discoveries, experiments, and ideas globally. Unlike regular magazines, they do not focus on entertainment; instead, they serve as crucial tools for advancing human knowledge through international collaboration.<br/><br/>
The publication process begins when a scientist submits a research report detailing their study. Before publication, the report undergoes a rigorous evaluation called peer review. During this process, expert scientists in the same field critically check the research to ensure the experiment was fair, the results clear, and the conclusions logical. If problems are found, authors must revise their work, and some papers may be rejected. This strict validation ensures that published science remains trustworthy and highly reliable.<br/><br/>
Once approved, articles are published online, accessible via university subscriptions or open-access platforms. Readers, including scientists, doctors, and students, use these papers to learn and build upon previous findings. Articles also contain citations and references, which credit prior researchers and guide readers to further verified information.<br/><br/>
Ultimately, scientific journals are essential for global teamwork. By publishing their findings, researchers allow others to reproduce their tests and build upon their discoveries. This collaborative cycle is what enables humanity to solve massive global challenges, such as treating diseases, protecting the environment, and creating new technologies.`
  },
  {
    title: "The Abstract",
    image: "https://raw.githubusercontent.com/alejandramagna/Pics/main/3%20abst.png",
    audio: "https://raw.githubusercontent.com/alejandramagna/Audio/main/3%20abst.wav",
    transcript: `<strong>The Abstract</strong><br/><br/>
An abstract is a short, one-paragraph summary found at the very beginning of a scientific paper, typically spanning between 150 and 250 words. Acting much like a movie trailer, its primary purpose is to convey the main ideas of a study quickly, allowing researchers, teachers, and students to save time and decide whether they need to read the full article.<br/><br/>
A well-structured abstract usually contains four key components that mirror the scientific method. First, it states the question or problem the researchers wanted to solve. Second, it explains the method used to test the idea. Third, it shares the key results or main findings. Finally, it provides a brief conclusion explaining what those results mean and why they are useful.<br/><br/>
Although abstracts can initially seem challenging due to specialized vocabulary, learners can navigate them by focusing primarily on the initial question and the final results first. Many journals also provide simplified summaries to help non-experts.<br/><br/>
Practicing how to write an abstract is also a highly valuable skill. Students can easily learn to summarize their own class experiments or science projects in just four clear sentences corresponding to the four main parts. Ultimately, abstracts serve as a crucial bridge, connecting complex academic research with curious learners, helping them organize their scientific thoughts and navigate scientific literature more efficiently.`
  },
  {
    title: "The Scientific Paper",
    image: "https://raw.githubusercontent.com/alejandramagna/Pics/main/4%20imrad.png",
    audio: "https://raw.githubusercontent.com/alejandramagna/Audio/main/4%20imrad.wav",
    transcript: `<strong>The Scientific Paper</strong><br/><br/>
A scientific paper follows a highly standardized structure designed to share research clearly, honestly, and objectively. Most articles globally adopt the IMRaD format, which stands for Introduction, Methods, Results, and Discussion, alongside several other vital sections.<br/><br/>
At the very beginning, a short, accurate Title describes the study, followed by the Abstract, which is a concise one-paragraph summary of the entire research's key aspects.<br/><br/>
The main body starts with the Introduction. Utilizing a funnel-like structure, it moves from general background information to specific gaps in current knowledge, culminating in the main research question or hypothesis. This section explains to the reader why the study was conducted.<br/><br/>
Next, the Methods section functions like a recipe, detailing the materials, tools, and precise steps of the study. This section must be exceptionally clear so that other researchers can accurately replicate the experiment.<br/><br/>
The Results section presents the raw, objective findings, data, and direct observations without any interpretation. To make this numerical information easier to comprehend, scientists typically employ visual tools such as graphs, tables, and charts.<br/><br/>
In the Discussion, the researcher finally interprets what the results mean, answers the original question, compares findings with prior studies, and honestly addresses any limitations. This is followed by a brief Conclusion, which summarizes the main findings and proposes future avenues of research.<br/><br/>
Prior to the final bibliography, researchers often include an Acknowledgments section to thank funding organizations, academic institutions, or individuals who contributed valuable support to the project.<br/><br/>
Lastly, the References section provides a bibliography that credits the previous scientific works cited throughout the paper. This list validates the study's background and helps readers find further details.<br/><br/>
By adhering to this logical format, scientists worldwide ensure their work is transparent, reproducible, and easily understood by the global scientific community.`
  }
];

export const quizzesData: QuizQuestion[][] = [
  // Quiz 1 (The Scientific Method)
  [
    {
      section: "Section 1: Multiple Choice",
      question: "Why is an incorrect hypothesis still considered valuable?",
      options: [
        "It proves that the researcher did not make any mistakes in the lab.",
        "It teaches us something new and guides future inquiries.",
        "It allows the scientist to publish their report much faster.",
        "It shows that the scientific method is not a useful process.",
        "It makes the experiment much easier for school students to copy."
      ],
      correct: "It teaches us something new and guides future inquiries.",
      explanation: "Even when a hypothesis is wrong, the outcome remains valuable because it teaches us something new and guides future inquiries."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the rule for changing variables in a fair experiment?",
      options: [
        "Change as many factors as possible at the same time.",
        "Keep all factors changing constantly throughout the test.",
        "Avoid changing any factors at all during the process.",
        "Change variables only when the control group fails.",
        "Modify only one factor at a time during the test."
      ],
      correct: "Modify only one factor at a time during the test.",
      explanation: "A fair experiment changes only one variable at a time."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What makes the scientific method a repeating cycle?",
      options: [
        "Scientists must run the same test every single day.",
        "It always takes the exact same amount of time to finish.",
        "One answer often leads directly to new questions.",
        "It can only be taught by teachers in school classrooms.",
        "The hypothesis must be proven wrong before starting."
      ],
      correct: "One answer often leads directly to new questions.",
      explanation: "The scientific method is a cycle because one answer often leads directly to new questions."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the first step of this systematic process?",
      options: [
        "Noticing an interesting phenomenon and asking a question.",
        "Designing a fair test with two variables.",
        "Analyzing data to prove a guess is correct.",
        "Sharing the results with school teachers.",
        "Writing a long report for a science journal."
      ],
      correct: "Noticing an interesting phenomenon and asking a question.",
      explanation: "The method begins with careful observation, where a person notices a phenomenon and asks a specific question."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What should a researcher do once the experiment is fully complete?",
      options: [
        "Immediately write a new hypothesis without looking at the data.",
        "Ask other scientists to run a completely different test.",
        "Delete the measurements that do not look interesting.",
        "Analyze the collected data to see if it supports the hypothesis.",
        "Change the recorded data to match their personal opinions."
      ],
      correct: "Analyze the collected data to see if it supports the hypothesis.",
      explanation: "Once the test is complete, the researcher analyzes the collected data to see if it supports the hypothesis."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How does the scientific method find reliable answers to questions?",
      options: [
        "By relying on the personal opinions of famous researchers.",
        "By focusing on objective facts rather than personal opinions.",
        "By checking regular daily news articles.",
        "By choosing the easiest and fastest answers available.",
        "By asking large groups of people for their general beliefs."
      ],
      correct: "By focusing on objective facts rather than personal opinions.",
      explanation: "The scientific method finds answers based on objective facts rather than personal opinions."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Why do scientists share their findings with others?",
      options: [
        "To get financial rewards from university departments.",
        "To prevent other people from asking new questions.",
        "To show that their personal opinions are correct.",
        "To make sure no one else can run the same test.",
        "To allow other scientists to reproduce the experiment."
      ],
      correct: "To allow other scientists to reproduce the experiment.",
      explanation: "Sharing findings allows other scientists to reproduce the experiment and confirm reliability."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Which of the following defines a hypothesis?",
      options: [
        "A final conclusion that has been verified by many people.",
        "A list of tools used to record data in a laboratory.",
        "A clear, testable guess proposed to answer a question.",
        "A set of rules that all scientists must obey during tests.",
        "An interesting phenomenon that occurs in the natural world."
      ],
      correct: "A clear, testable guess proposed to answer a question.",
      explanation: "A hypothesis is proposed as a clear, testable guess."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Why is a control group included in an experiment?",
      options: [
        "To serve as an unchanged standard for comparison.",
        "To make the test run faster and save valuable time.",
        "To allow multiple researchers to work on the same test.",
        "To provide a space for storing extra laboratory tools.",
        "To change the variables when the test group gets stuck."
      ],
      correct: "To serve as an unchanged standard for comparison.",
      explanation: "The experiment compares a test group to an unchanged control group for comparison."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the purpose of measuring and recording data throughout the process?",
      options: [
        "To prove that the hypothesis is always correct.",
        "To make sure the experiment looks professional to others.",
        "To avoid having to repeat the test in the future.",
        "To track results accurately during the experimental process.",
        "To find out what other scientists think about the topic."
      ],
      correct: "To track results accurately during the experimental process.",
      explanation: "Throughout the process, the researcher carefully measures and records the resulting data."
    },
    {
      section: "Section 2: True or False",
      question: "The control group remains unchanged during the test.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The control group is maintained under constant unchanged conditions for experimental comparison."
    },
    {
      section: "Section 2: True or False",
      question: "The scientific method is based on personal opinions rather than objective facts.",
      options: ["True", "False"],
      correct: "False",
      explanation: "The scientific method is strictly based on objective facts rather than personal opinions."
    },
    {
      section: "Section 2: True or False",
      question: "An incorrect hypothesis is a useless outcome that should be hidden.",
      options: ["True", "False"],
      correct: "False",
      explanation: "An incorrect hypothesis is highly valuable because it teaches us something new."
    },
    {
      section: "Section 2: True or False",
      question: "A hypothesis must be something that can be tested.",
      options: ["True", "False"],
      correct: "True",
      explanation: "By definition, a scientific hypothesis must be testable or falsifiable."
    },
    {
      section: "Section 2: True or False",
      question: "This structured approach helps scientists avoid mistakes and think critically.",
      options: ["True", "False"],
      correct: "True",
      explanation: "Adhering to structured experimental protocols helps researchers eliminate subjective bias."
    },
    {
      section: "Section 2: True or False",
      question: "Formulation of a hypothesis comes after designing the experiment.",
      options: ["True", "False"],
      correct: "False",
      explanation: "A hypothesis is proposed to address a question before an experiment is designed."
    },
    {
      section: "Section 2: True or False",
      question: "Sharing results allows other researchers to replicate the work.",
      options: ["True", "False"],
      correct: "True",
      explanation: "Dissemination of empirical findings enables replication, validating overall experimental integrity."
    },
    {
      section: "Section 2: True or False",
      question: "A fair experiment alters multiple factors simultaneously.",
      options: ["True", "False"],
      correct: "False",
      explanation: "A fair experiment changes only one variable at a time."
    },
    {
      section: "Section 2: True or False",
      question: "Measuring and recording data is done only after the entire analysis is finished.",
      options: ["True", "False"],
      correct: "False",
      explanation: "The researcher measures and records resulting data throughout the process."
    },
    {
      section: "Section 2: True or False",
      question: "One answer in science often triggers new questions.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The acquisition of knowledge routinely introduces additional variables and lines of scientific inquiry."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "Science relies on solid ________ instead of feelings.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "facts",
      explanation: "facts: Empirical evidence and hard facts constitute the logical framework of scientific progress."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "To begin, you must plan out the correct ________ of your test.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "steps",
      explanation: "steps: Following structural experimental phases guarantees accuracy and procedural validity."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "A hypothesis is a testable ________ about how a phenomenon works.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "guess",
      explanation: "guess: A hypothesis functions as a provisional, scientifically testable conjecture."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "If you change only one thing, your test is ________.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "fair",
      explanation: "fair: Isolating variables ensures the test is procedurally fair and reliable."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "Compare the active test subject with an unchanged ________.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "group",
      explanation: "group: The baseline standard of reference is evaluated against an unchanged control group."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "Even if your initial idea is ________, you still learn something.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "wrong",
      explanation: "wrong: Negative or falsified initial ideas remain scientifically instructive."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "The final ________ of an experiment can inspire future projects.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "outcome",
      explanation: "outcome: The final outcomes generate valuable context for future observation and testing."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "We improve our understanding of nature by ________ findings.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "sharing",
      explanation: "sharing: Open academic exchange forms the basis of critical global scientific validation."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "Every conclusion starts a new ________ of questions.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "cycle",
      explanation: "cycle: Answering a question naturally sparks fresh inquiry, renewing the research loop."
    },
    {
      section: "Section 3: Fill in the Blank",
      question: "Scientists use special ________ to record measurements.",
      options: ["cycle", "facts", "guess", "wrong", "steps", "fair", "group", "sharing", "tools", "outcome"],
      correct: "tools",
      explanation: "tools: Specialized laboratory apparatus or computational software tools record precise values."
    }
  ],

  // Quiz 2 (Scientific Journals)
  [
    {
      section: "Section 1: Multiple Choice",
      question: "Who evaluates the research report during peer review?",
      options: [
        "Regular readers who enjoy science magazines.",
        "The heads of large technology corporations.",
        "Expert scientists in the same field.",
        "University students who are learning the basics.",
        "Professional journalists who write for daily newspapers."
      ],
      correct: "Expert scientists in the same field.",
      explanation: "During peer review, expert scientists in the same field critically check the research."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the main purpose of citations in a research article?",
      options: [
        "To make the research paper look longer and more complex.",
        "To show how much money was spent on the study.",
        "To list the names of the authors' family members.",
        "To explain the step-by-step laboratory instructions.",
        "To credit prior researchers and guide readers to verified facts."
      ],
      correct: "To credit prior researchers and guide readers to verified facts.",
      explanation: "Citations and references credit prior researchers and guide readers to further verified information."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What distinguishes scientific journals from regular magazines?",
      options: [
        "They are printed on much larger paper.",
        "They focus on advancing knowledge rather than entertainment.",
        "They are published daily instead of monthly.",
        "They are only written by university students.",
        "They are sold in standard public grocery stores."
      ],
      correct: "They focus on advancing knowledge rather than entertainment.",
      explanation: "Scientific journals serve as crucial tools for advancing human knowledge rather than entertainment."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What might happen to a research paper that has major flaws during evaluation?",
      options: [
        "It is published with a warning label at the top.",
        "It is rewritten by the editors of the journal.",
        "It is turned into a regular magazine article.",
        "It may be rejected by the journal.",
        "It is sent to the public for a general vote."
      ],
      correct: "It may be rejected by the journal.",
      explanation: "If problems are found, some papers may be rejected."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How does the publication process in a scientific journal begin?",
      options: [
        "By a scientist submitting a research report detailing their study.",
        "By asking readers to vote on their favorite science topics.",
        "By printing the article online for public feedback.",
        "By hiring writers to create entertaining stories.",
        "By organizing an international meeting of expert doctors."
      ],
      correct: "By a scientist submitting a research report detailing their study.",
      explanation: "The process begins when a scientist submits a research report detailing their study."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How do journals help humanity solve massive global challenges?",
      options: [
        "By offering cash prizes to researchers who find cures.",
        "By translation of academic papers into simple daily stories.",
        "By enabling global teamwork and allowing others to build on discoveries.",
        "By printing free copies of studies for school children.",
        "By training doctors to work in hospital environments."
      ],
      correct: "By enabling global teamwork and allowing others to build on discoveries.",
      explanation: "By publishing findings, researchers allow others to reproduce tests and build upon discoveries to solve massive global challenges."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the validation process called that research reports undergo before publication?",
      options: [
        "Public voting.",
        "Editorial check.",
        "Fact finding.",
        "Expert study.",
        "Peer review."
      ],
      correct: "Peer review.",
      explanation: "Before publication, the report undergoes a rigorous evaluation called peer review."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Who are the primary readers of scientific journals?",
      options: [
        "People who are looking for fun stories to read.",
        "Scientists, doctors, and academic students.",
        "Journalists who write daily political news.",
        "Corporate managers who sell school equipment.",
        "Software developers who build online platforms."
      ],
      correct: "Scientists, doctors, and academic students.",
      explanation: "Readers, including scientists, doctors, and students, use these papers to learn."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What must authors do if peer reviewers find issues in their work?",
      options: [
        "Throw away their study and start a new career.",
        "Send their paper to a different kind of regular magazine.",
        "Pay a fine to the scientific journal publishers.",
        "Revise their work to fix the identified problems.",
        "Publish the paper on their own personal blog."
      ],
      correct: "Revise their work to fix the identified problems.",
      explanation: "If problems are found, authors must revise their work."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How do readers usually access approved scientific papers online?",
      options: [
        "Through open-access platforms or university subscriptions.",
        "By searching on public social media websites.",
        "By sending a written request to the authors.",
        "Through online stores that sell regular books.",
        "By downloading them from local news sites."
      ],
      correct: "Through open-access platforms or university subscriptions.",
      explanation: "Once approved, articles are accessible via university subscriptions or open-access platforms."
    },
    {
      section: "Section 2: True or False",
      question: "If reviewers find errors, authors are allowed to publish without making changes.",
      options: ["True", "False"],
      correct: "False",
      explanation: "If problems are found, authors must revise their work before the report can be approved."
    },
    {
      section: "Section 2: True or False",
      question: "Scientific journals are mainly published to entertain people who like science.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Unlike regular magazines, scientific journals do not focus on entertainment."
    },
    {
      section: "Section 2: True or False",
      question: "Citations point readers to further verified sources of information.",
      options: ["True", "False"],
      correct: "True",
      explanation: "Citations validate arguments and link directly to other verified academic research papers."
    },
    {
      section: "Section 2: True or False",
      question: "Rejection is a possible outcome for research papers submitted to journals.",
      options: ["True", "False"],
      correct: "True",
      explanation: "Submitted reports with severe flaws or logical fallacies are rejected by journals."
    },
    {
      section: "Section 2: True or False",
      question: "Global cooperation in science helps in finding treatments for major illnesses.",
      options: ["True", "False"],
      correct: "True",
      explanation: "By sharing verified research findings globally, scientists collaborate on curing diseases."
    },
    {
      section: "Section 2: True or False",
      question: "The peer review process is completed by non-scientists to ensure objectivity.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Peer review is strictly conducted by expert scientists working within the exact same discipline."
    },
    {
      section: "Section 2: True or False",
      question: "Scientific journals aim to share new discoveries on a global scale.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The key objective of journals is disseminating valid findings globally to benefit humanity."
    },
    {
      section: "Section 2: True or False",
      question: "Once approved, scientific articles are strictly kept on physical paper in libraries only.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Modern academic papers are published electronically online via open-access platforms and subscriptions."
    },
    {
      section: "Section 2: True or False",
      question: "A research report is published immediately after it is written by a scientist.",
      options: ["True", "False"],
      correct: "False",
      explanation: "A report must undergo a strict evaluation and revision cycle before getting published."
    },
    {
      section: "Section 2: True or False",
      question: "References help validate the background of a new study.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The references list validates study integrity and provides background transparency."
    }
  ],

  // Quiz 3 (The Abstract)
  [
    {
      section: "Section 1: Multiple Choice",
      question: "How can a beginner navigate a complex academic abstract?",
      options: [
        "By looking at the middle sentences first.",
        "By translating every single word into their native language.",
        "By searching for a simplified version on social media.",
        "By focusing on the initial question and final results first.",
        "By skipping the abstract and reading the full article."
      ],
      correct: "By focusing on the initial question and final results first.",
      explanation: "Learners can navigate abstracts by focusing primarily on the initial question and the final results first."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the typical length of an abstract in a scientific paper?",
      options: [
        "Between 50 and 100 words.",
        "Between 150 and 250 words.",
        "Exactly one full page of text.",
        "Over 500 words with multiple paragraphs.",
        "Less than 50 words in bullet points."
      ],
      correct: "Between 150 and 250 words.",
      explanation: "An abstract typically spans between 150 and 250 words."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How can students practice writing their own abstracts?",
      options: [
        "By copying summaries from professional journals.",
        "By writing a long essay about their science projects.",
        "By creating a trailer for their favorite science movie.",
        "By translating academic abstracts into simple stories.",
        "By summarizing class experiments in just four clear sentences."
      ],
      correct: "By summarizing class experiments in just four clear sentences.",
      explanation: "Students can easily learn to summarize their own class experiments or science projects in just four clear sentences."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Where is the abstract located in a scientific paper?",
      options: [
        "In the middle of the Methods section.",
        "Right after the final bibliography list.",
        "At the very beginning of the paper.",
        "On the very last page as an appendix.",
        "Under the visual graphs in the Results."
      ],
      correct: "At the very beginning of the paper.",
      explanation: "An abstract is a short summary found at the very beginning of a scientific paper."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Which of the following is the first component of a structured abstract?",
      options: [
        "Stating the question or problem to be solved.",
        "Listing the tools and materials used in the lab.",
        "Sharing the final measurements and data.",
        "Explaining what the results mean for society.",
        "Thanking the organizations that funded the research."
      ],
      correct: "Stating the question or problem to be solved.",
      explanation: "First, it states the question or problem the researchers wanted to solve."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the ultimate role of an abstract?",
      options: [
        "To hide the main hypothesis from casual readers.",
        "To replace the need for a references section.",
        "To list the contact information of all the researchers.",
        "To act as a crucial bridge connecting research and learners.",
        "To show how much money was spent on the project."
      ],
      correct: "To act as a crucial bridge connecting research and learners.",
      explanation: "Ultimately, abstracts serve as a crucial bridge, connecting complex academic research with curious learners."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Why is an abstract compared to a movie trailer?",
      options: [
        "It uses simple animations to show the experiment.",
        "It conveys main ideas quickly to save readers time.",
        "It is designed to be highly entertaining for the public.",
        "It lists the names of all the people who acted in the study.",
        "It is updated every week with new video content."
      ],
      correct: "It conveys main ideas quickly to save readers time.",
      explanation: "Acting much like a movie trailer, its purpose is to convey main ideas quickly, allowing readers to save time."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What does the third component of an abstract usually share?",
      options: [
        "The names of prior studies on the same topic.",
        "The step-by-step laboratory instructions.",
        "The errors made by previous researchers.",
        "The personal opinions of the school teacher.",
        "The key results or main findings of the study."
      ],
      correct: "The key results or main findings of the study.",
      explanation: "Third, it shares the key results or main findings."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What do some scientific journals offer to help readers who are not experts?",
      options: [
        "Free printed copies of the full paper.",
        "Step-by-step video lessons of the experiment.",
        "Simplified summaries of the study.",
        "Lists of easy definitions for general words.",
        "Online forums to chat with the authors."
      ],
      correct: "Simplified summaries of the study.",
      explanation: "Many journals also provide simplified summaries to help non-experts."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What does the final part of a structured abstract explain?",
      options: [
        "What the results mean and why they are useful.",
        "The step-by-step steps used to test the idea.",
        "The names of the universities involved in the study.",
        "The mistakes that occurred during the experiment.",
        "The list of books cited by the researchers."
      ],
      correct: "What the results mean and why they are useful.",
      explanation: "Finally, it provides a brief conclusion explaining what those results mean and why they are useful."
    },
    {
      section: "Section 2: True or False",
      question: "Learners should read an abstract slowly from the middle to the start.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Learners can navigate abstracts by focusing primarily on the initial question and final results first."
    },
    {
      section: "Section 2: True or False",
      question: "An abstract usually takes up several pages at the start of a paper.",
      options: ["True", "False"],
      correct: "False",
      explanation: "An abstract is a short, one-paragraph summary, typically spanning between 150 and 250 words."
    },
    {
      section: "Section 2: True or False",
      question: "The primary purpose of an abstract is to save readers' time.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The primary purpose of an abstract is to save readers' time by conveying main ideas quickly."
    },
    {
      section: "Section 2: True or False",
      question: "Plain or simplified summaries are never provided by journals.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Many journals provide simplified summaries to help non-experts."
    },
    {
      section: "Section 2: True or False",
      question: "An abstract contains four main elements that match the scientific method.",
      options: ["True", "False"],
      correct: "True",
      explanation: "A structured abstract contains four key components matching the stages of the scientific method."
    },
    {
      section: "Section 2: True or False",
      question: "Writing abstracts helps students organize their scientific thinking.",
      options: ["True", "False"],
      correct: "True",
      explanation: "Writing abstracts helps students organize their scientific thinking."
    },
    {
      section: "Section 2: True or False",
      question: "An abstract explains the methods used to test the scientific idea.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The abstract explains the methods used to test the scientific idea."
    },
    {
      section: "Section 2: True or False",
      question: "The abstract is usually written before the actual experiment is performed.",
      options: ["True", "False"],
      correct: "False",
      explanation: "An abstract summarizes the entire completed study, which includes results and conclusions."
    },
    {
      section: "Section 2: True or False",
      question: "The final sentence of a structured abstract usually states why the findings are useful.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The final sentence of a structured abstract usually explains the utility and meaning of the findings."
    },
    {
      section: "Section 2: True or False",
      question: "A scientific paper can easily be fully understood by reading only the title, with no need for an abstract.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Abstracts serve as a crucial bridge to help readers organize their thoughts and navigate literature efficiently."
    }
  ],

  // Quiz 4 (The Scientific Paper)
  [
    {
      section: "Section 1: Multiple Choice",
      question: "What does the Methods section of a paper function like?",
      options: [
        "A summary that saves readers time.",
        "A visual gallery of charts and tables.",
        "A funnel that moves from general ideas to specific questions.",
        "A recipe detailing materials, tools, and precise steps.",
        "A bibliography that lists cited previous works."
      ],
      correct: "A recipe detailing materials, tools, and precise steps.",
      explanation: "The Methods section functions like a recipe, detailing the materials, tools, and precise steps of the study."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the purpose of the Acknowledgments section?",
      options: [
        "To list all the books and scientific papers quoted in the study.",
        "To thank funding organizations, academic institutions, or helpful individuals.",
        "To present raw, objective data using visual tools.",
        "To explain the step-by-step instructions of the experiment.",
        "To state the main research question or hypothesis."
      ],
      correct: "To thank funding organizations, academic institutions, or helpful individuals.",
      explanation: "The Acknowledgments section is included to thank funding organizations, academic institutions, or helpful individuals."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What standard format do most scientific articles adopt globally?",
      options: [
        "Title, Methods, References, Results.",
        "Introduction, Abstract, Discussion, References.",
        "Introduction, Analysis, Conclusion, Bibliography.",
        "Abstract, Methods, Interpretation, Conclusion.",
        "IMRaD (Introduction, Methods, Results, and Discussion)."
      ],
      correct: "IMRaD (Introduction, Methods, Results, and Discussion).",
      explanation: "Most articles globally adopt the IMRaD format."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How should data be presented in the Results section?",
      options: [
        "By comparing the findings with prior studies immediately.",
        "By thanking the funding agencies that paid for the study.",
        "As raw, objective findings and observations without interpretation.",
        "In a funnel-like structure that lists general theories.",
        "With detailed personal opinions about what the numbers mean."
      ],
      correct: "As raw, objective findings and observations without interpretation.",
      explanation: "The Results section presents the raw, objective findings, data, and direct observations without interpretation."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "How does the Introduction section structure its information?",
      options: [
        "Utilizing a funnel-like structure from general to specific.",
        "Moving from specific experimental measurements to general theories.",
        "Listing the names of the authors in alphabetical order.",
        "Listing the details of materials used in a recipe format.",
        "Presenting charts and tables before explaining the background."
      ],
      correct: "Utilizing a funnel-like structure from general to specific.",
      explanation: "Utilizing a funnel-like structure, it moves from general background information to specific gaps."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What is the role of the References section?",
      options: [
        "To provide a list of people who assisted in the lab.",
        "To summarize the main findings in one paragraph.",
        "To explain why the study was conducted.",
        "To provide a bibliography that credits cited previous works.",
        "To interpret what the raw observations mean."
      ],
      correct: "To provide a bibliography that credits cited previous works.",
      explanation: "The References section provides a bibliography that credits the previous scientific works cited."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "In which section does the researcher interpret the meaning of the results?",
      options: [
        "Methods.",
        "Discussion.",
        "Introduction.",
        "Acknowledgments.",
        "References."
      ],
      correct: "Discussion.",
      explanation: "In the Discussion, the researcher finally interprets what the results mean."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "Where does the main body of a scientific paper begin?",
      options: [
        "In the Title page.",
        "In the Abstract paragraph.",
        "In the Methods recipe list.",
        "In the visual Graphs section.",
        "In the Introduction section."
      ],
      correct: "In the Introduction section.",
      explanation: "The main body starts with the Introduction."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What visual tools are typically used to present numerical information in the Results?",
      options: [
        "Photos of the researchers in the laboratory.",
        "Lists of words and simple definitions.",
        "Graphs, tables, and charts.",
        "Bullet points of the authors' opinions.",
        "Links to online videos of the experiment."
      ],
      correct: "Graphs, tables, and charts.",
      explanation: "To make numerical information easier to comprehend, scientists typically employ visual tools such as graphs, tables, and charts."
    },
    {
      section: "Section 1: Multiple Choice",
      question: "What does the Conclusion section propose?",
      options: [
        "Future avenues of research.",
        "A list of helper names to thank.",
        "The step-by-step laboratory recipe.",
        "The raw data and direct observations.",
        "The funnel-like background of the topic."
      ],
      correct: "Future avenues of research.",
      explanation: "The Conclusion summarizes the main findings and proposes future avenues of research."
    },
    {
      section: "Section 2: True or False",
      question: "Interpretations of what the data means belong in the Results section.",
      options: ["True", "False"],
      correct: "False",
      explanation: "The Results section presents raw findings without interpretation; interpretation belongs in the Discussion."
    },
    {
      section: "Section 2: True or False",
      question: "The IMRaD format is used only in North American universities.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Most articles globally adopt the IMRaD format."
    },
    {
      section: "Section 2: True or False",
      question: "The Methods section must be clear enough to let others replicate the study.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The Methods section must function like a recipe so that other researchers can accurately replicate the study."
    },
    {
      section: "Section 2: True or False",
      question: "The Title of a scientific paper should be short and accurate.",
      options: ["True", "False"],
      correct: "True",
      explanation: "At the very beginning, a short, accurate Title describes the study."
    },
    {
      section: "Section 2: True or False",
      question: "Financial supporters of a project are thanked in the Methods section.",
      options: ["True", "False"],
      correct: "False",
      explanation: "Supporters and funders are thanked in the Acknowledgments section, not in the Methods section."
    },
    {
      section: "Section 2: True or False",
      question: "The Discussion section addresses any limitations of the study.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The Discussion section honestly addresses any experimental limitations."
    },
    {
      section: "Section 2: True or False",
      question: "The Introduction moves from specific findings to general background information.",
      options: ["True", "False"],
      correct: "False",
      explanation: "The Introduction moves from general background information to specific gaps in current knowledge."
    },
    {
      section: "Section 2: True or False",
      question: "Charts and tables are used to make raw numbers easier to understand.",
      options: ["True", "False"],
      correct: "True",
      explanation: "To make numerical information easier to comprehend, scientists typically employ visual tools such as graphs, tables, and charts."
    },
    {
      section: "Section 2: True or False",
      question: "A scientific paper concludes immediately after the Discussion without any other lists.",
      options: ["True", "False"],
      correct: "False",
      explanation: "The Discussion is followed by a brief Conclusion, Acknowledgments, and References."
    },
    {
      section: "Section 2: True or False",
      question: "References help readers find more details and validate the study's background.",
      options: ["True", "False"],
      correct: "True",
      explanation: "The References list validates the study's background and helps readers find further details."
    }
  ]
];
