export class FeedPlayer {
    constructor() {
        this.el = document.createElement('div')
        this.el.className = 'feed__item'

        this.player = document.createElement('div')
        this.player.className = 'player'

        this.video = document.createElement('video')
        this.video.className = 'player__video'
        this.video.muted = true
        this.video.loop = true
        this.video.playsInline = true

        this.player.appendChild(this.video)
        this.el.appendChild(this.player)
    }

    setSrc(videoUrl) {
        this.video.src = videoUrl
    }

    play() {
        this.video.play()
    }

    pause() {
        this.video.pause()
    }

    destroy() {
        this.el.replaceChildren()
    }
}
