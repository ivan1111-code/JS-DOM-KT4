class Slider {
    constructor() {
        this.container = document.getElementById('container');
        this.line = document.querySelector('.line');
        this.circle = document.querySelector('.circle');
        this.counter = document.querySelector('.counter');
        this.button = document.querySelector('.button');
        this.selected = false;

        this.containerListener();
        this.circleListener();
        this.buttonListener();
        this.bodyListener();
    }
    circleListener() {
        this.circle.addEventListener('mousedown', (event) => {
            this.selected = true
        })
        this.circle.addEventListener('mouseup', (event) => {
            this.selected = false
        })
    }
    buttonListener() {
        this.button.addEventListener('click', (event) => {
            alert(this.counter.innerHTML)
        })
    }
    containerListener() {
        this.container.addEventListener('mouseup', (event) => {
            this.selected = false
        })
        document.body.addEventListener('mousemove', (event) => {
            if (this.selected === true) {
                const containerRect = this.container.getBoundingClientRect();
                const circleWidth = this.circle.offsetWidth;

                let newLeft = event.clientX - containerRect.left - 20;
                newLeft = Math.max(0, Math.min(newLeft, 360));
                this.circle.style.left = `${newLeft}px`;

                const maxLeft = containerRect.width - circleWidth;
                const value = (newLeft / maxLeft) * 100;
                this.counter.innerHTML = Math.round(value);
            }
        })
    }
    bodyListener() {
        document.body.addEventListener('mouseup', (event) => {
            this.selected = false
        })
    }
}
let slider = new Slider()

