/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

Chart.defaults.font.family = 'Nunito';

async function getData() {
  	// Define variables to store data
  	const state = [];
  	const positive = [];

  	let positiveSum = 0;
	let hospitalizedSum = 0;
	let hospitalCounter = 0;

  	const data = await fetch('covid19.json')  // Fetch data
		.then(data => data.json())              // Convert response to a JS object
		.then(data => {
			// console.log(data);

			// Push data into the HTML table and add the rows one at a time
			for (let i = 0; i < data.length; i++) {
				state.push(data[i].state)
				positive.push(data[i].positive)
				console.log(state[i], positive[i])

				if (data[i].hospitalizedCurrently !== null) {
					hospitalizedSum += data[i].hospitalizedCurrently;
					hospitalCounter++;
				}
				positiveSum += data[i].positive;

			}

			let averagePositive = positiveSum / data.length;
			let averageHospitalized = hospitalizedSum / data.length;

			document.getElementById("averagePositive").innerHTML = `Average of Positive Cases: ${Math.round(averagePositive)}`;

			document.getElementById("averageHospitalized").innerHTML = `Average of Currently Hospitalized: ${Math.round(averageHospitalized)}`;


			const ctx = document.getElementById('covidChart');

			new Chart(ctx, {
				type: 'line',
				data: {
					labels: state,
					datasets: [{
						label: 'Positive Cases',
						data: positive,
						borderWidth: 2,

						// Area underneath the line
						fill: true,
						backgroundColor: 'rgba(54, 162, 235, 0.2)',

						// Original line
						borderColor: 'rgb(54, 162, 235)',

						// Data points
						pointBackgroundColor: 'rgb(54, 162, 235)',
						pointBorderColor: 'rgb(54, 162, 235)',
						pointRadius: 3
					}]
				},
				options: {
					maintainAspectRatio: true,
					plugins: {
						title: {
							display: true,
							text: 'COVID-19 Cases by State/Territory',
							font: {
								size: 24,
								family: 'Nunito',
								weight: 'bold'
							},
							color: 'black'
						}
					},
					font: {
						family: 'Nunito'
					},
					scales: {
						y: {
							beginAtZero: true
						}
					},
					layout: {
						padding: {
							left: 10
						}
					}
				}
			});
		})
}

getData();