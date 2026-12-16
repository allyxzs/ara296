.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara296 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara296 demo

grafico:
	./bin/ara296 grafico > assets/grafico.svg

serve:
	./bin/ara296 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara296 grafico > /tmp/ara296-grafico-check.svg
	diff assets/grafico.svg /tmp/ara296-grafico-check.svg
	./bin/ara296 demo > /dev/null
	./bin/ara296 analisar exemplo/inventario.json > /dev/null

clean:
	rm -rf node_modules dist
