const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

let calculation = '';

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.dataset.num;

        if (value === 'C') {
            calculation = '';
            screen.value = '';
        } else if (value === '=') {
            try {
                screen.value = eval(calculation);
                calculation = screen.value;
            } catch (error) {
                screen.value = 'Error';
                calculation = '';
            }
        } else {
            calculation += value;
            screen.value = calculation;
        }
    });
});