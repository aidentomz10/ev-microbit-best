bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.SmallDiamond)
    basic.showIcon(IconNames.Diamond)
    basic.showIcon(IconNames.Target)
    basic.showIcon(IconNames.Happy)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.Surprised)
    basic.showIcon(IconNames.Sad)
    basic.showIcon(IconNames.Confused)
    basic.showIcon(IconNames.Angry)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.Hash), function () {
    DATA = bluetooth.uartReadUntil(serial.delimiters(Delimiters.Hash))
})
let sensors = ""
let DATA = ""
bluetooth.startUartService()
basic.showLeds(`
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
    `)
basic.showIcon(IconNames.SmallSquare)
basic.showIcon(IconNames.Square)
basic.showString("Hello!")
basic.forever(function () {
    sensors = "" + input.temperature() + ":" + sonar.ping(
    DigitalPin.P15,
    DigitalPin.P14,
    PingUnit.Centimeters
    )
    if (DATA == "f") {
        basic.showArrow(ArrowNames.North)
        ContinuousServo.spin_other_way_with_speed(AnalogPin.P16, 100)
        ContinuousServo.spin_one_way_with_speed(AnalogPin.P8, 100)
    } else if (DATA == "b") {
        basic.showArrow(ArrowNames.South)
        ContinuousServo.spin_one_way_with_speed(AnalogPin.P16, 100)
        ContinuousServo.spin_other_way_with_speed(AnalogPin.P8, 100)
    } else if (DATA == "r") {
        basic.showArrow(ArrowNames.East)
        ContinuousServo.spin_other_way_with_speed(AnalogPin.P8, 100)
    } else if (DATA == "l") {
        basic.showArrow(ArrowNames.West)
        ContinuousServo.spin_one_way_with_speed(AnalogPin.P16, 100)
    } else if (DATA == "A") {
        stepperMotor.createMotor(
        DigitalPin.P12,
        DigitalPin.P11,
        DigitalPin.P11,
        DigitalPin.P11
        ).moveClockwise(15, stepUnit.Steps)
    } else if (DATA == "B") {
        stepperMotor.createMotor(
        DigitalPin.P12,
        DigitalPin.P11,
        DigitalPin.P11,
        DigitalPin.P11
        ).moveAntiClockwise(15, stepUnit.Steps)
    } else {
        stepperMotor.createMotor(
        DigitalPin.P0,
        DigitalPin.P0,
        DigitalPin.P0,
        DigitalPin.P0
        ).stopMotor()
        ContinuousServo.turn_off_motor(DigitalPin.P16)
        ContinuousServo.turn_off_motor(DigitalPin.P8)
    }
    bluetooth.uartWriteString(sensors)
})
