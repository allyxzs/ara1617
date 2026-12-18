.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1617 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1617 demo
grafico:
	./bin/ara1617 grafico assets/grafico.svg
serve:
	./bin/ara1617 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1617 grafico /tmp/ara1617-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1617-grafico-check.svg
	./bin/ara1617 demo > /dev/null
	./bin/ara1617 calculate exemplo/input.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__
