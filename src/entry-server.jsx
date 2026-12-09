// Usado só no build: gera o HTML de cada página para o Google ler sem depender de JavaScript.
import { renderToString } from 'react-dom/server'
import App, { ROUTES } from './App.jsx'
import { SERVICES } from './data/services'
import { HOME_FAQ } from './data/content'
import { PROJECTS } from './data/projects'
import { CONTACT } from './config'

export { ROUTES, SERVICES, HOME_FAQ, PROJECTS, CONTACT }

export function render(path = '/') {
  return renderToString(<App path={path} />)
}
