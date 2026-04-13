import { FeedPlayer } from './player'

export class Feed {
    constructor(onLoadMore) {
        this.index = 0
        this.onLoadMore = onLoadMore

        this.pool = [
            new FeedPlayer(),
            new FeedPlayer(),
            new FeedPlayer(),
        ]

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
                        this.index = newIndex
                        this.render()
                    }
                }
            }
        }, {
            threshold: 0.55,
        })

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pool.forEach(p => p.pause())
            }
            else {
                this.render()
            }
        })

        this.render()
    }

    append(...urls) {
        this.videoUrls.push(...urls)
        this.render()
    }

    render() {
        const totalSlots = this.videoUrls.length + 1

        // желаемые слоты в DOM
        const start = Math.max(0, this.index - 1)
        const end = Math.min(totalSlots - 1, this.index + 1)

        const before = start
        const after = Math.max(0, totalSlots - 1 - end)

        this.prevPlaceholder.style.setProperty('--count', before)
        this.nextPlaceholder.style.setProperty('--count', after)

        this.observer.disconnect()

        // убрать лишние с начала
        while (this.list.firstChild && Number(this.list.firstChild.dataset.index) < start) {
            this.list.removeChild(this.list.firstChild)
        }

        // убрать лишние с конца
        while (this.list.lastChild && Number(this.list.lastChild.dataset.index) > end) {
            this.list.removeChild(this.list.lastChild)
        }

        // добавить недостающий сверху
        if (!this.list.firstChild || Number(this.list.firstChild.dataset.index) > start) {
            const free = this.pool.find(p => !this.list.contains(p.el))
            free.el.dataset.index = start
            this.list.prepend(free.el)
        }

        // добавить недостающий снизу
        if (end > start && (!this.list.lastChild || Number(this.list.lastChild.dataset.index) < end)) {
            const free = this.pool.find(p => !this.list.contains(p.el))
            free.el.dataset.index = end
            this.list.appendChild(free.el)
        }

        // src, play/pause, observer
        for (const child of this.list.children) {
            const index = Number(child.dataset.index)
            const player = this.pool.find(p => p.el === child)
            const src = this.videoUrls[index]

            if (player.src !== src) {
                player.setSrc(src)
            }

            if (index === this.index) {
                player.play()
            }
            else {
                player.pause()
            }

            this.observer.observe(child)
        }

        if (this.index >= totalSlots - 2) {
            this.onLoadMore()
        }
    }
}
