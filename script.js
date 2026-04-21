// Générateur Automatique d'Ebook chez Marc

class EbookGenerator {
    constructor() {
        this.initializeEventListeners();
        this.currentEbook = null;
    }

    initializeEventListeners() {
        const form = document.getElementById('ebookForm');
        const downloadBtn = document.getElementById('downloadBtn');
        const downloadCoverBtn = document.getElementById('downloadCoverBtn');
        const previewBtn = document.getElementById('previewBtn');

        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        downloadBtn.addEventListener('click', () => this.downloadEbook());
        downloadCoverBtn.addEventListener('click', () => this.downloadCover());
        previewBtn.addEventListener('click', () => this.previewEbook());
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        const title = document.getElementById('ebookTitle').value.trim();
        const category = document.getElementById('ebookCategory').value;
        const coverStyle = document.getElementById('coverStyle').value;
        const colorScheme = document.getElementById('colorScheme').value;
        const authorName = document.getElementById('authorName').value.trim();

        if (!title) {
            this.showNotification('Veuillez entrer un titre pour votre ebook', 'error');
            return;
        }

        this.showLoading(true);
        this.hideResult();

        try {
            // Simulation de génération d'ebook (remplacer par appel API réel)
            const ebook = await this.generateEbook(title, category, coverStyle, colorScheme, authorName);
            this.currentEbook = ebook;
            this.displayResult(ebook);
            this.showNotification('Votre ebook a été généré avec succès !', 'success');
        } catch (error) {
            this.showNotification('Erreur lors de la génération de l\'ebook', 'error');
            console.error('Error generating ebook:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async generateEbook(title, category, coverStyle, colorScheme, authorName) {
        // Simulation de délai de traitement
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Génération de contenu basique basé sur le titre
        const content = this.generateContent(title, category);
        
        return {
            title: title,
            category: category || 'Général',
            content: content,
            author: authorName || 'Anonyme',
            coverStyle: coverStyle,
            colorScheme: colorScheme,
            generatedAt: new Date().toISOString(),
            wordCount: content.split(' ').length,
            pageCount: Math.ceil(content.split(' ').length / 300)
        };
    }

    generateContent(title, category) {
        const templates = {
            business: `Introduction à ${title}

Dans le monde des affaires moderne, ${title} représente une opportunité unique de croissance et de développement. Ce guide complet vous permettra de maîtriser les concepts essentiels pour réussir.

Chapitre 1: Les Fondamentaux
Les principes de base de ${title} sont fondamentaux pour toute entreprise souhaitant prospérer dans l'environnement concurrentiel actuel.

Chapitre 2: Stratégies Avancées
Une fois les bases acquises, il est temps d'explorer les stratégies avancées qui distinguent les entreprises ordinaires des entreprises exceptionnelles.

Chapitre 3: Mise en Pratique
La théorie est importante, mais la pratique est essentielle. Ce chapitre vous guidera à travers des exemples concrets et des études de cas réelles.

Conclusion
${title} n'est pas seulement un concept, mais une véritable révolution dans notre façon de penser et d'agir. En appliquant les principes décrits dans ce guide, vous serez bien équipé pour réussir.`,

            technology: `${title} - Guide Complet

L'évolution technologique a transformé notre façon de vivre et de travailler. ${title} se positionne au carrefour de cette révolution numérique.

Chapitre 1: Introduction à la Technologie
Les bases de ${title} reposent sur des principes innovants qui redéfinissent les standards de l'industrie.

Chapitre 2: Applications Pratiques
Découvrez comment ${title} peut être appliqué dans des scénarios réels pour résoudre des problèmes complexes.

Chapitre 3: L'Avenir de ${title}
Les perspectives futures de ${title} sont passionnantes et promettent de transformer notre monde de manière profonde.

Conclusion
Maîtriser ${title} est essentiel pour quiconque souhaite rester pertinent dans l'ère numérique.`,

            default: `${title}

Ce livre explore en profondeur le fascinant monde de ${title}. À travers ces pages, vous découvrirez des perspectives uniques et des informations précieuses.

Chapitre 1: Les Origines
Comprendre ${title} commence par explorer ses origines et son évolution au fil du temps.

Chapitre 2: Les Concepts Clés
Les principes fondamentaux de ${title} sont essentiels pour une compréhension approfondie du sujet.

Chapitre 3: Applications Modernes
Dans le monde contemporain, ${title} trouve de nouvelles applications et significations.

Chapitre 4: Perspectives d'Avenir
Le futur de ${title} promet des développements excitants et des opportunités inédites.

Conclusion
${title} représente bien plus qu'un simple sujet d'étude - c'est une porte vers la compréhension et la croissance personnelle.`
        };

        const template = templates[category] || templates.default;
        
        // Personnalisation du contenu avec le titre
        return template.replace(/\${title}/g, title);
    }

    displayResult(ebook) {
        const preview = document.getElementById('ebookPreview');
        const resultSection = document.getElementById('resultSection');

        const coverDesign = this.generateCoverDesign(ebook);

        preview.innerHTML = `
            <div class="ebook-preview fade-in">
                <div class="ebook-cover" style="${coverDesign.coverStyle}">
                    <div class="text-center">
                        <h4 class="text-3xl font-bold mb-2" style="${coverDesign.titleStyle}">${ebook.title}</h4>
                        <p class="text-lg opacity-90" style="${coverDesign.authorStyle}">par ${ebook.author}</p>
                        <div class="mt-4">
                            <span class="inline-block px-3 py-1 rounded-full text-sm" style="${coverDesign.categoryStyle}">${ebook.category}</span>
                        </div>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-4 text-sm text-gray-600 mt-4">
                    <div><i class="fas fa-file-word mr-2"></i>${ebook.wordCount} mots</div>
                    <div><i class="fas fa-file-alt mr-2"></i>${ebook.pageCount} pages</div>
                    <div><i class="fas fa-clock mr-2"></i>${Math.ceil(ebook.wordCount / 200)} min de lecture</div>
                    <div><i class="fas fa-calendar mr-2"></i>${new Date(ebook.generatedAt).toLocaleDateString('fr-FR')}</div>
                </div>
            </div>
        `;

        resultSection.classList.remove('hidden');
        resultSection.classList.add('fade-in');
    }

    downloadEbook() {
        if (!this.currentEbook) return;

        const content = this.formatEbookForDownload(this.currentEbook);
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.currentEbook.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Ebook téléchargé avec succès !', 'success');
    }

    previewEbook() {
        if (!this.currentEbook) return;

        const content = this.formatEbookForDownload(this.currentEbook);
        const newWindow = window.open('', '_blank');
        
        newWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Aperçu: ${this.currentEbook.title}</title>
                <style>
                    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; }
                    h1 { color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px; }
                    h2 { color: #666; margin-top: 30px; }
                    .meta { background: #f5f5f5; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
                </style>
            </head>
            <body>
                <div class="meta">
                    <h1>${this.currentEbook.title}</h1>
                    <p><strong>Catégorie:</strong> ${this.currentEbook.category}</p>
                    <p><strong>Mots:</strong> ${this.currentEbook.wordCount}</p>
                    <p><strong>Pages:</strong> ${this.currentEbook.pageCount}</p>
                    <p><strong>Généré le:</strong> ${new Date(this.currentEbook.generatedAt).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>${content.replace(/\n/g, '<br>')}</div>
            </body>
            </html>
        `);
        newWindow.document.close();
    }

    generateCoverDesign(ebook) {
        const colorSchemes = {
            blue: {
                primary: '#3B82F6',
                secondary: '#1E40AF',
                accent: '#60A5FA',
                background: 'linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%)',
                text: '#FFFFFF'
            },
            green: {
                primary: '#10B981',
                secondary: '#047857',
                accent: '#34D399',
                background: 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
                text: '#FFFFFF'
            },
            purple: {
                primary: '#8B5CF6',
                secondary: '#6D28D9',
                accent: '#A78BFA',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
                text: '#FFFFFF'
            },
            red: {
                primary: '#EF4444',
                secondary: '#B91C1C',
                accent: '#F87171',
                background: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)',
                text: '#FFFFFF'
            },
            gold: {
                primary: '#F59E0B',
                secondary: '#D97706',
                accent: '#FCD34D',
                background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                text: '#FFFFFF'
            },
            black: {
                primary: '#1F2937',
                secondary: '#111827',
                accent: '#4B5563',
                background: 'linear-gradient(135deg, #1F2937 0%, #111827 100%)',
                text: '#FFFFFF'
            }
        };

        const styles = {
            modern: {
                cover: `background: ${colorSchemes[ebook.colorScheme].background}; padding: 60px 40px; border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.3);`,
                title: `color: ${colorSchemes[ebook.colorScheme].text}; font-family: 'Arial', sans-serif; font-weight: 700; text-transform: uppercase; letter-spacing: 2px;`,
                author: `color: ${colorSchemes[ebook.colorScheme].accent}; font-family: 'Georgia', serif; font-style: italic;`,
                category: `background: rgba(255,255,255,0.2); color: ${colorSchemes[ebook.colorScheme].text}; backdrop-filter: blur(10px);`
            },
            classic: {
                cover: `background: ${colorSchemes[ebook.colorScheme].background}; padding: 80px 50px; border: 4px solid ${colorSchemes[ebook.colorScheme].accent}; border-radius: 4px; box-shadow: 0 10px 30px rgba(0,0,0,0.4);`,
                title: `color: ${colorSchemes[ebook.colorScheme].text}; font-family: 'Times New Roman', serif; font-weight: 600; text-align: center;`,
                author: `color: ${colorSchemes[ebook.colorScheme].accent}; font-family: 'Times New Roman', serif; font-style: italic; text-align: center;`,
                category: `background: ${colorSchemes[ebook.colorScheme].primary}; color: white; border: 2px solid ${colorSchemes[ebook.colorScheme].accent};`
            },
            minimalist: {
                cover: `background: ${colorSchemes[ebook.colorScheme].primary}; padding: 70px 45px; border: 1px solid ${colorSchemes[ebook.colorScheme].accent}; border-radius: 2px;`,
                title: `color: ${colorSchemes[ebook.colorScheme].text}; font-family: 'Helvetica', sans-serif; font-weight: 300; text-align: left;`,
                author: `color: ${colorSchemes[ebook.colorScheme].accent}; font-family: 'Helvetica', sans-serif; font-weight: 200; text-align: left;`,
                category: `background: transparent; color: ${colorSchemes[ebook.colorScheme].text}; border-bottom: 1px solid ${colorSchemes[ebook.colorScheme].accent};`
            },
            bold: {
                cover: `background: ${colorSchemes[ebook.colorScheme].background}; padding: 50px 35px; border-radius: 20px; transform: rotate(-2deg); box-shadow: 0 15px 35px rgba(0,0,0,0.3);`,
                title: `color: ${colorSchemes[ebook.colorScheme].text}; font-family: 'Impact', sans-serif; font-weight: 900; text-transform: uppercase; letter-spacing: 3px;`,
                author: `color: ${colorSchemes[ebook.colorScheme].accent}; font-family: 'Arial Black', sans-serif; font-weight: 800;`,
                category: `background: ${colorSchemes[ebook.colorScheme].accent}; color: ${colorSchemes[ebook.colorScheme].primary}; font-weight: bold; transform: rotate(2deg);`
            },
            elegant: {
                cover: `background: linear-gradient(135deg, ${colorSchemes[ebook.colorScheme].primary} 0%, ${colorSchemes[ebook.colorScheme].secondary} 50%, ${colorSchemes[ebook.colorScheme].primary} 100%); padding: 75px 45px; border-radius: 8px; box-shadow: 0 25px 50px rgba(0,0,0,0.2); position: relative; overflow: hidden;`,
                title: `color: ${colorSchemes[ebook.colorScheme].text}; font-family: 'Playfair Display', serif; font-weight: 400; text-align: center; position: relative; z-index: 2;`,
                author: `color: ${colorSchemes[ebook.colorScheme].accent}; font-family: 'Playfair Display', serif; font-style: italic; text-align: center; position: relative; z-index: 2;`,
                category: `background: rgba(255,255,255,0.1); color: ${colorSchemes[ebook.colorScheme].text}; backdrop-filter: blur(5px); border: 1px solid rgba(255,255,255,0.2);`
            }
        };

        const design = styles[ebook.coverStyle] || styles.modern;
        return {
            coverStyle: design.cover,
            titleStyle: design.title,
            authorStyle: design.author,
            categoryStyle: design.category
        };
    }

    downloadCover() {
        if (!this.currentEbook) return;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Dimensions de la couverture (ratio 3:4 pour livre)
        canvas.width = 600;
        canvas.height = 800;

        const coverDesign = this.generateCoverDesign(this.currentEbook);
        
        // Appliquer le fond dégradé
        const gradient = this.createGradient(ctx, this.currentEbook.colorScheme);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Ajouter des éléments décoratifs selon le style
        this.addCoverDecorations(ctx, this.currentEbook.coverStyle, this.currentEbook.colorScheme);

        // Titre
        ctx.fillStyle = '#FFFFFF';
        ctx.font = this.getFontSize(this.currentEbook.title, 48, 60) + 'px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Gérer les titres longs
        const titleLines = this.wrapText(ctx, this.currentEbook.title, canvas.width - 100);
        const startY = canvas.height / 2 - (titleLines.length * 30);
        
        titleLines.forEach((line, index) => {
            ctx.fillText(line, canvas.width / 2, startY + (index * 60));
        });

        // Auteur
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '24px Georgia';
        ctx.fillText(`par ${this.currentEbook.author}`, canvas.width / 2, startY + (titleLines.length * 60) + 40);

        // Catégorie
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = '18px Arial';
        ctx.fillText(this.currentEbook.category, canvas.width / 2, canvas.height - 80);

        // Téléchargement
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `couverture_${this.currentEbook.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            this.showNotification('Couverture téléchargée avec succès !', 'success');
        });
    }

    createGradient(ctx, colorScheme) {
        const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
        
        const schemes = {
            blue: ['#3B82F6', '#1E40AF'],
            green: ['#10B981', '#047857'],
            purple: ['#8B5CF6', '#6D28D9'],
            red: ['#EF4444', '#B91C1C'],
            gold: ['#F59E0B', '#D97706'],
            black: ['#1F2937', '#111827']
        };

        const colors = schemes[colorScheme] || schemes.blue;
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(1, colors[1]);
        
        return gradient;
    }

    addCoverDecorations(ctx, style, colorScheme) {
        switch(style) {
            case 'modern':
                // Lignes géométriques
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.lineWidth = 2;
                for(let i = 0; i < 5; i++) {
                    ctx.beginPath();
                    ctx.moveTo(50, 100 + i * 150);
                    ctx.lineTo(ctx.canvas.width - 50, 100 + i * 150);
                    ctx.stroke();
                }
                break;
                
            case 'elegant':
                // Cercles décoratifs
                ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
                ctx.beginPath();
                ctx.arc(100, 100, 50, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(ctx.canvas.width - 100, ctx.canvas.height - 100, 80, 0, Math.PI * 2);
                ctx.fill();
                break;
                
            case 'bold':
                // Formes audacieuses
                ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.fillRect(30, 30, 100, 100);
                ctx.fillRect(ctx.canvas.width - 130, ctx.canvas.height - 130, 100, 100);
                break;
        }
    }

    getFontSize(text, minSize, maxSize) {
        if (text.length < 20) return maxSize;
        if (text.length > 50) return minSize;
        return Math.max(minSize, maxSize - (text.length - 20));
    }

    wrapText(ctx, text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let currentLine = '';

        words.forEach(word => {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && currentLine) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        });
        
        if (currentLine) lines.push(currentLine);
        return lines;
    }

    formatEbookForDownload(ebook) {
        return `${ebook.title}
${'='.repeat(ebook.title.length)}

Par: ${ebook.author}
Catégorie: ${ebook.category}
Style de couverture: ${ebook.coverStyle}
Palette de couleurs: ${ebook.colorScheme}
Mots: ${ebook.wordCount}
Pages: ${ebook.pageCount}
Généré le: ${new Date(ebook.generatedAt).toLocaleDateString('fr-FR')}

${'='.repeat(50)}

${ebook.content}`;
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        const form = document.getElementById('ebookForm');
        
        if (show) {
            spinner.classList.remove('hidden');
            form.style.opacity = '0.5';
            form.style.pointerEvents = 'none';
        } else {
            spinner.classList.add('hidden');
            form.style.opacity = '1';
            form.style.pointerEvents = 'auto';
        }
    }

    hideResult() {
        const resultSection = document.getElementById('resultSection');
        resultSection.classList.add('hidden');
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialisation lorsque le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    new EbookGenerator();
});

// Ajout de l'animation de sortie
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to { transform: translateX(120%); opacity: 0; }
    }
`;
document.head.appendChild(style);
