export type TransactionType = 'EINNAHME' | 'AUSGABE'

export interface Transaction {
  id: number
  typ: TransactionType
  kategorie: string
  betrag: number
  notiz: string
  datum: string
}