import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { WeatherProvider } from './Context/Weathercontext.jsx'
import { Provider } from 'react-redux'
import { store } from './Redux/Store.jsx'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <WeatherProvider>
          <App />
        </WeatherProvider>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
)
