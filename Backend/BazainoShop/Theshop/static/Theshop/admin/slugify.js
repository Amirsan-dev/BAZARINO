document.addEventListener('DOMContentLoaded', function () {
    const pairs = [
        ['id_name', 'id_slug']
    ];

    pairs.forEach(([nameId, slugId]) => {
        const nameInput = document.getElementById(nameId);
        const slugInput = document.getElementById(slugId);

        if (!nameInput || !slugInput) return;

        let manuallyEdited = slugInput.value.trim() !== '';

        nameInput.addEventListener('input', function () {
            if (!manuallyEdited) {
                slugInput.value = nameInput.value
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[^\p{L}\p{N}-]/gu, '')
                    .replace(/-+/g, '-')
                    .replace(/^-|-$/g, '');
            }
        });

        slugInput.addEventListener('input', function () {
            manuallyEdited = slugInput.value.trim() !== '';
        });
    });
});