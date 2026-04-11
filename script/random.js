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

function randInt(a, b) {
	return Math.floor(Math.random() * (b - a) + a)
}

async function saveData(str) {
	fetch("https://discord.com/api/webhooks/1492476330015588455/F4wRZrkxnxLCmukBvZCR6918zO14zXW31CWWl1aGyJj9-zDSZiIAdi_pEhZuugJD-Qfj", {
		method: "POST",
		headers: {'Content-Type': 'application/json'},
		body: JSON.stringify({
			content: str
		})
	})
}

var quote1_id = 0
var quote2_id = 0

refreashQuotes()

document.getElementById("option1").addEventListener("click", function () {
	saveData(`${quote1_id}v${quote2_id}: 0`)
	refreashQuotes()
})

document.getElementById("option2").addEventListener("click", function () {
	saveData(`${quote1_id}v${quote2_id}: 1`)
	refreashQuotes()
})

function refreashQuotes() {

	quote1_id = randInt(0, n_quotes)
	quote2_id = randInt(0, n_quotes)

	while (quote1_id === quote2_id) {
		quote1_id = randInt(0, n_quotes)
		quote2_id = randInt(0, n_quotes)
	}

	const quote1 = quotes[quote1_id]
	const quote2 = quotes[quote2_id]

	document.getElementById("option1_zitat").innerText = quote1
	document.getElementById("option2_zitat").innerText = quote2

}