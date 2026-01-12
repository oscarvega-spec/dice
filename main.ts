input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 6))
    led.plot(2, 3)
})
