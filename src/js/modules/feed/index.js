import { FeedPlayer } from './player'

export class Feed {
    constructor(onLoadMore) {
        this.index = 0
        this.prevIndex = null
        this.players = new Map()
        this.onLoadMore = onLoadMore

        this.videoUrls = []

        this.el = document.createElement('div')
        this.el.className = 'feed'

        this.prevPlaceholder = document.createElement('div')
        this.prevPlaceholder.className = 'feed__placeholder'
        this.nextPlaceholder = document.createElement('div')
        this.nextPlaceholder.className = 'feed__placeholder'

        this.list = document.createElement('div')
        this.list.className = 'feed__list'

        this.el.appendChild(this.prevPlaceholder)
        this.el.appendChild(this.list)
        this.el.appendChild(this.nextPlaceholder)

        this.observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const newIndex = Number(entry.target.dataset.index)
                    if (this.index !== newIndex) {
                        this.prevIndex = this.index
                        this.index = newIndex
                        this.render()
                    }
                }
            }
        }, {
            threshold: 0.55,
        })
    }

    append(...urls) {
        this.videoUrls.push(...urls)
        this.render()
    }

    createPlayer(videoIndex) {
        if (this.players.has(videoIndex)) {
            return this.players.get(videoIndex)
        }
        const player = new FeedPlayer()
        player.setSrc(this.videoUrls[videoIndex])
        player.el.dataset.index = videoIndex
        this.players.set(videoIndex, player)
        return player
    }

    removePlayer(el) {
        const index = Number(el.dataset.index)
        const player = this.players.get(index)
        if (player) player.destroy()
        this.players.delete(index)
        el.remove()
    }

    render() {
        const before = Math.max(0, this.index - 1)
        const after = Math.max(0, this.videoUrls.length - this.index - 2)

        this.prevPlaceholder.style.setProperty('--count', before)
        this.nextPlaceholder.style.setProperty('--count', after)

        this.observer.disconnect()

        const diff = this.index - this.prevIndex

        if (this.prevIndex === null) {
            const player0 = this.createPlayer(0)
            const player1 = this.createPlayer(1)
            this.list.append(player0.el, player1.el)
        }
        else if (diff === 1) {
            if (this.list.children.length === 3) {
                this.removePlayer(this.list.firstChild)
            }

            const nextIndex = this.index + 1
            if (this.videoUrls[nextIndex]) {
                const player = this.createPlayer(nextIndex)
                this.list.appendChild(player.el)
            }
        }
        else if (diff === -1) {
            if (this.list.children.length === 3) {
                this.removePlayer(this.list.lastChild)
            }

            const prevIndex = this.index - 1
            if (this.videoUrls[prevIndex]) {
                const player = this.createPlayer(prevIndex)
                this.list.prepend(player.el)
            }
        }

        for (const [videoIndex, player] of this.players) {
            if (videoIndex === this.index) {
                player.play()
            }
            else {
                player.pause()
            }
        }

        for (const child of this.list.children) {
            this.observer.observe(child)
        }

        if (this.index >= this.videoUrls.length - 2) {
            this.onLoadMore()
        }
    }
}
