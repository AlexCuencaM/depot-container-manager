import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ExampleContext } from './state/Example/ExampleContext'
import { DynamicTheme } from './ui/Themes/DynamicTheme'
import { AuthContext } from './state/Auth/Authcontext'
import { RouterProvider } from 'react-router-dom'
import { AppRouter } from './routers/AppRouter'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthContext>    
        <ExampleContext>
            <DynamicTheme>
                <RouterProvider router={AppRouter} />
            </DynamicTheme>
        </ExampleContext>
    </AuthContext>
  </StrictMode>,
)
