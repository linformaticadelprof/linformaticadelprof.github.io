// Definizione e generatore HTML
Blockly.Blocks['html_root'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Pagina HTML');
    this.appendStatementInput('HEAD_SECTION') // Accetta il blocco <head>
        .setCheck('HEAD')
        .appendField('HEAD');
    this.appendStatementInput('BODY_SECTION') // Accetta il blocco <body>
        .setCheck('BODY')
        .appendField('BODY');
    this.setColour(30);
    this.setTooltip('Definisce la struttura radice del documento HTML.');
  }
};

Blockly.JavaScript['html_root'] = function(block) {
  var head_content = Blockly.JavaScript.statementToCode(block, 'HEAD_SECTION');
  var body_content = Blockly.JavaScript.statementToCode(block, 'BODY_SECTION');
  
  var code = 
    '<!DOCTYPE html>\n' +
    '<html lang="it">\n' +
    head_content +
    body_content +
    '</html>\n';
  return code;
};

// Definizione e generatore HEAD
Blockly.Blocks['html_head'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('HEAD (Metadati)');
    this.appendStatementInput('META_CONTENT') 
        .setCheck('METADATA');
		
    this.setPreviousStatement(true, 'HEAD'); // Si connette al blocco radice
    this.setColour(60);
    this.setTooltip('Contiene i metadati del documento, come il titolo.');
  }
};

Blockly.JavaScript['html_head'] = function(block) {
  var meta_content = Blockly.JavaScript.statementToCode(block, 'META_CONTENT');
  
  var code = '<head>\n' + meta_content + '</head>\n';
  return code;
};

// Definizione e generatore TITLE
Blockly.Blocks['html_title'] = {
  init: function() {
    // 1. INPUT di Valore per il contenuto del titolo
    this.appendValueInput('TITLE_CONTENT') 
        .setCheck('String') // Accetta preferibilmente solo blocchi di tipo String (Testo)
        .appendField('Titolo Pagina (<title>):');
        
    // 2. CONNESSIONE: si collega solo all'interno del <head>
    this.setPreviousStatement(true, 'METADATA'); 
    this.setNextStatement(true, 'METADATA');
	
    // 3. ESTETICA
    this.setColour(67); // Stesso colore del blocco HEAD per coerenza
    this.setTooltip('Definisce il titolo che appare nella scheda del browser.');
    this.setHelpUrl('');
  }
};


