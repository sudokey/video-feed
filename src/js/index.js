import '../css/index.scss'
import { App } from './modules/app'

const app = new App()
document.getElementById('root').appendChild(app.el)
