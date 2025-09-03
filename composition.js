class Engine {
    start() {
        console.log("Mesin Nyala");
    }
}
class GPS {
    start() {
        console.log("GPS berjalan");
    }
}

class Car {
    constructor() {
        this.engine = new Engine();
        this.GPS = new GPS();
    }
    drive(){
        this.engine.start();
        this.GPS.start();
        console.log("Mobil Melaju");
    }
}

let car = new Car();
car.drive();