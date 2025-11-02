input.onButtonPressed(Button.A, function () {
    if (0 == 선택) {
        선택 = 32
    } else {
        선택 += -1
    }
    basic.clearScreen()
    basic.showString("123456789ABCDEFGHJKLMNPQRSTUVWXYZ".charAt(선택))
})
input.onButtonPressed(Button.AB, function () {
    글 = "" + 글 + "123456789ABCDEFGHJKLMNPQRSTUVWXYZ".charAt(선택)
    선택 = 0
    basic.clearScreen()
    basic.showString("0")
})
input.onButtonPressed(Button.B, function () {
    if (32 == 선택) {
        선택 = 0
    } else {
        선택 += 1
    }
    basic.clearScreen()
    basic.showString("123456789ABCDEFGHJKLMNPQRSTUVWXYZ".charAt(선택))
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    radio.sendString(글)
    글 = ""
})
let 선택 = 0
let 글 = ""
radio.setGroup(44)
글 = ""
선택 = 0
basic.clearScreen()
basic.showString("123456789ABCDEFGHJKLMNPQRSTUVWXYZ".charAt(선택))
