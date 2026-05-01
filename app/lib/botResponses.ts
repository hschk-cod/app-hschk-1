export type ConversationStep =
  | 'get_name'
  | 'get_service'
  | 'get_datetime'
  | 'confirming'
  | 'done'

export interface ConversationState {
  step: ConversationStep
  name?: string
  service?: string
  datetime?: string
}

const SERVICES = [
  'Clínico Geral',
  'Cardiologia',
  'Dermatologia',
  'Ortopedia',
  'Ginecologia',
  'Pediatria',
]

const SLOTS = `📅 *Segunda, 05/05*  —  09:00 · 10:30 · 14:00
📅 *Terça, 06/05*  —  08:30 · 11:00 · 15:30
📅 *Quarta, 07/05*  —  09:00 · 13:00 · 16:00`

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

function matchService(input: string): string {
  const lower = input.toLowerCase()
  return (
    SERVICES.find((s) => lower.includes(s.toLowerCase().split(' ')[0])) ??
    'Clínico Geral'
  )
}

export function getBotResponse(
  userInput: string,
  state: ConversationState
): { response: string; nextState: ConversationState } {
  const input = userInput.trim()

  switch (state.step) {
    case 'get_name': {
      const name = capitalize(input.split(' ')[0])
      return {
        response: `Prazer em te conhecer, *${name}*! 😊\n\nQue tipo de consulta você precisa? Temos as seguintes especialidades:\n\n• Clínico Geral\n• Cardiologia\n• Dermatologia\n• Ortopedia\n• Ginecologia\n• Pediatria\n\nDigite a especialidade desejada.`,
        nextState: { ...state, step: 'get_service', name },
      }
    }

    case 'get_service': {
      const service = matchService(input)
      return {
        response: `Ótima escolha! 📋 Aqui estão os horários disponíveis para *${service}*:\n\n${SLOTS}\n\nQual data e horário você prefere?`,
        nextState: { ...state, step: 'get_datetime', service },
      }
    }

    case 'get_datetime': {
      return {
        response: `Perfeito! Veja o resumo do agendamento:\n\n👤 *Paciente:* ${state.name}\n🏥 *Especialidade:* ${state.service}\n📅 *Data/Hora:* ${input}\n\nConfirma o agendamento? Responda *sim* para confirmar ou *não* para escolher outro horário.`,
        nextState: { ...state, step: 'confirming', datetime: input },
      }
    }

    case 'confirming': {
      const confirmed = /^(sim|s|confirmar|ok|yes|confirmo|quero)$/i.test(
        input.toLowerCase()
      )
      if (confirmed) {
        return {
          response: `✅ *Consulta confirmada com sucesso!*\n\n👤 Paciente: ${state.name}\n🏥 Especialidade: ${state.service}\n📅 Data/Hora: ${state.datetime}\n\nVocê receberá uma confirmação por SMS. Para cancelar ou remarcar, ligue: *(11) 1234-5678*.\n\nCuide-se bem! 💙`,
          nextState: { ...state, step: 'done' },
        }
      }
      return {
        response: `Sem problema! Vamos escolher outro horário. 😊\n\n${SLOTS}\n\nQual você prefere?`,
        nextState: { ...state, step: 'get_datetime' },
      }
    }

    case 'done': {
      return {
        response: `Sua consulta já está agendada! 😊 Posso ajudar com mais alguma coisa?`,
        nextState: state,
      }
    }
  }
}
