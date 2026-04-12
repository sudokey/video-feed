export class Player {
    constructor(videoUrl) {
        this.src = videoUrl

        this.el = document.createElement('div')
        this.el.className = 'card'

        this.inner = document.createElement('div')
        this.inner.className = 'player'

        this.video = document.createElement('video')
        this.video.className = 'player__video'

        this.video.muted = true
        this.video.loop = true
        this.video.playsInline = true
        this.video.src = this.src

        this.inner.appendChild(this.video)
        this.el.appendChild(this.inner)
    }

    play() {
        this.video.play()
    }

    pause() {
        this.video.pause()
    }
}
