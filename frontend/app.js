document.getElementById('grantForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const apiKey = document.getElementById('api_key').value;
    if (!apiKey) {
        alert("Please enter a Gemini API Key to continue.");
        return;
    }

    // Capture inputs
    const payload = {
        api_key: apiKey,
        funding_priority: document.getElementById('funding_priority').value,
        researcher_name: document.getElementById('researcher_name').value,
        researcher_skills: document.getElementById('researcher_skills').value,
        project_title: document.getElementById('project_title').value,
        project_objective: document.getElementById('project_objective').value,
        project_method: document.getElementById('project_method').value,
        equipment: parseInt(document.getElementById('equipment').value) || 0,
        personnel: parseInt(document.getElementById('personnel').value) || 0,
        misc: parseInt(document.getElementById('misc').value) || 0
    };

    // UI State: Loading
    document.getElementById('grantForm').classList.add('hidden');
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('loader').classList.remove('hidden');

    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to generate proposal');
        }

        const data = await response.json();
        
        // Show Results
        document.getElementById('proposalContent').innerHTML = data.proposal_html;
        
        // Store raw markdown in a data attribute for copying
        document.getElementById('copyBtn').dataset.markdown = data.proposal_markdown;

        document.getElementById('loader').classList.add('hidden');
        document.getElementById('resultSection').classList.remove('hidden');

    } catch (error) {
        console.error('Error:', error);
        alert(`An error occurred: ${error.message}`);
        
        // Reset UI
        document.getElementById('loader').classList.add('hidden');
        document.getElementById('grantForm').classList.remove('hidden');
    }
});

// Copy to clipboard functionality
document.getElementById('copyBtn').addEventListener('click', () => {
    const md = document.getElementById('copyBtn').dataset.markdown;
    if (md) {
        navigator.clipboard.writeText(md).then(() => {
            const btn = document.getElementById('copyBtn');
            const originalText = btn.innerText;
            btn.innerText = 'Copied!';
            setTimeout(() => {
                btn.innerText = originalText;
            }, 2000);
        });
    }
});
