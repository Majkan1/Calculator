function appendToDisplay(value) {
	document.getElementById('display').value += value;
}

function clearDisplay() {
	document.getElementById('display').value = '';
}

function backspace() {
	var display = document.getElementById('display');
	display.value = display.value.slice(0, -1);
}

function calculate() {
	var display = document.getElementById('display');
	try {
		display.value = eval(display.value);
	} catch (e) {
		display.value = 'Error';
	}
}

window.appendToDisplay = appendToDisplay;
window.clearDisplay = clearDisplay;
window.backspace = backspace;
window.calculate = calculate;
