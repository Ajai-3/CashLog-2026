/**
 * Seeds historical transactions for demo user try@gmail.com
 * Run: npm run seed:try-user
 */
import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDatabase } from '../src/infrastructure/database/connection.js'
import { CategoryModel } from '../src/infrastructure/database/models/category.model.js'
import { TransactionModel } from '../src/infrastructure/database/models/transaction.model.js'
import { BillModel } from '../src/infrastructure/database/models/bill.model.js'
import { GoalModel } from '../src/infrastructure/database/models/goal.model.js'

const USER_ID = '6a151322b9183ca8568c3a58'

const DEFAULT_CATEGORIES = [
  { customId: 'salary', name: 'Salary', type: 'income', color: '#22c55e', icon: 'Wallet' },
  { customId: 'freelance', name: 'Freelance', type: 'income', color: '#3b82f6', icon: 'Briefcase' },
  { customId: 'business', name: 'Business', type: 'income', color: '#8b5cf6', icon: 'Building2' },
  { customId: 'investment', name: 'Investment', type: 'income', color: '#06b6d4', icon: 'TrendingUp' },
  { customId: 'food', name: 'Food', type: 'expense', color: '#f97316', icon: 'Utensils' },
  { customId: 'transport', name: 'Transport', type: 'expense', color: '#3b82f6', icon: 'Car' },
  { customId: 'housing', name: 'Housing', type: 'expense', color: '#8b5cf6', icon: 'Home' },
  { customId: 'entertainment', name: 'Entertainment', type: 'expense', color: '#ec4899', icon: 'Gamepad2' },
  { customId: 'utilities', name: 'Utilities', type: 'expense', color: '#eab308', icon: 'Zap' },
  { customId: 'health', name: 'Health', type: 'expense', color: '#14b8a6', icon: 'Heart' },
  { customId: 'others', name: 'Others', type: 'expense', color: '#6b7280', icon: 'Tag' },
]

const INCOME_CATS = ['salary', 'freelance', 'business', 'investment']
const EXPENSE_CATS = ['food', 'transport', 'housing', 'entertainment', 'utilities', 'health', 'others']

const INCOME_TEMPLATES = [
  { cat: 'salary', desc: 'Monthly salary', base: 85000 },
  { cat: 'freelance', desc: 'Client payment', base: 12000 },
  { cat: 'business', desc: 'Business revenue', base: 8000 },
  { cat: 'investment', desc: 'Dividend / interest', base: 3500 },
]

const EXPENSE_TEMPLATES = [
  { cat: 'housing', desc: 'Rent', base: 22000 },
  { cat: 'utilities', desc: 'Electricity & internet', base: 2800 },
  { cat: 'food', desc: 'Groceries & dining', base: 8500 },
  { cat: 'transport', desc: 'Fuel & commute', base: 4200 },
  { cat: 'entertainment', desc: 'Subscriptions & outings', base: 2500 },
  { cat: 'health', desc: 'Medical & fitness', base: 1800 },
  { cat: 'others', desc: 'Miscellaneous', base: 3200 },
]

function rand(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min))
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function dateStr(year: number, month: number, day: number): string {
  return `${year}-${pad(month)}-${pad(day)}`
}

async function ensureCategories() {
  const count = await CategoryModel.countDocuments({ userId: USER_ID })
  if (count === 0) {
    await CategoryModel.insertMany(DEFAULT_CATEGORIES.map((c) => ({ ...c, userId: USER_ID })))
    console.log('Created default categories')
  }
}

function buildTransactionsForMonth(year: number, month: number) {
  const docs: {
    userId: string
    date: string
    amount: number
    categoryId: string
    description: string
    type: string
  }[] = []

  INCOME_TEMPLATES.forEach((t, i) => {
    if (t.cat === 'salary' || Math.random() > 0.45) {
      docs.push({
        userId: USER_ID,
        date: dateStr(year, month, Math.min(28, 1 + i * 3)),
        amount: rand(t.base * 0.92, t.base * 1.08),
        categoryId: t.cat,
        description: t.desc,
        type: 'income',
      })
    }
  })

  EXPENSE_TEMPLATES.forEach((t, i) => {
    const day = Math.min(28, 5 + i * 3 + rand(0, 2))
    docs.push({
      userId: USER_ID,
      date: dateStr(year, month, day),
      amount: rand(t.base * 0.85, t.base * 1.15),
      categoryId: t.cat,
      description: t.desc,
      type: 'expense',
    })
    if (Math.random() > 0.6) {
      docs.push({
        userId: USER_ID,
        date: dateStr(year, month, Math.min(28, day + 2)),
        amount: rand(200, 2500),
        categoryId: EXPENSE_CATS[rand(0, EXPENSE_CATS.length - 1)]!,
        description: 'Extra purchase',
        type: 'expense',
      })
    }
  })

  return docs
}

async function seedTransactions() {
  const all: ReturnType<typeof buildTransactionsForMonth> = []

  for (const year of [2025, 2026]) {
    const lastMonth = year === 2026 ? 5 : 12
    for (let month = 1; month <= lastMonth; month++) {
      all.push(...buildTransactionsForMonth(year, month))
    }
  }

  await TransactionModel.deleteMany({ userId: USER_ID })
  await TransactionModel.insertMany(all)
  console.log(`Inserted ${all.length} transactions (2025–May 2026)`)
}

async function seedBillsAndGoals() {
  const billCount = await BillModel.countDocuments({ userId: USER_ID })
  if (billCount === 0) {
    await BillModel.insertMany([
      {
        userId: USER_ID,
        name: 'Electricity',
        amount: 2800,
        dueDate: '2026-05-28',
        icon: 'Zap',
      },
      {
        userId: USER_ID,
        name: 'Internet',
        amount: 999,
        dueDate: '2026-06-02',
        icon: 'Wifi',
      },
      {
        userId: USER_ID,
        name: 'Rent',
        amount: 22000,
        dueDate: '2026-06-01',
        icon: 'Home',
      },
    ])
    console.log('Created sample bills')
  }

  const goalCount = await GoalModel.countDocuments({ userId: USER_ID })
  if (goalCount === 0) {
    await GoalModel.insertMany([
      {
        userId: USER_ID,
        title: 'Emergency fund',
        targetAmount: 200000,
        currentAmount: 85000,
        targetDate: '2026-12-31',
      },
      {
        userId: USER_ID,
        title: 'Vacation',
        targetAmount: 50000,
        currentAmount: 22000,
        targetDate: '2026-08-15',
      },
    ])
    console.log('Created sample goals')
  }
}

async function main() {
  const uri = process.env.MONGODB_URI
  if (!uri?.trim()) {
    console.error('MONGODB_URI is required')
    process.exit(1)
  }

  await connectDatabase(uri)
  await ensureCategories()
  await seedTransactions()
  await seedBillsAndGoals()

  console.log(`Done. User ID: ${USER_ID} (try@gmail.com)`)
  await mongoose.disconnect()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
