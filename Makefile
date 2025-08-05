run: quki
	./quki
build: quki

quki: dist/main.js dist/style.js
	deno compile -A main.ts 	

dist/main.js: dist
	@echo "export default atob(\`$$(deno bundle --minify --platform browser ./app/main.tsx | base64)\`)" > ./dist/main.js

dist/style.js: dist
	@echo "export default atob(\`$$(deno bundle --minify --platform browser ./app/style.css | base64)\`)" > ./dist/style.js
	
dist:
	mkdir -p dist

clean:
	rm -rf dist
	rm -f quki
	
