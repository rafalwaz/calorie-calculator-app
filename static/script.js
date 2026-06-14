document.getElementById('calorie-form').addEventListener('submit', async function (e) {
	e.preventDefault()

	const gender = document.querySelector('input[name="gender"]:checked').value
	const weight = document.getElementById('weight').value
	const height = document.getElementById('height').value
	const age = document.getElementById('age').value
	const activity = document.getElementById('activity').value

	try {
		const response = await fetch('/calculate', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				gender: gender,
				weight: weight,
				height: height,
				age: age,
				activity: activity,
			}),
		})

		if (!response.ok) {
			throw new Error('Błąd podacz obliczeń')
		}

		const data = await response.json()

		const resultsSeletcion = document.getElementById('result-section')
		resultsSeletcion.classList.remove('hidden')

		animateNumber('bmr-value', data.bmr)
		animateNumber('tdee-value', data.tdee)
		animateNumber('reduction-value', data.reduction)
		animateNumber('maintenance-value', data.maintenance)
		animateNumber('bulking-value', data.bulking)
	} catch (error) {
		alert('Wystąpił błąd:' + error.message)
	}
})

function animateNumber(elementId, targetValue) {
	const element = document.getElementById(elementId)
	let startValue = 0
	const duration = 1000
	const startTime = performance.now()

	function updateNumber(currentTime) {
		const elapsedTime = currentTime - startTime
		if (elapsedTime < duration) {
			const progress = elapsedTime / duration
			const currentValue = Math.floor(progress * targetValue)
			element.textContent = currentValue
			requestAnimationFrame(updateNumber)
		} else {
			element.textContent = targetValue
		}
	}

	requestAnimationFrame(updateNumber)
}