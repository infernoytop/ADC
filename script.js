document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('experiments-container');

    // Generate HTML for each experiment
    experiments.forEach((exp, index) => {
        // Create the card container
        const card = document.createElement('div');
        card.className = 'experiment-card';
        card.id = `experiment-${exp.id}`;

        // Create the header (clickable part)
        const header = document.createElement('div');
        header.className = 'experiment-header';
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', 'false');

        const titleWrapper = document.createElement('div');
        titleWrapper.className = 'experiment-title';

        const icon = document.createElement('div');
        icon.className = 'experiment-icon';
        icon.textContent = exp.id;

        const titleText = document.createElement('span');
        titleText.textContent = exp.aim;

        titleWrapper.appendChild(icon);
        titleWrapper.appendChild(titleText);

        const toggleIcon = document.createElement('div');
        toggleIcon.className = 'toggle-icon';

        header.appendChild(titleWrapper);
        header.appendChild(toggleIcon);

        // Create the content area (collapsible part)
        const content = document.createElement('div');
        content.className = 'experiment-content';

        const codeWrapper = document.createElement('div');
        codeWrapper.className = 'code-wrapper';

        // Copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigator.clipboard.writeText(exp.code).then(() => {
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy';
                }, 2000);
            });
        });

        // Code block using Prism.js formatting
        const pre = document.createElement('pre');
        pre.className = `language-${exp.language} line-numbers`;
        
        const code = document.createElement('code');
        code.className = `language-${exp.language}`;
        code.textContent = exp.code; // Use textContent to properly escape HTML

        pre.appendChild(code);
        codeWrapper.appendChild(copyBtn);
        codeWrapper.appendChild(pre);
        content.appendChild(codeWrapper);

        // Assemble the card
        card.appendChild(header);
        card.appendChild(content);

        // Add accordion functionality
        header.addEventListener('click', () => {
            const isActive = card.classList.contains('active');
            
            // Optional: Close other accordions
            document.querySelectorAll('.experiment-card').forEach(c => {
                c.classList.remove('active');
                c.querySelector('.experiment-content').style.maxHeight = null;
            });

            if (!isActive) {
                card.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });

        container.appendChild(card);
    });

    // Run Prism.js to highlight the dynamically added code
    if (window.Prism) {
        Prism.highlightAll();
    }
});
