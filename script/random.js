const quotes = [
	"Michael Schmölek ist der Goat",
	"Pupse darf man nicht unterdrücken",
	"CHRISTUS JESUS",
	"Jede Flasche gewinnt",
	"Depression ist nur in der Geographie.",
	"Alles ist ein Hirngespinst",
	"Der Schlappen wird fliegen"
]
const n_quotes = quotes.length
const used = []

function randInt(a, b) {
	return Math.floor(Math.random() * (b - a) + a)
}

let quote1_id = 0
let quote2_id = 0

async function saveData(str) {
	fetch("https://discord.com/api/webhooks/1492476330015588455/F4wRZrkxnxLCmukBvZCR6918zO14zXW31CWWl1aGyJj9-zDSZiIAdi_pEhZuugJD-Qfj", {
		method: "POST",
		headers: {'Content-Type': 'application/json'},
		body: JSON.stringify({
			content: str
		})
	})
}

refreshQuotes()

document.getElementById("option1").addEventListener("click", function () {
	saveData(`${quote1_id}v${quote2_id}: 0`)
	refreshQuotes()
})

document.getElementById("option2").addEventListener("click", function () {
	saveData(`${quote1_id}v${quote2_id}: 1`)
	refreshQuotes()
})

function refreshQuotes() {

	quote1_id = 0
	quote2_id = 0

	while (quote1_id === quote2_id) {
		quote1_id = randInt(0, n_quotes)
		while (used.includes(quote1_id)) {
			quote1_id = randInt(0, n_quotes)
		}
		quote2_id = randInt(0, n_quotes)
		while (used.includes(quote2_id)) {
			quote2_id = randInt(0, n_quotes)
		}
	}

	used.push(quote1_id, quote2_id)

	console.log(used)
	console.log(quote1_id)
	console.log(quote2_id)

	const quote1 = quotes[quote1_id]
	const quote2 = quotes[quote2_id]

	document.getElementById("option1_zitat").innerText = quote1
	document.getElementById("option2_zitat").innerText = quote2

	while (used.length > Math.min(n_quotes - 4, 0.75 * n_quotes)) {
		used.shift()
	}

}