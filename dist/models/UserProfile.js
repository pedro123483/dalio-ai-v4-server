export var OnboardingStep;
(function (OnboardingStep) {
    OnboardingStep[OnboardingStep["NOT_STARTED"] = 0] = "NOT_STARTED";
    OnboardingStep[OnboardingStep["AGE"] = 1] = "AGE";
    OnboardingStep[OnboardingStep["RISK_TOLERANCE"] = 2] = "RISK_TOLERANCE";
    OnboardingStep[OnboardingStep["GOALS"] = 3] = "GOALS";
    OnboardingStep[OnboardingStep["INCOME_RANGE"] = 4] = "INCOME_RANGE";
    OnboardingStep[OnboardingStep["EXPERIENCE_LEVEL"] = 5] = "EXPERIENCE_LEVEL";
    OnboardingStep[OnboardingStep["COMMUNICATION_STYLE"] = 6] = "COMMUNICATION_STYLE";
    OnboardingStep[OnboardingStep["CONTENT_FORMAT"] = 7] = "CONTENT_FORMAT";
    OnboardingStep[OnboardingStep["ENGAGEMENT_FREQUENCY"] = 8] = "ENGAGEMENT_FREQUENCY";
    OnboardingStep[OnboardingStep["INTEREST_TOPICS"] = 9] = "INTEREST_TOPICS";
    OnboardingStep[OnboardingStep["LEARNING_STYLE"] = 10] = "LEARNING_STYLE";
    OnboardingStep[OnboardingStep["COMPLETED"] = 11] = "COMPLETED";
})(OnboardingStep || (OnboardingStep = {}));
export const ONBOARDING_QUESTIONS = [
    {
        step: OnboardingStep.AGE,
        key: 'age',
        type: 'number',
        question: "👋 Fala! Antes de começar a mandar as dicas de investimento, preciso te conhecer melhor!\n\n🎂 Quantos anos você tem?"
    },
    {
        step: OnboardingStep.RISK_TOLERANCE,
        key: 'risk_tolerance',
        type: 'single_choice',
        options: ['Conservador', 'Moderado', 'Agressivo'],
        question: "🎲 Beleza! Agora me conta: você curte risco alto tipo cripto, ou prefere algo mais chill?\n\nEscolha uma opção: Conservador, Moderado ou Agressivo."
    },
    {
        step: OnboardingStep.GOALS,
        key: 'goals',
        type: 'list',
        maxItems: 3,
        question: "🎯 Show! Quais são seus goals com a grana?\n\nExemplos: comprar um PS5, viajar pro exterior, guardar pra casa própria...\n\n💡 Liste até 3 objetivos separados por vírgula!"
    },
    {
        step: OnboardingStep.INCOME_RANGE,
        key: 'income_range',
        type: 'single_choice',
        options: ['Até R$1k', 'R$1k-3k', 'R$3k-5k', 'Acima de R$5k'],
        question: "💰 Qual sua faixa de renda mensal?\n\nEscolha uma opção: Até R$1k, R$1k-3k, R$3k-5k ou Acima de R$5k."
    },
    {
        step: OnboardingStep.EXPERIENCE_LEVEL,
        key: 'experience_level',
        type: 'single_choice',
        options: ['Iniciante total', 'Já mexi em apps tipo Nubank', 'Sou pro com ações e cripto'],
        question: "📈 Me conta: você já manja de investimentos?\n\nEscolha uma opção: Iniciante total, Já mexi em apps tipo Nubank ou Sou pro com ações e cripto."
    },
    {
        step: OnboardingStep.COMMUNICATION_STYLE,
        key: 'communication_style',
        type: 'single_choice',
        options: ['Amigão que puxa papo', 'Mentor calmo e organizado', 'Coach motivador', 'Geek empolgado por tecnologia'],
        question: "🗣️ Qual vibe de conversa você curte?\n\nEscolha entre: Amigão que puxa papo, Mentor calmo e organizado, Coach motivador ou Geek empolgado por tecnologia."
    },
    {
        step: OnboardingStep.CONTENT_FORMAT,
        key: 'content_format_preference',
        type: 'single_choice',
        options: ['Mensagens curtas', 'Passo a passo detalhado', 'Áudio explicativo', 'Resumo com links para estudar depois'],
        question: "📦 Como você prefere receber as respostas?\n\nEscolha: Mensagens curtas, Passo a passo detalhado, Áudio explicativo ou Resumo com links."
    },
    {
        step: OnboardingStep.ENGAGEMENT_FREQUENCY,
        key: 'engagement_frequency',
        type: 'single_choice',
        options: ['Diariamente', 'Algumas vezes na semana', 'Só quando eu chamar', 'Quero lembretes quando algo importante acontecer'],
        question: "⏱️ Qual ritmo de contato funciona melhor pra você?"
    },
    {
        step: OnboardingStep.INTEREST_TOPICS,
        key: 'interest_tags',
        type: 'multi_choice',
        maxItems: 4,
        options: ['Renda fixa', 'Ações Brasil', 'ETFs globais', 'Criptomoedas', 'ESG e impacto', 'Finanças do dia a dia', 'Planejamento para estudar fora', 'Ganhar renda extra'],
        question: "🎯 Quais temas mais te interessam? Pode escolher até 4!"
    },
    {
        step: OnboardingStep.LEARNING_STYLE,
        key: 'learning_style',
        type: 'single_choice',
        options: ['Aprendo melhor com exemplos reais', 'Prefiro referências e fontes', 'Curto planilhas e números', 'Quero desafios e missões semanais'],
        question: "🧠 Como você aprende melhor? Me conta o estilo que mais funciona contigo."
    }
];
