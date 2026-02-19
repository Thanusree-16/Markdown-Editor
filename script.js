const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

// Live preview
editor.addEventListener("input", () => {
    const markdownText = editor.value;
    preview.innerHTML = marked.parse(markdownText);
});

// Default text
editor.value = "# Welcome\n\nType **Markdown** here!";
preview.innerHTML = marked.parse(editor.value);

// Download as PDF
function downloadPDF() {
    const element = document.getElementById("preview");

    html2pdf()
        .from(element)
        .save("markdown.pdf");
}
