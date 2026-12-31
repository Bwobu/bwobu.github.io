/* Loads the look, the content and the page builder. The ?number makes browsers fetch the newest files on every visit. */
const fresh = "?" + Date.now();
document.write(`<link rel="stylesheet" href="style.css${fresh}"><script defer src="content.js${fresh}"><\/script><script defer src="made.js${fresh}"><\/script><script defer src="site.js${fresh}"><\/script>`);
