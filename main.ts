basic.forever(function () {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    music.play(music.stringPlayable("D E D F D G B C ", 120), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Yes)
})
