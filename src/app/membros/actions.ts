'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function criarMembro(formData: FormData) {
  const supabase = await createClient()

  // Mapeando dados do formulário para as colunas do banco
  const nome = formData.get('nome') as string
  const email = formData.get('email') as string
  const telefone = formData.get('telefone') as string
  
  // Cargo tem Check Constraint: 'Presidente', 'Pastor', 'Lider', 'Membro', 'Visitante'
  const cargoRaw = formData.get('cargo') as string
  const cargoMap: Record<string, string> = {
    'membro': 'Membro',
    'lider': 'Lider',
    'pastor': 'Pastor',
    'administrador': 'Administrador'
  }
  const cargo = cargoMap[cargoRaw] || 'Membro'
  
  // O Status no banco agora é só: 'Ativo', 'Inativo'
  const status = 'Ativo'

  let ministerio = formData.get('ministerio') as string
  if (ministerio === '') ministerio = '' // No banco pode ser nulo/vazio, mas vamos salvar normal

  const dataAdmissaoRaw = formData.get('data_admissao') as string
  const dataAdmissao = dataAdmissaoRaw ? dataAdmissaoRaw : null

  const isBatizado = formData.get('is_batizado') as string
  const dataBatismoRaw = formData.get('data_batismo') as string
  const dataBatismo = isBatizado === 'sim' && dataBatismoRaw ? dataBatismoRaw : null

  const senha = formData.get('senha') as string

  const { error } = await supabase
    .from('membros')
    .insert([
      {
        nome,
        email,
        telefone,
        senha,
        cargo,
        status,
        ministerio,
        data_admissao: dataAdmissao,
        data_batismo: dataBatismo
      }
    ])

  if (error) {
    console.error('Erro ao salvar membro:', error)
    // Em um app real, retornaríamos um estado de erro para o frontend
    throw new Error('Falha ao salvar membro')
  }

  revalidatePath('/membros')
  redirect('/membros')
}
