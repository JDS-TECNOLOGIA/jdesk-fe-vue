export function formatCPF(value: string) {
  value = value.replace(/\D/g, '')
  value = value.replace(/(\d{3})(\d)/, '$1.$2')
  value = value.replace(/(\d{3})(\d)/, '$1.$2')
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2')
  return value
}

export function formatCelular(value: string) {
  value = value.replace(/\D/g, '') // Remove tudo que não for número

  if (value.length > 11) value = value.slice(0, 11)

  // (11) 9 1234-1234
  if (value.length > 0) value = '(' + value
  if (value.length > 3) value = value.slice(0, 3) + ') ' + value.slice(3)
  if (value.length > 6) value = value.slice(0, 6) + ' ' + value.slice(6)
  if (value.length > 11) value = value.slice(0, 11) + '-' + value.slice(11)
  if (value.length > 16) value = value.slice(0, 16)

  // Ajusta para (11) 9 1234-1234
  value = value.replace(/^(\(\d{2}\)) (\d{1}) (\d{4})(\d{0,4})$/, '($1) $2 $3-$4').replace('--', '-')

  return value.trim()
}

export function formatCNPJ(value: string) {
  value = value.replace(/\D/g, '') // Remove tudo que não for número
  value = value.slice(0, 14) // Limita a 14 dígitos
  value = value.replace(/^(\d{2})(\d)/, '$1.$2')
  value = value.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
  value = value.replace(/\.(\d{3})(\d)/, '.$1/$2')
  value = value.replace(/(\d{4})(\d)/, '$1-$2')
  return value
}

export function formatCEP(value: string) {
  value = value.replace(/\D/g, '').slice(0, 8)
  if (value.length > 5) value = value.slice(0, 5) + '-' + value.slice(5)
  return value
}

export async function buscarEndereco(cep: string) {
  const cepLimpo = cep.replace(/\D/g, '')
  if (cepLimpo.length !== 8) return null
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
    const data = await response.json()
    if (data.erro) return null
    return {
      logradouro: data.logradouro || '',
      bairro: data.bairro || '',
      cidade: data.localidade || '',
      estado: data.uf || ''
    }
  } catch {
    return null
  }
}


export function formatDateForInput(dateStr: string) {
  if (!dateStr) return ''
  // Remove o Z e os segundos, pega só yyyy-MM-ddTHH:mm
  const d = new Date(dateStr)
  // Ajuste para fuso local se necessário
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}