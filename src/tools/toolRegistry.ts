import { jsonSchema } from 'ai';
import type { Tool } from 'ai';

const calcCompoundInterestTool: Tool<any, {
  futureValue: number;
  totalInvested: number;
  totalInterest: number;
  summary: string;
}> = {
  description: 'Calcula o valor futuro de um investimento com juros compostos mensais.',
  inputSchema: jsonSchema({
    type: 'object',
    properties: {
      principal: {
        type: 'number',
        description: 'Valor inicial investido em reais.'
      },
      monthlyRate: {
        type: 'number',
        description: 'Taxa de juros mensal em formato decimal. Ex: 0.01 representa 1% ao mês.'
      },
      months: {
        type: 'number',
        description: 'Número de meses em que o investimento ficará aplicado.'
      }
    },
    required: ['principal', 'monthlyRate', 'months']
  }),
  execute: async ({ principal, monthlyRate, months }: { principal: number; monthlyRate: number; months: number }) => {
    const futureValue = principal * Math.pow(1 + monthlyRate, months);
    const totalInvested = principal;
    const totalInterest = futureValue - totalInvested;

    return {
      futureValue: Number(futureValue.toFixed(2)),
      totalInvested: Number(totalInvested.toFixed(2)),
      totalInterest: Number(totalInterest.toFixed(2)),
      summary: `Investindo R$${principal.toFixed(2)} por ${months} meses a ${(monthlyRate * 100).toFixed(
        2
      )}% ao mês, o valor futuro estimado é de R$${futureValue.toFixed(2)}.`
    };
  }
};

const budgetPlannerTool: Tool<any, {
  essentials: number;
  lifestyle: number;
  investments: number;
  tips: string[];
}> = {
  description: 'Sugere uma divisão de orçamento mensal baseada na regra 50/30/20 com ajustes opcionais.',
  inputSchema: jsonSchema({
    type: 'object',
    properties: {
      income: {
        type: 'number',
        description: 'Renda mensal líquida disponível.'
      },
      rent: {
        type: 'number',
        description: 'Gasto mensal aproximado com moradia, se tiver.'
      },
      debts: {
        type: 'number',
        description: 'Total de parcelas ou dívidas mensais fixas.'
      }
    },
    required: ['income']
  }),
  execute: async ({ income, rent = 0, debts = 0 }: { income: number; rent?: number; debts?: number }) => {
    const essentialsBase = income * 0.5;
    const lifestyleBase = income * 0.3;

    const essentials = Number(Math.max(essentialsBase, rent + debts).toFixed(2));
    const lifestyle = Number(Math.max(lifestyleBase, income * 0.15).toFixed(2));
    const investments = Number((income - essentials - lifestyle).toFixed(2));

    const tips: string[] = [
      'Tente manter os gastos essenciais (moradia, alimentação, transporte) próximos de 50% da renda.',
      'Reserve ao menos 20% para investimentos ou construção de reserva de emergência.'
    ];

    if (debts > 0) {
      tips.push('Priorize quitar dívidas com juros altos usando parte da fatia de estilo de vida.');
    }

    if (investments < income * 0.15) {
      tips.push('Considere rever alguns gastos para aumentar o valor destinado a investimentos.');
    }

    return {
      essentials,
      lifestyle,
      investments,
      tips
    };
  }
};

const cryptoRiskPulseTool: Tool<any, {
  riskLevel: 'baixo' | 'moderado' | 'alto';
  reminder: string;
  checklist: string[];
}> = {
  description:
    'Fornece um lembrete rápido sobre riscos e boas práticas ao investir em criptoativos ou ativos voláteis.',
  inputSchema: jsonSchema({
    type: 'object',
    properties: {
      asset: {
        type: 'string',
        description: 'Nome do criptoativo ou token em análise.'
      }
    }
  }),
  execute: async ({ asset }: { asset?: string }) => {
    const normalizedAsset = asset?.toLowerCase() ?? 'criptoativos';
    const checklist = [
      'Invista apenas o que está disposto a perder.',
      'Diversifique: cripto deve ser uma parte da carteira, não tudo.',
      'Tenha uma estratégia clara de entrada e saída.',
      'Mantenha parte da carteira em ativos defensivos (renda fixa, caixa).'
    ];

    return {
      riskLevel: 'alto',
      reminder: `${normalizedAsset} podem oscilar muito em pouco tempo. Faça aportes graduais e revise sempre sua reserva de emergência antes de aumentar exposição.`,
      checklist
    };
  }
};

export const TOOL_REGISTRY: Record<string, Tool<any, any>> = {
  calc_compound_interest: calcCompoundInterestTool,
  budget_planner: budgetPlannerTool,
  crypto_risk_pulse: cryptoRiskPulseTool
};

export function buildToolset(toolNames?: string[]): Record<string, Tool<any, any>> | undefined {
  if (!toolNames || toolNames.length === 0) {
    return undefined;
  }

  return toolNames.reduce<Record<string, Tool<any, any>>>((acc, name) => {
    const toolDefinition = TOOL_REGISTRY[name];
    if (toolDefinition) {
      acc[name] = toolDefinition;
    }
    return acc;
  }, {});
}

