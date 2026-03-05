
async function loadData(pageType) {
    const response = await fetch('data.json');
    const data = await response.json();
    const records = data[pageType];
    const container = document.getElementById("records");
    container.innerHTML = "";

    const grouped = {};
    records.forEach(r => {
        if (!grouped[r.Show]) grouped[r.Show] = [];
        grouped[r.Show].push(r);
    });

    Object.keys(grouped).sort().forEach(show => {
        const groupDiv = document.createElement("div");
        const title = document.createElement("div");
        title.className = "collapsible";
        title.textContent = show + " (" + grouped[show].length + ")";
        groupDiv.appendChild(title);

        const content = document.createElement("div");
        content.className = "content";

        grouped[show].forEach(r => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <div><strong>Date:</strong> ${r.Date}</div>
                <div><strong>City:</strong> ${r.City}</div>
                <div><strong>Venue:</strong> ${r.Venue}</div>
                <div><strong>Cast:</strong> ${r.Cast}</div>
                <div><strong>Master:</strong> ${r.Master}</div>
                <div><strong>Format:</strong> ${r["Audio / Video"]}</div>
                <div><strong>Release Format:</strong> ${r["Release Format"]}</div>
                <div><strong>Amount Recorded:</strong> ${r["Amount Recorded"]}</div>
                <div><strong>Notes:</strong> ${r.Notes}</div>
            `;
            content.appendChild(card);
        });

        title.addEventListener("click", () => {
            content.style.display = content.style.display === "block" ? "none" : "block";
        });

        groupDiv.appendChild(content);
        container.appendChild(groupDiv);
    });
}

function searchRecords() {
    const input = document.getElementById("search").value.toLowerCase();
    document.querySelectorAll(".card").forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(input) ? "block" : "none";
    });
}
