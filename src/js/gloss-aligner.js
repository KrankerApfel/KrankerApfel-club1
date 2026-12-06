document.addEventListener('pointerover', (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const word = event.target.closest('.gloss-aligner__aligned-word');
    if (!word || word.contains(event.relatedTarget)) {
        return;
    }

    const aligner = word.closest('.gloss-aligner');
    const alignmentIndex = word.dataset.alignmentIndex;
    aligner.querySelectorAll(`.gloss-aligner__aligned-word[data-alignment-index="${alignmentIndex}"]`)
        .forEach((alignedWord) => alignedWord.classList.add('is-highlighted'));
});

document.addEventListener('pointerout', (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const word = event.target.closest('.gloss-aligner__aligned-word');
    if (!word || word.contains(event.relatedTarget)) {
        return;
    }

    const aligner = word.closest('.gloss-aligner');
    const alignmentIndex = word.dataset.alignmentIndex;
    aligner.querySelectorAll(`.gloss-aligner__aligned-word[data-alignment-index="${alignmentIndex}"]`)
        .forEach((alignedWord) => alignedWord.classList.remove('is-highlighted'));
});
