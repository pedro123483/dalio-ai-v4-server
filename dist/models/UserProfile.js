export var OnboardingStep;
(function (OnboardingStep) {
    OnboardingStep[OnboardingStep["NOT_STARTED"] = 0] = "NOT_STARTED";
    OnboardingStep[OnboardingStep["AGE"] = 1] = "AGE";
    OnboardingStep[OnboardingStep["RISK_TOLERANCE"] = 2] = "RISK_TOLERANCE";
    OnboardingStep[OnboardingStep["GOALS"] = 3] = "GOALS";
    OnboardingStep[OnboardingStep["INCOME_RANGE"] = 4] = "INCOME_RANGE";
    OnboardingStep[OnboardingStep["EXPERIENCE_LEVEL"] = 5] = "EXPERIENCE_LEVEL";
    OnboardingStep[OnboardingStep["COMPLETED"] = 6] = "COMPLETED";
})(OnboardingStep || (OnboardingStep = {}));
export const ONBOARDING_QUESTIONS = {
    1: "👋 Fala! Antes de começar a mandar as dicas de investimento, preciso te conhecer melhor!\n\n🎂 Quantos anos você tem?",
    2: "🎲 Beleza! Agora me conta: você curte risco alto tipo cripto, ou prefere algo mais chill?\n\nEscolha uma opção:\n• Conservador\n• Moderado\n• Agressivo",
    3: "🎯 Show! Quais são seus goals com a grana?\n\nExemplos: comprar um PS5, viajar pro exterior, guardar pra casa própria...\n\n💡 Liste até 3 objetivos separados por vírgula!",
    4: "💰 Qual sua faixa de renda mensal?\n\nEscolha uma opção:\n• Até R$1k\n• R$1k-3k\n• R$3k-5k\n• Acima de R$5k\n\n(É só pra te dar dicas que cabem no seu bolso!)",
    5: "📈 Por último: você já manja de investimentos?\n\nEscolha uma opção:\n• Iniciante total\n• Já mexi em apps tipo Nubank\n• Sou pro com ações e cripto"
};
