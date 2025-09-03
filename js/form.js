document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const form = document.getElementById('claim-form');
    const formContainer = document.getElementById('form-container');
    const verificationProcess = document.getElementById('verification-process');
    const approvalMessage = document.getElementById('approval-message');
    const rejectionMessage = document.getElementById('rejection-message');
    const progressBar = document.querySelector('.progress');
    const verificationStep = document.getElementById('verification-step');
    const downloadPdfBtn = document.getElementById('download-pdf');

    // --- Event Listener for Form Submission ---
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Store form data for later use (e.g., in the PDF)
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                country: document.getElementById('country').value,
                purpose: document.getElementById('purpose-quiz').options[document.getElementById('purpose-quiz').selectedIndex].text,
                purposeDetails: document.getElementById('purpose-details').value,
            };

            // Hide form, show verification animation
            if (formContainer) formContainer.classList.add('hidden');
            if (verificationProcess) verificationProcess.classList.remove('hidden');

            runVerification(formData);
        });
    }

    // --- Functions ---

    /**
     * Simulates a multi-step verification process with a progress bar.
     * @param {object} formData - The user's submitted form data.
     */
    function runVerification(formData) {
        const steps = [
            { text: "Validating personal information...", progress: 25 },
            { text: "Cross-referencing applicant data with national database...", progress: 50 },
            { text: "Assessing purpose of grant based on eligibility criteria...", progress: 75 },
            { text: "Finalizing review...", progress: 100 }
        ];
        let currentStep = 0;

        const interval = setInterval(() => {
            if (currentStep < steps.length) {
                if (verificationStep) verificationStep.textContent = steps[currentStep].text;
                if (progressBar) progressBar.style.width = `${steps[currentStep].progress}%`;
                currentStep++;
            } else {
                clearInterval(interval);
                // Decide the outcome after the animation finishes
                setTimeout(() => decideOutcome(formData), 500);
            }
        }, 1200); // 1.2 seconds per step
    }

    /**
     * Decides if the application is approved or rejected based on the "eligibility quiz".
     * @param {object} formData - The user's submitted form data.
     */
    function decideOutcome(formData) {
        const purposeValue = document.getElementById('purpose-quiz').value;
        let approvalChance = 0.95; // Default 95% chance for positive purposes

        // "Personal Expenses" has a much lower chance of being approved
        if (purposeValue === 'personal') {
            approvalChance = 0.10; // 10% chance
        }

        const isApproved = Math.random() < approvalChance;

        if (verificationProcess) verificationProcess.classList.add('hidden');

        if (isApproved) {
            showApproval(formData);
        } else {
            if (rejectionMessage) rejectionMessage.classList.remove('hidden');
        }
    }
    
    /**
     * Displays the approval message with generated grant details.
     * @param {object} formData - The user's submitted form data.
     */
    function showApproval(formData) {
        // Generate fake grant details
        const grantId = `NCDF-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const grantAmount = Math.floor(Math.random() * (50000 - 5000 + 1)) + 5000;

        // Populate the approval message
        const grantIdEl = document.getElementById('grant-id');
        const grantAmountEl = document.getElementById('grant-amount');
        if (grantIdEl) grantIdEl.textContent = grantId;
        if (grantAmountEl) grantAmountEl.textContent = grantAmount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        
        if (approvalMessage) approvalMessage.classList.remove('hidden');
        triggerConfetti();

        // Attach event listener for the PDF download button
        if (downloadPdfBtn) {
            downloadPdfBtn.addEventListener('click', () => {
                // Check if the PDF generator function from pdf-generator.js exists
                if (typeof generateGrantPDF === 'function') {
                    generateGrantPDF({ ...formData, grantId, grantAmount });
                } else {
                    console.error('PDF generator function (generateGrantPDF) not found.');
                    alert('There was an error preparing the PDF download.');
                }
            });
        }
    }

    /**
     * Triggers a confetti animation upon approval.
     */
    function triggerConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas || typeof confetti !== 'function') return;

        const myConfetti = confetti.create(canvas, {
            resize: true,
            useWorker: true
        });

        // Fire a burst of confetti
        myConfetti({
            particleCount: 200,
            spread: 180,
            origin: { y: 0.6 }
        });
    }
});