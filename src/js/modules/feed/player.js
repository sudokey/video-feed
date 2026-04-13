export class FeedPlayer {
    constructor() {
        this.src = null
        this.raf = null
        this.paused = false

        this.el = document.createElement('div')
        this.el.className = 'feed__item'

        this.player = document.createElement('div')
        this.player.className = 'player'

        this.video = document.createElement('video')
        this.video.className = 'player__video'
        this.video.muted = true
        this.video.loop = true
        this.video.playsInline = true
        this.video.preload = 'auto'

        this.loader = document.createElement('div')
        this.loader.className = 'player__loader'
        this.loader.textContent = 'Loading...'

        this.progress = document.createElement('div')
        this.progress.className = 'player__progress'
        this.progressBar = document.createElement('div')
        this.progressBar.className = 'player__progress-bar'
        this.progress.appendChild(this.progressBar)

        this.player.appendChild(this.video)
        this.player.appendChild(this.loader)
        this.player.appendChild(this.progress)
        this.el.appendChild(this.player)

        this.player.addEventListener('click', () => this.toggle())
    }

    setSrc(videoUrl) {
        this.src = videoUrl
        this.paused = false
        this.progressBar.style.transform = 'scaleX(0)'

        if (videoUrl) {
            this.video.src = videoUrl
            this.video.load()
            this.loader.hidden = true
        }
        else {
            this.video.removeAttribute('src')
            this.video.load()
            this.loader.hidden = false
        }
    }

    updateProgress() {
        if (this.video.duration) {
            const ratio = this.video.currentTime / this.video.duration
            this.progressBar.style.transform = `scaleX(${ratio})`
        }
        this.raf = requestAnimationFrame(() => this.updateProgress())
    }

    toggle() {
        if (!this.src) return

        if (this.paused) {
            this.paused = false
            this.video.play()
            this.updateProgress()
        }
        else {
            this.paused = true
            this.video.pause()
            cancelAnimationFrame(this.raf)
        }
    }

    play() {
        if (this.src && !this.paused) {
            this.video.play()
            this.updateProgress()
        }
    }

    pause() {
        this.video.pause()
        cancelAnimationFrame(this.raf)
    }
}
