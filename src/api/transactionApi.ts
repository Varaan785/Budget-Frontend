import axios from "axios"
import type { Transaction } from "../pages/Dashboard/types"

export type CreateTransactionRequest = Omit<Transaction, "id">

export const api = axios.create({
  baseURL: "http://localhost:8080",
})

export const getTransactions = async (): Promise<Transaction[]> => {
  const response = await api.get<Transaction[]>("/transaktionen")
  return response.data
}

export const createTransaction = async (
  transaction: CreateTransactionRequest,
): Promise<Transaction> => {
  const response = await api.post<Transaction>("/transaktionen", transaction)
  return response.data
}

export const deleteTransaction = async (id: number): Promise<void> => {
  await api.delete(`/transaktionen/${id}`)
}
