document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.querySelector('.awards-gallery');
    const ticker = document.querySelector('.ticker');

    // Check if the fakeWinners data exists
    if (typeof fakeWinners === 'undefined' || fakeWinners.length === 0) {
        console.error('Winner data not found or is empty.');
        return;
    }

    // Populate the main gallery of winners
    function populateGallery() {
        if (!gallery) return; // Don't run if the gallery element isn't on the page

        fakeWinners.forEach(winner => {
            const card = document.createElement('div');
            card.className = 'winner-card';

            // Format the currency amount
            const formattedAmount = winner.amount.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0
            });

            card.innerHTML = `
                <img src="${winner.image}" alt="Photo of ${winner.name}" onerror="this.style.display='none';">
                <div class="winner-card-content">
                    <h3>${winner.name}</h3>
                    <p class="amount">${formattedAmount}</p>
                    <p class="purpose">"${winner.purpose}"</p>
                    <p class="location">${winner.location}</p>
                </div>
            `;
            gallery.appendChild(card);
        });
    }

    // Populate the scrolling ticker at the bottom
    function populateTicker() {
        if (!ticker) return; // Don't run if the ticker element isn't on the page

        // Duplicate the content to ensure the ticker appears continuous
        const tickerContent = [...fakeWinners, ...fakeWinners];

        tickerContent.forEach(winner => {
            const item = document.createElement('div'); // Using div for better spacing
            item.className = 'ticker-item';

            const formattedAmount = winner.amount.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0
            });

            // A more detailed message for the ticker
            item.innerHTML = `
                <strong>${winner.name} (${winner.location})</strong> was just awarded <span class="amount">${formattedAmount}</span> for the project: <em>"${winner.purpose}"</em>
            `;
            ticker.appendChild(item);
        });
    }

    populateGallery();
    populateTicker();
});