document.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();
    if (user.role !== 'candidate') {
        csAlert('Unauthorized Access', 'Redirecting to login.', 'warning').then(() => logout());
        return;
    }

    document.getElementById('greeting').innerText = `Welcome, ${user.name}`;

    const card = document.getElementById('assessment-card');

    let trackName = 'Full Stack Engineering';
    if (user.track === 'frontend') trackName = 'Frontend Development';
    if (user.track === 'backend') trackName = 'Backend Development';

    if (user.status === 'completed') {
        const guidelinesEl = document.getElementById('guidelines-section');
        if (guidelinesEl) guidelinesEl.style.display = 'none';
        card.classList.add('completed-card');
        card.innerHTML = `
            <h3>Assessment Completed</h3>
            <div class="badge completed">Track: ${trackName}</div>
            <p class="assessment-desc">Your submission has been recorded and sent to the hiring team for review.</p>
            <div class="submitted-banner">
                <span class="submitted-check" aria-hidden="true">✓</span>
                <span>Already Submitted</span>
            </div>
        `;
    } else {
        card.innerHTML = `
            <h3>Acme Corp Assessment</h3>
            <div class="badge">Track: ${trackName}</div>
            <p class="assessment-desc">You will be evaluated on the ${trackName} track assigned by HR. Ensure you have a stable internet connection before starting.</p>
            <button type="button" class="btn-start-hero" onclick="confirmStartAssessment('${trackName}')">Start Assessment</button>
        `;
    }
});

function confirmStartAssessment(trackName) {
    csConfirm({
        title: 'Warning: Start Proctored Assessment?',
        text: `Once you start the ${trackName} assessment, the 120-minute countdown cannot be paused. Tab-switching, clipboard activity, and Prompt Guard monitoring will begin immediately.`,
        confirmText: 'Start Assessment Now',
        cancelText: 'Cancel',
        icon: 'warning',
        danger: true
    }).then((confirmed) => {
        if (confirmed) {
            window.location.href = 'session-eval.html';
        }
    });
}
