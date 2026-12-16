// Перенос висячих слов
function nmTextWalkerRun() {
    const textElements = document.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6, li, dt, dd, a, label');
    const prepositions = ['в', 'без', 'до', 'из', 'к', 'на', 'по', 'о', 'от', 'перед', 'при', 'через', 'для', 'с', 'у', 'и', 'а', 'но', 'да', 'или', 'либо', 'что', 'чтобы', 'как', 'когда', 'если', 'вы', 'за'];

    textElements.forEach((element) => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) {
            textNodes.push(walker.currentNode);
        }

        textNodes.forEach((textNode) => {
            let text = textNode.nodeValue;

            text = text.replace(/(^|\s)([а-яё]{1,2})\s/gi, (match, prefix, word) => {
                if (prepositions.includes(word.toLowerCase())) {
                    return prefix + word + '\u00A0';
                }
                return match;
            });

            textNode.nodeValue = text;
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', nmTextWalkerRun);
} else {
    nmTextWalkerRun();
}