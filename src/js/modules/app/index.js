import { Api } from '../api'
import { Feed } from '../feed'

export class App {
    constructor() {
        this.loading = false
        this.el = document.createElement('div')
        this.el.className = 'app'
        this.feed = new Feed(this.load.bind(this))

        this.load()
        this.el.appendChild(this.feed.el)
    }

    async load() {
        if (this.loading) return

        this.loading = true

        await Api.fetchVideos()
            .then(r => {
                this.feed.append(...r)
            })

        this.loading = false
    }
}