Blockly.JavaScript['html_title'] = function(block) {
  // 1. Recupera il valore collegato all'input TITLE_CONTENT
  var title_content = Blockly.JavaScript.valueToCode(block, 'TITLE_CONTENT',
      Blockly.JavaScript.ORDER_NONE) || 'Documento senza titolo';
  
  // 2. Pulisce la stringa rimuovendo gli apici esterni
  // (Blockly aggiunge apici alle stringhe se generate con il blocco 'text')
  title_content = title_content.replace(/^['"]|['"]$/g, ''); 

  // 3. Genera il codice HTML finale
  var code = '<title>' + title_content + '</title>\n';
  return code;
};

// Definizione e generatore BODY
Blockly.Blocks['html_body'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('BODY (Contenuto Pagina)');

    // Input Statement per le regole di stile
    this.appendStatementInput('STYLE_RULES') 
        .setCheck('STYLE_RULE') // Accetta solo blocchi di tipo STYLE_RULE
        .appendField('Stili Inline:'); // Etichetta per l'area di stile

    // Input Statement per il contenuto HTML
    this.appendStatementInput('BODY_CONTENT') 
        .setCheck('HTML')
        .appendField('Contenuto HTML:');
        
    this.setPreviousStatement(true, 'BODY');
    this.setColour(90);
    this.setTooltip('Contiene tutto il contenuto visibile della pagina.');
  }
};
/*Blockly.Blocks['html_body'] = {
  init: function() {
		
		
    this.appendDummyInput()
        .appendField('BODY (Contenuto Pagina)');
	
	this.appendDummyInput()
        .appendField('Stile BODY (CSS):')
        .appendField(new Blockly.FieldTextInput(''), 'CSS_STYLE'); // Campo di testo per il CSS
	
		
    this.appendStatementInput('BODY_CONTENT') // Accetta blocchi di contenuto (p, div, h1, ecc.)
        .setCheck('HTML'); 
    this.setPreviousStatement(true, 'BODY'); // Si connette al blocco radice
    this.setColour(90);
    this.setTooltip('Contiene tutto il contenuto visibile della pagina.');
  }
};*/

Blockly.JavaScript['html_body'] = function(block) {
    // 1. Recupera la stringa STYLE completa dai blocchi figli
    // statementToCode per l'input STYLE_RULES
    var style_rules_code = Blockly.JavaScript.statementToCode(block, 'STYLE_RULES');
    
    // 2. Recupera il contenuto della pagina
    var body_content = Blockly.JavaScript.statementToCode(block, 'BODY_CONTENT');
    
    var style_attribute = '';
    
    // 3. Controlla se ci sono regole di stile da applicare
    if (style_rules_code.trim().length > 0) {
        // Rimuove eventuali a capo e spazi bianchi in eccesso prima di avvolgere
        style_attribute = ' style="' + style_rules_code.trim() + '"'; 
    }

    // 4. Genera il codice HTML finale
    var code = `<body${style_attribute}>\n${body_content}</body>\n`;
    return code;
};

/*
Blockly.JavaScript['html_body'] = function(block) {
    // 1. Recupera il contenuto dei blocchi annidati (il contenuto della pagina)
    var body_content = Blockly.JavaScript.statementToCode(block, 'BODY_CONTENT');
    
    // 2. Recupera il valore del campo STYLE (es. 'background-color: lightgrey;')
    var css_style = block.getFieldValue('CSS_STYLE'); 

    // 3. Costruisce l'attributo style
    var style_attribute = '';
    if (css_style) {
      // Se l'utente ha inserito qualcosa, costruiamo la stringa style="valore"
      style_attribute = ' style="' + css_style.trim() + '"'; 
    }

    // 4. Genera il codice HTML finale, includendo l'attributo style nel tag <body>
    var code = '<body' + style_attribute + '>\n' + body_content + '</body>\n';
    return code;
};*/

// Definizione blocco H1
Blockly.Blocks['html_heading'] = {
  init: function() {
    this.appendValueInput('CONTENT')
        .setCheck(null)
        .appendField('Titolo (h1):');
    this.setPreviousStatement(true, 'HTML'); // Può essere collegato prima
    this.setNextStatement(true, 'HTML');     // Può essere collegato dopo
    this.setColour(160); // Colore per il blocco
    this.setTooltip('Crea un titolo principale H1.');
    this.setHelpUrl('');
  }
};

// Generazione codice H1
Blockly.JavaScript['html_heading'] = function(block) {
  var content = Blockly.JavaScript.valueToCode(block, 'CONTENT',
      Blockly.JavaScript.ORDER_NONE) || 'Aggiungi Testo qui';
  // Rimuove gli apici generati da Blockly se il contenuto è una stringa semplice
  content = content.replace(/^['"]|['"]$/g, ''); 

  var code = '<h1>' + content + '</h1>\n';
  return code;
};

// Definizione e generatore codice DIV

// Definizione
Blockly.Blocks['html_div'] = {
    init: function() {
        this.appendStatementInput('CONTENT') // Input per i blocchi annidati
            .setCheck('HTML')
            .appendField('Contenitore DIV');
        this.setPreviousStatement(true, 'HTML');
        this.setNextStatement(true, 'HTML');
        this.setColour(20);
    }
};

// Generatore
Blockly.JavaScript['html_div'] = function(block) {
    var content = Blockly.JavaScript.statementToCode(block, 'CONTENT');
    var code = '<div>\n' + content + '</div>\n';
    return code;
};


// Definizione e generatore codice PARAGRAFO (p)
Blockly.Blocks['html_paragraph'] = {
  init: function() {
    this.appendValueInput('TEXT_CONTENT')
        .setCheck(null)
        .appendField('Paragrafo (p):');
    this.setPreviousStatement(true, 'HTML');
    this.setNextStatement(true, 'HTML');
    this.setColour(210);
    this.setTooltip('Crea un nuovo paragrafo di testo.');
  }
};

Blockly.JavaScript['html_paragraph'] = function(block) {
  var text_content = Blockly.JavaScript.valueToCode(block, 'TEXT_CONTENT',
      Blockly.JavaScript.ORDER_NONE) || 'Aggiungi il tuo testo qui...';
  text_content = text_content.replace(/^['"]|['"]$/g, ''); 

  var code = '<p>' + text_content + '</p>\n';
  return code;
};

// Definizione e generazione stile

// Le proprietà CSS che vuoi rendere selezionabili
const SIMPLE_CSS_PROPERTIES = [
    ['background-color', 'background-color'],
    ['color', 'color'],
    ['font-family', 'font-family'],
    ['text-align', 'text-align'],
    ['border', 'border']
];

Blockly.Blocks['css_manual_rule'] = {
  init: function() {
    // Dropdown: Selezione della Proprietà CSS
    this.appendDummyInput()
        .appendField('Proprietà:')
        .appendField(new Blockly.FieldDropdown(SIMPLE_CSS_PROPERTIES), 'PROPERTY_NAME');
        
    // Campo di Testo: Inserimento Manuale del Valore
    this.appendDummyInput()
        .appendField('Valore:')
        .appendField(new Blockly.FieldTextInput('inherit'), 'PROPERTY_VALUE'); 
        
    // Connessioni: Deve collegarsi solo all'input 'STYLE_RULES' del <body>
    this.setPreviousStatement(true, 'STYLE_RULE');
    this.setNextStatement(true, 'STYLE_RULE');
    this.setColour(330);
    this.setTooltip('Definisce una singola proprietà CSS con input manuale.');
  }
};

Blockly.JavaScript['css_manual_rule'] = function(block) {
    // 1. Nome della proprietà selezionata dalla tendina
    var property_name = block.getFieldValue('PROPERTY_NAME'); 
    
    // 2. Valore inserito manualmente dall'utente
    // Non devi usare valueToCode, ma getFieldValue, perché è FieldTextInput
    var property_value = block.getFieldValue('PROPERTY_VALUE');

    // 3. Costruisce la regola CSS (es. background-color: blue; )
    // Aggiungiamo un punto e virgola finale per concatenazione
    var code = `${property_name}: ${property_value}; `;
    
    return code; 
};

// Toolbox

// 1. Definisci la stringa XML della toolbox
var toolboxXML = `
<xml id="toolbox">
    <category name="Struttura Base" colour="30">
        <block type="html_root"></block>
        <block type="html_head"></block>
        <block type="html_body"></block>
    </category>
	<category name="Meta Dati HEAD" colour="60">
		<block type="html_title"></block> 
	</category>
    <category name="Contenuto" colour="210">
        <block type="html_div"></block>
    </category>
	<category name="Contenuto Testuale" colour="199">
        <block type="html_paragraph"></block>
        <block type="html_heading"></block>
        <block type="text"></block> 
	</category>
	<category name="Stili CSS (Inline)" colour="330">
		<block type="css_manual_rule"></block>
	</category>
</xml>
`;

// 2. Iniettala nell'area di lavoro
var workspace = Blockly.inject('blocklyDiv', {
    toolbox: toolboxXML, // Passa la stringa XML
    scrollbars: true,
    horizontalLayout: false,
    trashcan: true
});

// 3. Funzione per aggiornare il codice HTML
function updateCode() {
    // Genera il codice JavaScript (che noi usiamo per generare HTML)
    var htmlCode = Blockly.JavaScript.workspaceToCode(workspace);
    document.getElementById('outputArea').value = htmlCode;
}

// 3. Ascolta i cambiamenti nell'area di lavoro per rigenerare il codice
workspace.addChangeListener(updateCode);

// Fine Toolbox


// Gestione permessi sullo spostamento dei blocchi

// Funzione di utilità per i tipi di blocco che NON dovrebbero essere di livello superiore
const CHILD_BLOCKS = ['html_head','html_title', 'html_body', 'html_paragraph', 'html_div', 'html_heading'];

workspace.addChangeListener(function(event) {
    // Ci interessa solo quando i blocchi vengono creati o spostati (collegati/scollegati)
    if (event.type === Blockly.Events.BLOCK_MOVE || event.type === Blockly.Events.BLOCK_CREATE) {
        
        var topBlocks = workspace.getTopBlocks(false);
        
        // 1. Itera su TUTTI i blocchi nell'area di lavoro (non solo i topBlocks)
        // Per ottenere tutti i blocchi, usiamo workspace.getAllBlocks(false)
        var allBlocks = workspace.getAllBlocks(false);

        allBlocks.forEach(function(block) {
            
            // 2. Controlla se il blocco è un blocco "CHILD"
            if (CHILD_BLOCKS.includes(block.type)) {
                
                // Variabile per la gestione degli avvisi
                let warningMessage = null;
                
                // Controlla se è un blocco di livello superiore (non ha genitore)
                if (!block.getParent()) { 
                    // Se è un CHILD, ma è orfano, l'avviso è necessario
                    warningMessage = 'Questo blocco (' + block.type + ') deve essere collegato al blocco radice HTML o a un contenitore (DIV).';
                }
                
                // 3. Applica o rimuovi l'avviso
                // setWarningText accetta null per rimuovere l'avviso.
                block.setWarningText(warningMessage);
            }
        });
    }
});


// Action button
// Funzione per eseguire HTML nel Browser
function runCode() {
    // 1. Recupera il codice HTML dalla textarea
    var htmlCode = document.getElementById('outputArea').value;
    
    // 2. Crea un oggetto Blob (Binary Large Object) contenente il codice HTML
    // Il tipo 'text/html' indica che il browser deve interpretarlo come una pagina web
    var blob = new Blob([htmlCode], { type: 'text/html' });
    
    // 3. Crea un URL per il Blob (un URL temporaneo in memoria)
    var blobUrl = URL.createObjectURL(blob);
    
    // 4. Apre l'URL in una nuova scheda del browser
    window.open(blobUrl, '_blank');
    
    // Nota: L'URL creato con createObjectURL è valido solo per la durata della pagina
    // o finché non viene esplicitamente revocato con URL.revokeObjectURL(blobUrl).
    // Per un'applicazione semplice, è accettabile non revocarlo immediatamente.
}

// Funzione per scaricare HTML
function downloadCode() {
    // 1. Recupera il codice HTML dalla textarea
    var htmlCode = document.getElementById('outputArea').value;
    
    // 2. Crea un oggetto Blob contenente il codice HTML
    // Il tipo 'text/html' assicura che il browser lo tratti come HTML
    var blob = new Blob([htmlCode], { type: 'text/html' });
    
    // 3. Crea un URL per il Blob
    var blobUrl = URL.createObjectURL(blob);
    
    // 4. Crea un elemento link temporaneo (<a>) per innescare il download
    var downloadLink = document.createElement('a');
    
    // Assegna l'URL del Blob come destinazione
    downloadLink.href = blobUrl;
    
    // Imposta il nome del file da scaricare (cruciale per l'estensione .html)
    downloadLink.download = 'index.html'; 
    
    // 5. Simula il click sul link e rimuovi l'elemento
    // Aggiungi il link temporaneamente al documento
    document.body.appendChild(downloadLink);
    
    // Simula il click per avviare il download
    downloadLink.click();
    
    // Pulisci rimuovendo il link temporaneo e revocando l'URL del Blob
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(blobUrl);
}