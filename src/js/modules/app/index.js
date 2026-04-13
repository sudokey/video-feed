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

        try {
            const urls = await Api.fetchVideos()
            this.feed.append(...urls)
        }
        catch (e) {
            console.error('Failed to load videos:', e)
        }
        finally {
            this.loading = false
        }
    }
}
