/// <reference lib="deno.ns" />

import { SizeHint, Webview } from "@webview/webview";

import app from "./dist/main.js";
import style from "./dist/style.js";

const html = `
<html>
	<head>
		<script type="module">
			document.addEventListener('contextmenu', event => event.preventDefault());
		</script>
		<script type="module">${app}</script>
		<style>${style}</style>
	</head>
	<body></body>
</html>
`;

const webview = new Webview(false);

webview.navigate(`data:text/html,${encodeURIComponent(html)}`);
webview.title = "quki";
webview.size = {
  width: 800,
  height: 600,
  hint: SizeHint.MIN,
};

webview.run();
