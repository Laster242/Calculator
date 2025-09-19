const resultElement = document.getElementById('result')
console.log(resultElement)
const btnAdd = document.getElementById('btnAdd')
const minusBtn = document.getElementById('btnSubtract')
const btn1 = document.getElementById('btn1')
const btn2 = document.getElementById('btn2')
const btnCalculate = document.getElementById('btnCalculate')

const sum = Number(num1.value) + Number(num2.value)
resultElement.textContent = sum
const sum2 = Number(num1.value) / Number(num2.value)
resultElement.textContent = sum
btnAdd.onclick = function () {
	action = '+'
}
minusBtn.onclick = function () {
	action = '-'
}
btn1.onclick = function () {
	action = '*'
}
btn2.onclick = function () {
	action = '/'
}
btnCalculate.onclick = function () {
	if (action == '+') {
		const sum = Number(num1.value) + Number(num2.value)
		resultElement.textContent = sum
	}
	if (action == '-') {
		const sum = Number(num1.value) - Number(num2.value)
		resultElement.textContent = sum
	}
	if (action == '*') {
		const sum = Number(num1.value) * Number(num2.value)
		resultElement.textContent = sum
	}
	if (action == '/') {
		const sum = Number(num1.value) / Number(num2.value)
		resultElement.textContent = sum
	}
}
