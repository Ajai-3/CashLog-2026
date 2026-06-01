import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/sonner'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { FinanceHydrator } from '@/features/finance/components/FinanceHydrator'
import { AppRoutes } from '@/routes'
import { queryClient } from '@/lib/queryClient'
import { store } from '@/store'

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <FinanceHydrator />
          <AppRoutes />
          <ConfirmDialog />
          <Toaster richColors position="top-right" />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  )
}

export default App
