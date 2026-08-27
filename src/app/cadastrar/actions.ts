'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function criarMembroPublico(formData: FormData) {
  const supabase = await createClient()

  const nome = formData.get('nome') as string
  const email = formData.get('email') as string
  const telefone = formData.get('telefone') as string
  const senha = formData.get('senha') as string
  
  const isBatizado = formData.get('is_batizado') as string
  const dataBatismoRaw = formData.get('data_batismo') as string
  const dataBatismo = isBatizado === 'sim' && dataBatismoRaw ? dataBatismoRaw : null

  const cargo = 'Membro'
  const status = 'Ativo'

  // Cria o usuário na tabela auth.users do Supabase
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password: senha,
  })

  if (authError || !authData.user) {
    console.error('Erro no Supabase Auth:', authError)
    throw new Error('Falha ao criar conta de usuário')
  }

  // Insere o perfil na tabela membros (sem a senha)
  const { error: dbError } = await supabase
    .from('membros')
    .insert([
      {
        id: authData.user.id,
        nome,
        email,
        telefone,
        cargo,
        status,
        data_admissao: new Date().toISOString(),
        data_batismo: dataBatismo
      }
    ])

  if (dbError) {
    console.error('Erro ao salvar membro:', dbError)
    throw new Error('Falha ao salvar dados do perfil')
  }

  redirect('/')
}
