/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

// Define Nunito font
Chart.defaults.font.family = 'Nunito';

async function getData() {
  	// Define variables to store data
  	const state = [];
  	const positive = [];

	// Initialize variables for calculating average cases and average hospitalized
  	let positiveSum = 0;
	let hospitalizedSum = 0;

  	const data = await fetch('covid19.json')  // Fetch data
		.then(data => data.json())              // Convert response to a JS object
		.then(data => {
			// console.log(data);

			// Push data into the HTML table and add the rows one at a time
			for (let i = 0; i < data.length; i++) {
				state.push(data[i].state)
				positive.push(data[i].positive)
				console.log(state[i], positive[i])

				// if the hospitalizedCurrently value is not null, add it to the sum
				if (data[i].hospitalizedCurrently !== null) {
					hospitalizedSum += data[i].hospitalizedCurrently;
				}
				// add the positive value to the sum
				positiveSum += data[i].positive;

			}

			// calcualte averages
			let averagePositive = positiveSum / data.length;
			let averageHospitalized = hospitalizedSum / data.length;

			// write the rounded averages on the site
			document.getElementById("averagePositive").innerHTML = `Average of Positive Cases: ${Math.round(averagePositive)}`;
			document.getElementById("averageHospitalized").innerHTML = `Average of Currently Hospitalized: ${Math.round(averageHospitalized)}`;

			// get the chart canvas element
			const ctx = document.getElementById('covidChart');

			// define the chart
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
						x: {
							title: {
								display: true,
								text: 'State/Territory',
								font: {
									size: 16,
									weight: 'bold'
								}
							}
						},
						y: {
							beginAtZero: true,
							title: {
								display: true,
								text: 'Number of Positive Cases',
								font: {
									size: 16,
									weight: 'bold'
								}
							}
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